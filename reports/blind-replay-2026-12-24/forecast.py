"""Rolling calendar control. The fit routine sees only the supplied past rows."""
from datetime import date,timedelta
from statistics import mean
from scores import table,write_csv
from fridays import calculate
from control import load
NAMES={'base':'Past year','signal':'Similar Fridays','short':'Past four weeks','none':'Zero'}
def fit(past,signal):
    assert len(past)==52
    comparable=[x for x in past if x['closed']==signal]
    def guess(a):return (1+sum(r['later'] for r in a))/(2+len(a))
    return dict(base=guess(past),short=guess(past[-4:]),signal=guess(comparable or past),none=0.)
def predict(fridays):
    forecasts=[]
    for i in range(53,len(fridays)):
        origin=fridays[i]
        for lag in (0,1):
            until=i-lag
            past=fridays[until-52:until]
            cutoff=fridays[until]['date']
            assert date.fromisoformat(cutoff)+timedelta(days=7*lag)==date.fromisoformat(origin['date'])
            assert all(date.fromisoformat(x['date'])+timedelta(days=7)<=date.fromisoformat(cutoff) for x in past)
            forecasts.append(dict(origin=origin['date'],lag=lag,cutoff=cutoff,
                   signalNow=fridays[until]['closed'],**fit(past,fridays[until]['closed'])))
    return forecasts
def results(calendar):
    forecasts=predict(calendar)
    outcomes={r['date']:r['later'] for r in calendar}
    for row in forecasts:row['event']=outcomes[row['origin']]
    stats=[]
    for lag in (0,1):
        sub=[r for r in forecasts if r['lag']==lag]
        for name,p in [('All',sub),('2008–12',[r for r in sub if 2008<=int(r['origin'][:4])<=2012]),
                       ('Other years',[r for r in sub if not 2008<=int(r['origin'][:4])<=2012])]:
            for k,label in NAMES.items():
                b=mean((r[k]-r['event'])**2 for r in p)
                stats.append(dict(lag=lag,era=name,rule=label,score=b,meanP=mean(r[k] for r in p),
                    events=sum(r['event'] for r in p),**table((r[k]>=.5,r['event']) for r in p)))
    return forecasts,stats
def export():
    calendar,_,_=calculate(load())
    forecasts,stats=results(calendar)
    write_csv('results/weekly-forecasts.csv',forecasts)
    write_csv('results/weekly-errors.csv',stats)
    return dict(first=forecasts[0]['origin'],last=forecasts[-1]['origin'],stats=stats)
if __name__=='__main__':
    r=export()
    print(r['first'],r['last'])
    for z in r['stats']:
        print(z['lag'],z['era'],z['rule'],z['n'],z['events'],round(z['score'],4),z['fp'],z['fn'])
