"""Friday to Friday descriptive comparison, not an out-of-sample prediction."""
from datetime import timedelta
from control import load,first,end
from scores import write_csv
from collections import defaultdict

def calculate(days):
    weekly=[]
    for i in range((end-first).days-6):
        d=first+timedelta(days=i)
        if d.weekday()!=4:continue
        weekly.append(dict(date=d.isoformat(),year=d.year,closed=int(d in days),
                           later=int(any(d+timedelta(days=t) in days for t in range(1,8)))))
    stats=[]
    for y in range(2001,2026):
        part=[r for r in weekly if r['year']==y]
        hit=[r for r in part if r['closed']]
        zero=[r for r in part if not r['closed']]
        stats.append(dict(year=y,hit=len(hit),hitThen=sum(r['later'] for r in hit),
                          zero=len(zero),zeroThen=sum(r['later'] for r in zero)))
    report=[]
    for name,panel in [('All Fridays',stats),('2008–12',[r for r in stats if 2008<=r['year']<=2012]),
                       ('Other years',[r for r in stats if not 2008<=r['year']<=2012])]:
        joint=[r for r in panel if r['hit'] and r['zero']]
        n=sum(r['hit'] for r in joint)
        agg={k:sum(r[k] for r in panel) for k in ('hit','hitThen','zero','zeroThen')}
        hit=sum(r['hitThen'] for r in joint)/n
        comp=sum(r['hit']*r['zeroThen']/r['zero'] for r in joint)/n
        report.append(dict(group=name,**agg,matchedYears=len(joint),matchedOrigins=n,
                        weightedHit=hit,weightedZero=comp,gapPoints=100*(hit-comp)))
    return weekly,stats,report
def export():
    weekly,stats,report=calculate(load())
    write_csv('results/fridays.csv',weekly)
    write_csv('results/friday-years.csv',stats)
    write_csv('results/friday-summary.csv',report)
    return report
if __name__=='__main__':
    for r in export():print(r)
