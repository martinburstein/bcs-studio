"""Point-in-time scoring. No network, no stochastic inputs and no future cards in a policy."""
import csv, io, json
from statistics import mean
from episodes import BASE, GATES, NAMES, cases, D, H
RULES={'price':'Price or service','one':'One firm','two':'Two firms','union':'Either signal','always':'Always flag','never':'Never flag'}
GROUPS={'History':'History','Fiction':'Fiction'}
def clock(m):
    if m is None:return '—'
    if not m:return 'start'
    d,r=divmod(m,D)
    h,t=divmod(r,H)
    return ' '.join(f'{n}{unit}' for n,unit in ((d,'d'),(h,'h'),(t,'m')) if n)

def seen(events,gate,lag=0):
    return [x for x in events if x['at']+(lag if x['at'] else 0)<=gate]

def state(cards):
    # Inputs describe observable actions. No label, case ID or time of later evidence.
    service=set()
    distressed=set()
    price=False
    claim='open'
    for e in cards:
        service.update(e['service'])
        distressed.update(e['firms'])
        price |= e['price']
        claim=e['claim'] or claim
    return dict(claim=claim,access=bool(service),n=len(distressed),firms=sorted(distressed),
                services=sorted(service),price=price)

def decide(s):
    market=s['price'] or s['access']
    return dict(price=market,one=s['n']>=1,two=s['n']>=2,union=market or s['n']>=1,
                always=True,never=False)

def week(c):
    return state(seen(c['events'],7*D))['n']>=2

def labels(c):
    keys=[state(seen(c['events'],g)) for g in GATES]
    return dict(states=keys,week=week(c),loss=c['loss'],lossnote=c['lossnote'],
                title=c['title'],note=c['note'],kind=c['kind'],clock=c['clock'],anchor=c['anchor'],
                family=c['family'],refs=[e['refs'] for e in c['events']])

def table(pairs):
    tp=fp=fn=tn=0
    for flag,actual in pairs:
        if flag and actual:tp+=1
        elif flag:fp+=1
        elif actual:fn+=1
        else:tn+=1
    return dict(n=tp+tn+fp+fn,tp=tp,fp=fp,fn=fn,tn=tn,equal=fp+fn,
                costlyMiss=fp+3*fn,costlyFalse=3*fp+fn)

def score(sample,gate,rule,lag=0):
    return table((decide(state(seen(c['events'],gate,lag)))[rule],week(c)) for c in sample)

def first(c,field,lag=0):
    for g in GATES[:4]:
        if decide(state(seen(c['events'],g,lag)))[field]:return g
    return None

def corrections(c,lag=0):
    readings=[state(seen(c['events'],g,lag))['claim'] for g in GATES]
    # Track a credulous reader of the test proposition, independent of wording in the release.
    truth=state(seen(c['events'],GATES[-1]))['claim']
    correct=next((g for g,r in zip(GATES,readings) if r==truth and truth!='open'),None)
    wrong=truth=='no' and readings[0]!='no'
    return dict(key=truth,first=correct,premature=readings[0]=='open',
                wrong15=wrong,delay=(correct-15 if correct and wrong else None),
                unresolved=readings.count('open'))

def time_rows():
    for c in cases:
        mask=0
        for g in GATES:
            window=seen(c['events'],g)
            s=state(window)
            yield dict(case=c['code'],kind=c['kind'],elapsedMinutes=g,newCards=len(window)-mask,
                       claim=s['claim'],service=int(s['access']),distressedGroups=s['n'],
                       groupIDs=' '.join(s['firms']),weekKey=int(week(c)),
                       **{r:int(v) if g<=7*D else '' for r,v in decide(s).items()},
                       lossKey=c['loss'] if g==30*D else '')
            mask=len(window)

def timing_rows():
    for c in cases:
        qualifying=next((e['at'] for e in c['events'] if e['at']<=7*D and state(seen(c['events'],e['at']))['n']>=2),None)
        for lag in (0,1,15,60,360,1440):
            x=corrections(c,lag)
            sampled=first(c,'two',lag)
            yield dict(case=c['code'],kind=c['kind'],lag=lag,weekKey=int(week(c)),
                       evidenceMinute=qualifying,firstPriceService=first(c,'price',lag),
                       firstOne=first(c,'one',lag),firstTwo=sampled,
                       waitAfterEvidence=sampled-qualifying if sampled and qualifying is not None else None,
                       claim=x['key'],firstClaim=x['first'],premature15=int(x['premature']),
                       wrong15=int(x['wrong15']),correctionDelay=x['delay'],openGates=x['unresolved'])

def write_csv(name,rows):
    rows=list(rows)
    with (BASE/name).open('w',newline='') as f:
        out=csv.DictWriter(f,fieldnames=list(rows[0]),lineterminator='\n')
        out.writeheader()
        out.writerows(rows)

def summarize():
    result=[]
    for k in GROUPS:
        sample=[c for c in cases if c['kind']==k]
        for g in GATES[:4]:
            for r in RULES:
                result.append(dict(kind=k,gate=g,rule=r,**score(sample,g,r)))
    return result

def indistinguishable():
    # Only the actual display prefix matters. Header excludes IDs, clock dates, sources and keys.
    out=[]
    for family in sorted({c['family'] for c in cases if c['family']}):
        for gate in GATES[:3]:
            clusters={}
            for c in cases:
                if c['family']!=family:continue
                p=(c['claim'],tuple((e['at'],e['by'],e['body']) for e in seen(c['events'],gate)))
                clusters.setdefault(p,[]).append(c)
            for i,sample in enumerate(clusters.values(),1):
                n=len(sample)
                pos=sum(week(c) for c in sample)
                out.append(dict(family=family,gate=gate,cluster=i,members=' '.join(c['code'] for c in sample),
                                n=n,positives=pos,minimumErrors=min(pos,n-pos),minimumMeanBrier=pos*(n-pos)/n**2))
    return out

def export():
    rows=summarize()
    times=list(timing_rows())
    out=BASE/'results'
    out.mkdir(exist_ok=True)
    write_csv('results/checkpoints.csv',time_rows())
    write_csv('results/forward.csv',rows)
    write_csv('results/timing.csv',times)
    write_csv('results/matched.csv',indistinguishable())
    data={c['code']:labels(c) for c in cases}
    (out/'key.json').write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')
    return dict(metrics=rows,timing=times,matched=indistinguishable(),rules=RULES)
if __name__=='__main__':
    results=export()
    for v in results['metrics']:
        if v['gate']<7*D and v['rule'] not in ('always','never'):
            print(v['kind'],v['gate'],v['rule'],v['tp'],v['fp'],v['fn'],v['tn'])
