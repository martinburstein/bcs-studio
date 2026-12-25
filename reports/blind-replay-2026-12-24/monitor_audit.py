"""Recompute published mean Brier errors from aggregate counts and sums."""
import json
from scores import BASE,write_csv

def summary(group,s,ref):
    n=s['total']-s['pending']-s['missed']
    e=s['events']
    assert 0<=e<=n and 0<=s['sumPercentOnEvents']<=s['sumPercent']<=100*n
    assert 0<=s['sumSquaredPercent']<=10000*n
    numerator=s['sumSquaredPercent']-200*s['sumPercentOnEvents']+10000*e
    assert 0<=numerator<=10000*n
    return dict(group=group,total=s['total'],scored=n,events=e,missed=s['missed'],pending=s['pending'],
                avgP=s['sumPercent']/(100*n) if n else None,model=numerator/(10000*n) if n else None,
                reference=(e*(1-ref)**2+(n-e)*ref**2)/n if n else None,zero=e/n if n else None)

def export():
    a=json.loads((BASE/'public-data/monitor-aggregates.json').read_text())
    b=a['benchmark']
    b['reference']=(b['drops']+1)/(b['n']+2)
    assert b['bars']-1-b['gaps']==b['n']
    shifts=[summary(f'Offset {i}',v,b['reference']) for i,v in enumerate(a['offsets'])]
    hours=[summary('All paired hours',a['hour'],b['reference']),summary('Spaced hours',a['offsets'][0],b['reference'])]
    stages=[summary(label,a['stages'][k],.1) for k,label in [('opening','Opening'),('quarter','15 minutes'),('hour','1 hour'),('closing','Closing')]]
    spaced=summary('Spaced 24 h',a['spaced'],.1)
    write_csv('results/monitor-offsets.csv',shifts)
    write_csv('results/monitor-hours.csv',hours)
    write_csv('results/monitor-stages.csv',stages)
    write_csv('results/monitor-spaced-day.csv',[spaced])
    return dict(bench=b,hours=hours,shifts=shifts,stages=stages,spaced=spaced,closed=True)
