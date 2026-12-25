"""Recount independently from a second FDIC distribution, using SQL date windows."""
from pathlib import Path
import csv, json, sqlite3, hashlib
from datetime import datetime
from math import isclose

ROOT=Path(__file__).resolve().parent
def audit():
    raw=(ROOT/'public-data/bankfind.json').read_bytes()
    assert hashlib.sha256(raw).hexdigest()=='338b6afd556af228aa43de189429527192cc8d3c9e1e0691d35d90edebbef205'
    data=json.loads(raw)
    db=sqlite3.connect(':memory:')
    db.execute('create table records(cert integer primary key,closed text)')
    pairs=[(e['CERT'],datetime.strptime(e['FAILDATE'],'%m/%d/%Y').date().isoformat()) for e in data['rows'] if e['RESTYPE']=='FAILURE']
    db.executemany('insert into records values (?,?)',pairs)
    with (ROOT/'public-data/banks.csv').open(encoding='latin1') as f:
        rows=list(csv.reader(f))[1:]
    other=[(int(row[3]),datetime.strptime(row[5],'%d-%b-%y').date().isoformat()) for row in rows if 1<=int(row[5][-2:])<=25]
    assert sorted(other)==sorted(pairs)
    query="""
       select r.closed, count(distinct r.cert),
         count(distinct case when v.closed between date(r.closed,'-28 day') and date(r.closed,'-1 day') then v.cert end),
         count(distinct case when v.closed between date(r.closed,'+1 day') and date(r.closed,'+6 day') then v.cert end),
         count(distinct case when v.closed between date(r.closed,'+1 day') and date(r.closed,'+7 day') then v.cert end)
       from records r cross join records v
       where r.closed <= '2025-12-24'
       group by r.closed order by r.closed"""
    # No late December 2000 observations are needed for the earliest eligible 2001 date.
    check=db.execute(query).fetchall()
    assert check[0][0]>'2001-01-28'
    with (ROOT/'results/bank-dates.csv').open() as f:
        actual=[(r['date'],int(r['closingBanks']),int(r['prior28']),int(r['next6']),int(r['next7'])) for r in csv.DictReader(f)]
    assert actual==check
    fri=db.execute("""
    with recursive fridays(d) as (
      select '2001-01-05' union all select date(d,'+7 day') from fridays where date(d,'+7 day')<='2025-12-24'
    )
    select d,exists(select * from records where closed=d),
       exists(select * from records where closed>d and closed<=date(d,'+7 day'))
    from fridays order by d""").fetchall()
    with (ROOT/'results/fridays.csv').open() as f:
        assert fri==[(r['date'],int(r['closed']),int(r['later'])) for r in csv.DictReader(f)]
    comparison=[]
    for d,h,_ in fri:
        if h:
            controls=[flag for other,h2,flag in fri if not h2 and d[:4]==other[:4]]
            comparison.append(sum(controls)/len(controls))
    with (ROOT/'results/friday-summary.csv').open() as f:
        assert isclose(float(next(csv.DictReader(f))['weightedZero']),sum(comparison)/len(comparison))
    db.close()
    return dict(source=data['source'],matched=len(pairs),excluded=len(data['rows'])-len(pairs),dates=len(check),
                fridays=len(fri),withinSix=sum(r[3]>0 for r in check),withinSeven=sum(r[4]>0 for r in check))
if __name__=='__main__':print(audit())
