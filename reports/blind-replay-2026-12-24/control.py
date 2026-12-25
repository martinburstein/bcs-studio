"""Count subsequent FDIC closings. Distinct days as origins, no ambiguous intraday order."""
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path
from hashlib import sha256
import csv
from scores import table, write_csv, BASE

URL='https://www.fdic.gov/bank-failures/download-data.csv'
SOURCE='https://www.fdic.gov/bank-failures/failed-bank-list'
HASH='61166c936ac1a07631ec3241e845ddc27f7cf300aad2796659a257275fea915e'
first=date(2001,1,1)
end=date(2025,12,31)
def load():
    path=BASE/'public-data/banks.csv'
    assert sha256(path.read_bytes()).hexdigest()==HASH
    days=defaultdict(list)
    certs=set()
    with path.open(encoding='latin1',newline='') as f:
        data=csv.reader(f)
        assert [x.strip() for x in next(data)]==['Bank Name','City','State','Cert','Acquiring Institution','Closing Date','Fund']
        for name,city,st,cert,acq,close,fund in data:
            a,b,c=close.split('-')
            d=date(2000+int(c),'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split().index(b)+1,int(a))
            assert cert.isdigit() and cert not in certs
            certs.add(cert)
            days[d].append(cert)
    return days

def compute(days):
    rows=[]
    index=None
    for d in sorted(days):
        if not first<=d<=end-timedelta(days=7):continue
        nexts=[(lag,len(days.get(d+timedelta(days=lag),[]))) for lag in range(1,8)]
        prior=sum(len(days.get(d-timedelta(days=i),[])) for i in range(1,29))
        plus7=sum(n for _,n in nexts)
        plus6=plus7-nexts[-1][1]
        disjoint=index is None or (d-index).days>7
        if disjoint:index=d
        rows.append(dict(date=d.isoformat(),weekday=d.isoweekday(),crisis=int(2008<=d.year<=2012),keep=int(disjoint),
                    closingBanks=len(days[d]),prior28=prior,next6=plus6,next7=plus7,
                    nextAny=int(plus7>0),inclusive=int(plus7>0 or len(days[d])>1)))
    return rows

def summarize(rows):
    summary=[]
    for name,subset in [('All dates',rows),('2008–12',[r for r in rows if r['crisis']]),
            ('Other years',[r for r in rows if not r['crisis']]),('Spaced dates',[r for r in rows if r['keep']])]:
        stats=dict(group=name,n=len(subset),same=sum(r['closingBanks']>1 for r in subset),
                   friday=sum(r['weekday']==5 for r in subset),
                   six=sum(r['next6']>0 for r in subset),seven=sum(r['nextAny'] for r in subset),
                   inclusive=sum(r['inclusive'] for r in subset))
        for mode,pred in [('Every date',lambda r:True),('Prior 28 days',lambda r:r['prior28']>0),('No dates',lambda r:False)]:
            summary.append(dict(**stats,rule=mode,**{k:v for k,v in table((pred(r),r['nextAny']) for r in subset).items() if k!='n'}))
    return summary
def export():
    days=load()
    rows=compute(days)
    summary=summarize(rows)
    write_csv('results/bank-dates.csv',rows)
    write_csv('results/bank-summary.csv',summary)
    write_csv('results/bank-years.csv',(dict(year=y,closures=sum(len(ids) for d,ids in days.items() if d.year==y),
               origins=sum(r['date'].startswith(str(y)) for r in rows),
               followed=sum(r['nextAny'] for r in rows if r['date'].startswith(str(y)))) for y in range(2001,2026)))
    return dict(url=URL,source=SOURCE,hash=HASH,total=sum(map(len,days.values())),
                inPeriod=sum(len(v) for d,v in days.items() if first<=d<=end),
                eligible=sum(r['closingBanks'] for r in rows),summary=summary)
if __name__=='__main__':
    e=export()
    print({k:v for k,v in e.items() if k not in ('summary','hash','url','source')})
    print((BASE/'results/bank-summary.csv').read_text())
