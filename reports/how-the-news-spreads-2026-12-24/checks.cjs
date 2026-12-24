'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
process.chdir(__dirname);
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f));
const crowd=require('./overlap');
let sets=0;
for(let a=0;a<=100;a++){
 for(let b=0;b<=100;b++){
  const valid=[];
  for(let i=0;i<=100;i++){
   const counts=[i,a-i,b-i,100-a-b+i];
   if(counts.some(x=>x<0))continue;
   valid.push(i);sets++;
   const c=crowd(a,b,i);
   assert.equal(c.both,i);assert.equal(c.first+c.second+c.both+c.neither,100);
   assert.equal(c.first+c.both,a);assert.equal(c.second+c.both,b);
   assert.equal(c.total,100-c.neither);
  }
  const c=crowd(a,b,0),d=crowd(a,b,100);
  assert.equal(c.both,valid[0]);assert.equal(d.both,valid.at(-1));
  assert.equal(c.min,d.first);assert.equal(c.max,c.first);
 }
}
console.log(sets+' distinct two-audience cases and all 10,201 choices of totals verified.');
const fcc=read('evidence/05-corrections.md');
const initial=127125-69151-43444;
assert.equal(initial,5880+8650);
for(const x of [initial,127125,69151,43444,5880,8650])assert(fcc.includes(x.toLocaleString('en-US')));
assert(fcc.includes(Math.round((8650/5880-1)*100)+'%'));
const medium=read('evidence/03-medium.md');
for(const n of [(0.53/1.42).toFixed(2),(0.53/0.07).toFixed(1)])assert(medium.includes(n));
assert.equal(crowd(88,63,0).both,51);
assert.equal(crowd(88,63,0).second,12);
const author=read('evidence/01-authority.md');
assert(author.includes((26-11)+' |')&&author.includes((42-11)+' |')&&author.includes((42-26)+' minutes'));
console.log('Hawaii post counts, scale units, audience bounds and SEC correction timing checked.');

for(const [initial,seen,pct] of [[2234,1975,11.6],[2270,2112,6.9],[16089,13955,13.3]]){
 // The paper prints whole numbers and separate percentages to 0.1 points.
 const diff=initial-seen;
 const low=100*(diff-.5)/(initial+.5), high=100*(diff+.5)/(initial-.5);
 assert(low<pct+.05 && high>pct-.05);
 if(initial===2270){
  assert.equal((100*diff/initial).toFixed(1),'7.0');
  assert(read('evidence/11-retraction.md').includes('rounds to 7.0%'))
 }else assert.equal(Math.round(1000*diff/initial)/10,pct)
}
assert.equal(28+28+27,83);
const cmp=json('comparisons.json'),refs=json('sources.json');
const dayText=read('evidence/15-december.md');
for(const {source,words,characters,sha256} of cmp.endorsement){
 assert(dayText.includes(refs[source].url));assert.equal(words,54);assert.equal(characters,370);
 assert.equal(sha256,cmp.endorsement[0].sha256);
}
assert.deepEqual(cmp.endorsement.map(o=>o.introNames),[9,9,8]);
assert.deepEqual(cmp.endorsement.map(o=>o.mentionsMeta),[true,true,false]);
const dir=cmp.directory;
const sum=o=>Object.values(o).reduce((a,b)=>a+b);
assert.equal(sum(dir.datedByFirstCharacter),83);assert.equal(sum(dir.pageByFirstCharacter),84);
for(const k of Object.keys(dir.pageByFirstCharacter)){
 assert.equal(dir.pageByFirstCharacter[k]-dir.datedByFirstCharacter[k],k==='O'?1:0)
}
assert.deepEqual(dir.extraOnPage,['Open Standard']);assert.deepEqual(dir.onlyInPDF,[]);
assert(read('evidence/09-coinbase.md').includes(dir.extraOnPage[0]));
for(const {source,sp,nasdaq,dow} of cmp.wire){
 const row=dayText.split('\n').find(l=>l.includes(refs[source].url));
 assert(row.includes([sp,nasdaq,dow].map(n=>(n>0?'+':'−')+Math.abs(n).toFixed(1)+'%').join(' | ')))
}
assert.deepEqual(cmp.wire.slice(0,3).map(row=>row.pageLabel),Array(3).fill('5:25am'));
assert.deepEqual(cmp.wire.map(row=>row.easternTime),['9:35 a.m.','10:15 a.m.','1:42 p.m.','close']);
assert.equal((cmp.wire[2].sp-cmp.wire[0].sp).toFixed(1),'0.8');
console.log('Cross-checked the December statements, four market snapshots and directory counts against the record.');
const pdf=read('Review.html').match(/data:application\/pdf;base64,([A-Za-z0-9+/=]+)/);
assert(pdf);assert.deepEqual(Buffer.from(pdf[1],'base64'),fs.readFileSync('Decision-sheet.pdf'));
assert.deepEqual(Object.values(refs).map(o=>o.url).filter(u=>!u.startsWith('https://')||/[ <>]|[?&](token|signature|trk|utm_|auth|email)/i.test(u)),[]);
console.log('Embedded PDF matches the print file byte for byte. Public reference URLs scanned.');
