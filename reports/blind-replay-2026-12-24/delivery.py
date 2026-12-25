"""Sensitivity to message access and review interval. All alternative schedules are illustrative."""
from episodes import cases,GATES,H,D
from scores import state,seen,week,write_csv
from math import ceil
from statistics import median
profiles=['Complete file','News summary','Operations desk','End-of-day digest','Initial report only']
def arrival(e,profile):
    by=e['by']
    m=e['at']
    if m==0 or profile=='Complete file':return m
    if profile=='End-of-day digest':return ((m+D-1)//D)*D
    if profile=='Operations desk':
        if by in ('Broadcast desk','Market data'):return None
        if by=='Institute press office':return m+12*H
        return m
    if by in ('Broadcast desk','Market data'):return m
    if profile=='News summary':
        if by=='Institute press office':return m+30
        if by=='Financial supervisor':return m+15
    return None
def first_fact(events,field,until):
    for m in sorted({e['at'] for e in events if e['at']<=until}):
        s=state(seen(events,m))
        if (field=='claim' and s['claim']!='open') or (field=='service' and s['access']) or (field=='both' and s['n']>=2):return m
    return None
def sample(t,until,step=None):
    if t is None:return None
    if step is None:return next((g for g in GATES if t<=g<=until),None)
    if not step:return t
    return ceil(t/step)*step if ceil(t/step)*step<=until else None
def paths():
    rows=[]
    for p in profiles:
        for c in cases:
            if c['family']!='Bulletin':continue
            received=[]
            for e in c['events']:
                at=arrival(e,p)
                if at is not None:received.append(dict(e,at=at))
            received.sort(key=lambda e:e['at'])
            row=dict(profile=p,case=c['code'],fullWeek=int(week(c)),visibleGroups=state(seen(received,7*D))['n'])
            for k in ('claim','service','both'):
                stop=7*D if k=='both' else 30*D
                t=first_fact(received,k,stop)
                row[k]=t
                row[k+'Gate']=sample(t,stop)
            rows.append(row)
    return rows
def intervals():
    rows=[]
    for kind in ('History','Fiction'):
        for field in ('claim','both','service'):
            horizon=7*D if field=='both' else 30*D
            subset=[c for c in cases if c['kind']==kind]
            first=[first_fact(c['events'],field,horizon) for c in subset]
            for label,step in [('On arrival',0),('Every 15 min',15),('Hourly',60),('Daily',D),('Five gates',None)]:
                waits=[sample(t,horizon,step)-t for t in first if t is not None]
                rows.append(dict(kind=kind,field=field,review=label,n=len(waits),
                     meanMinutes=sum(waits)/len(waits),medianMinutes=median(waits),maxMinutes=max(waits)))
    return rows
def export():
    a=paths()
    b=intervals()
    write_csv('results/delivery.csv',a)
    write_csv('results/review-intervals.csv',b)
    return dict(profiles=profiles,delivery=a,intervals=b)
if __name__=='__main__':
    data=export()
    for r in data['delivery']:
        if r['case']=='F2':print(r)
    for r in data['intervals']:
        if r['field']=='both' and r['kind']=='History':print(r)
