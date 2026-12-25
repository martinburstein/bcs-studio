"""Build the self-contained reader and tables from local data only."""
from pathlib import Path
import json,sys,os
sys.dont_write_bytecode=True
os.umask(0o077)
from provenance import checks
from episodes import BASE,GATES,NAMES,cases
import brief, forecast, sensitivity, delivery, scores, fridays, control, audit_banks, monitor_audit

def put():
    sources=json.loads((BASE/'sources.json').read_text())
    used=set()
    deck={}
    for c in cases:
        assert c['events'][0]['at']==0
        cards=[]
        for e in c['events']:
            assert bool(e['refs'])==(c['kind']=='History')
            used.update(e['refs'])
            cards.append({k:e[k] for k in ('at','by','body')})
        deck[c['code']]=dict(claim=c['claim'],cards=cards)
    assert set(sources)==used and len(deck)==len(cases)
    (BASE/'results').mkdir(exist_ok=True)
    (BASE/'results/packets.json').write_text(json.dumps(deck,ensure_ascii=False,indent=2)+'\n')
    snapshots={c['code']:{g:scores.state(scores.seen(c['events'],g)) for g in (15,60,89,220,780,1440,10080,43200)}
               for c in cases if c['family']=='Bulletin'}
    data=dict(provenance=checks,rolling=forecast.export(),sensitivity=sensitivity.export(),delivery=delivery.export(),snapshots=snapshots,gates=GATES,names=NAMES,deck=deck,keys={c['code']:scores.labels(c) for c in cases},
              sources=sources,study=scores.export(),control=control.export(),fridays=fridays.export(),
              audit=audit_banks.audit(),monitor=monitor_audit.export())
    brief.write(data)
    shell=(BASE/'index.in').read_text()
    for name,asset in [('CSS','skin.css'),('APP','app.js'),('REPORT','report.js')]:
        shell=shell.replace('/*'+name+'*/',(BASE/asset).read_text())
    doc=shell.replace('/*DATA*/',json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c'))
    assert doc.count('</script>')==1
    (BASE/'Review.html').write_text(doc)
    print('Built',len(deck),'cases with',len(sources),'linked sources.')
    return data
if __name__=='__main__':put()
