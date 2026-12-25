"""Post-hoc checks against reconstructed timestamps and borderline coding choices."""
from episodes import cases,GATES,D
from scores import state,seen,decide,score,week,write_csv,table,clock

def version(c,mode):
    events=[]
    for source in c['events']:
        e={**source}
        k=c['code']
        t=e['at']
        if mode=='Document clock':
            # Hold reconstructed public posts until the cited document is available.
            # Some opening packets will consequently be empty at early gates.
            if k=='H1':
                if t in (0,15,31):continue
                if t==37:e['claim']='no' # Newsroom explicitly verified the original was false.
            if k=='H2' and not t:continue
            if k=='H5' and not t:e['at']=13*60 # after end of stated Eastern day
            if k=='H8':
                if not t or t==195:continue
                if t==216:e.update(service=['Coinbase'],claim='yes')
        elif mode=='Narrow service':
            if k=='H3':e['service']=[]
        elif mode=='Formal actions':
            if k=='H6' and e['firms'] and 'filing' not in e['root']:e['firms']=[]
        elif mode=='Include loan intent':
            if k=='H4' and e['at']==D:e['firms']=['CS']
        elif mode!='As written':raise ValueError(mode)
        events.append(e)
    return {**c,'events':sorted(events,key=lambda e:e['at'])}

def export():
    h=[c for c in cases if c['kind']=='History']
    details=[]
    rows=[]
    for mode in ['As written','Document clock','Narrow service','Formal actions','Include loan intent']:
        alt=[version(c,mode) for c in h]
        for g in GATES[:4]:
            for pre,post in zip(h,alt):
                s0=state(seen(pre['events'],g))
                s1=state(seen(post['events'],g))
                if s0!=s1:
                    details.append(dict(mode=mode,case=pre['code'],gate=g,claimBefore=s0['claim'],claimAfter=s1['claim'],
                                  serviceBefore=int(s0['access']),serviceAfter=int(s1['access']),groupsBefore=s0['n'],groupsAfter=s1['n']))
            for rule in ('price','one','two','union'):
                preds=[decide(state(seen(c['events'],g)))[rule] for c in alt]
                rows.append(dict(mode=mode,gate=g,rule=rule,empty=sum(not seen(c['events'],g) for c in alt),
                            targetFlips=sum(week(a)!=week(b) for a,b in zip(h,alt)),
                            **table(zip(preds,map(week,h)))))
    write_csv('results/alternative-calls.csv',rows)
    write_csv('results/alternative-keys.csv',details)
    return dict(rows=rows,details=details)
if __name__=='__main__':
    out=export()
    for r in out['rows']:
        if r['gate']==1440 and r['rule']=='one':print(r)
