"""Rebuild twice, replay counterexamples and inspect forecast boundaries."""
import csv,hashlib,json,sys,unittest
from pathlib import Path
from datetime import datetime
sys.dont_write_bytecode=True
from episodes import cases,D,GATES,BASE
from provenance import checks
import build,delivery,forecast,fridays,control,scores,sensitivity
from scores import state,seen,week,decide
keys={c['code']:c for c in cases}
def digest():
    files=list((BASE/'results').iterdir())+[BASE/'Review.html',BASE/'Briefing.md']
    return {p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in files}
def st(k,m):return state(seen(keys[k]['events'],m))
def first(k,criterion):return next((t for t in GATES if criterion(st(k,t))),None)
class Replay(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data=build.put()
    def test_rebuild(self):
        before=digest()
        build.put()
        self.assertEqual(before,digest())
    def test_contract(self):
        self.assertEqual(len(keys),16)
        self.assertEqual(set(keys),set(checks))
        self.assertEqual(sum(len(c['events']) for c in cases),98)
        for c in cases:
            code=c['code']
            check=checks[code]
            self.assertIn(check['correct'],[0,1,2])
            self.assertEqual(len(set(check['options'])),3)
            visible=self.data['deck'][code]
            self.assertEqual(set(visible),{'cards','claim'})
            for e in visible['cards']:self.assertEqual(set(e),{'at','by','body'})
            for g in GATES:
                past=seen(c['events'],g)
                # A new, maximally alarming card beyond the gate cannot alter its score.
                later=dict(past[0],at=g+1,service=['New'],firms=['X','Y'],claim='yes',price=True)
                self.assertEqual(state(past),state(seen(past+[later],g)))
                self.assertEqual(state(past),state(past+[past[-1]]))
            self.assertNotEqual(st(code,GATES[-1])['claim'],'open')
    def test_fixed_key(self):
        self.assertEqual([k for k,c in keys.items() if week(c)],['H3','H5','H6','F2','F4','F6','F8'])
        self.assertEqual([k for k,c in keys.items() if c['loss']=='gap'],['F2','F5','F6'])
        self.assertEqual([k for k,c in keys.items() if c['loss']=='clear'],['F1','F4','F7'])
        self.assertEqual([k for k in keys if st(k,30*D)['claim']=='no'],['H1','H2','H6','F1','F2','F5','F6','F8'])
        self.assertEqual([k for k in keys if st(k,15)['access']],['H3','H6','H7','H8'])
        self.assertEqual([k for k in keys if st(k,60)['n']>=2],['H5','F8'])
    def test_boundaries(self):
        self.assertEqual(st('H1',14)['claim'],'open')
        self.assertEqual(st('H1',15)['claim'],'no')
        self.assertEqual(scores.corrections(keys['H1'],1)['delay'],45)
        self.assertEqual(st('H4',D)['n'],0)
        self.assertEqual(st('H3',2522)['n'],1)
        self.assertEqual(st('H3',2523)['n'],2)
        self.assertEqual(st('F6',7*D-6)['n'],1)
        self.assertEqual(st('F6',7*D-5)['n'],2)
        self.assertEqual(st('F7',7*D)['n'],1)
        self.assertEqual(st('F7',7*D+5)['n'],2)
        self.assertIsNone(scores.first(keys['F6'],'two',6))
        self.assertEqual(scores.first(keys['F6'],'two',5),7*D)
    def test_matched(self):
        for ids,g in [(['F1','F2','F3','F4'],60),(['F5','F6'],D),(['F7','F8'],15)]:
            def shown(k):return (keys[k]['claim'],seen(keys[k]['events'],g),checks[k] if g>=60 else '')
            self.assertTrue(all(shown(k)==shown(ids[0]) for k in ids))
            self.assertEqual(sum(week(keys[k]) for k in ids),len(ids)//2)
        self.assertEqual([sum(x['minimumErrors'] for x in scores.indistinguishable() if x['gate']==g) for g in GATES[:3]],[4,3,1])
    def test_performance(self):
        for r in self.data['study']['metrics']:
            self.assertEqual(r['tp']+r['tn']+r['fp']+r['fn'],8)
            self.assertEqual(r['tp']+r['fn'],3 if r['kind']=='History' else 4)
            if r['gate']==7*D and r['rule']=='two':self.assertEqual(r['equal'],0)
        rows=self.data['sensitivity']['rows']
        self.assertEqual(next(r['fn'] for r in rows if r['mode']=='Document clock' and r['rule']=='one' and r['gate']==15),1)
        self.assertEqual(next(r['fp'] for r in rows if r['mode']=='Include loan intent' and r['rule']=='one' and r['gate']==D),1)
    def test_time(self):
        path={r['profile']:r for r in delivery.paths() if r['case']=='F2'}
        self.assertEqual(path['News summary']['claim'],119)
        self.assertIsNone(path['News summary']['both'])
        self.assertEqual(path['Operations desk']['claim']-path['Operations desk']['both'],29)
        self.assertEqual(path['Complete file']['bothGate'],D)
        self.assertEqual(path['Initial report only']['visibleGroups'],0)
    def test_records(self):
        b=self.data['audit']
        self.assertEqual((b['matched'],b['dates'],b['fridays'],b['withinSix'],b['withinSeven']),(570,265,1303,15,140))
        self.assertAlmostEqual(self.data['fridays'][0]['gapPoints'],3.82533222732816)
        self.assertEqual(len(self.data['sources']),30)
    def test_forecast_clock(self):
        rows=fridays.calculate(control.load())[0]
        predictions=forecast.predict(rows)
        self.assertEqual(len(predictions),2500)
        for i in (53,244,522,901,1302):
            altered=[dict(r,later=1-r['later']) if j>=i else dict(r) for j,r in enumerate(rows[:i+1])]
            changed=forecast.predict(altered)
            orig=predictions[2*(i-53):2*(i-53)+2]
            self.assertEqual(changed[-2:],orig)
            altered[i]['closed']=1-altered[i]['closed']
            self.assertEqual(forecast.predict(altered)[-1],orig[-1])
        self.assertTrue(all(row['n'] in (1250,989,261) for row in self.data['rolling']['stats']))
    def test_monitor(self):
        x=self.data['monitor']
        self.assertEqual(x['bench']['gaps'],1)
        self.assertEqual([(r['scored'],r['events']) for r in x['hours']],[(131,6),(11,1)])
        self.assertEqual(sum(z['model']<z['reference'] for z in x['shifts']),5)
        self.assertEqual([v['scored'] for v in x['stages']],[0,1,10,11])
        self.assertAlmostEqual(x['hours'][0]['model'],0.04731603053435114)
        self.assertAlmostEqual(x['stages'][-1]['model'],0.021763636363636363)
        for r in x['stages']:
            self.assertEqual(r['scored']+r['pending']+r['missed'],11)
        self.assertLessEqual(x['spaced']['scored'],1)
        if '--final' in sys.argv:self.assertTrue(x['closed'])
    def test_private(self):
        reader=(BASE/'Review.html').read_text()
        for pattern in ('forecast_at_utc','start_unix','localStorage','fetch(','XMLHttpRequest'):
            self.assertNotIn(pattern,reader)
        self.assertFalse(any(p.is_symlink() for p in BASE.rglob('*')))
if __name__=='__main__':unittest.main(argv=[sys.argv[0]],verbosity=2)
