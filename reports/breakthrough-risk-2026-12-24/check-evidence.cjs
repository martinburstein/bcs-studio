// Reconcile key derived financial figures against transcribed accounting inputs.
// This checks internal arithmetic only. The source table must be checked separately.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const chapter=file=>fs.readFileSync(path.join(__dirname,'evidence',file+'.md'),'utf8');
const claims=chapter('claims');
const signed=n=>(n<0?'−':'+')+'$'+(Math.abs(n)/1e9).toFixed(3)+'bn';
const dollars=n=>'$'+(n/1e9).toFixed(3)+'bn';
// IBIT September 30 2026 10-Q, Statements of Changes in Net Assets (unaudited).
// Each row has contributions, distributions (magnitude), operating result, change in total net assets.
const quarters=[
 [7758988443,6646969666,-15128427303,-14016408526],
 [4285909689,7236496312,-7048147970,-9998734593],
 [7796852585,2671476854,18519927257,23645302988]
];
const totals=quarters.reduce((a,q)=>q.map((x,i)=>a[i]+x),[0,0,0,0]);
const first=67401155244,last=67031315113;
assert.equal(first+totals[3],last);
assert.equal(totals[2],-3656648016);
assert.equal(1358680000+465320000-409240000,1414760000);
for(const [i,[issued,redeemed,ops,delta]] of [...quarters,totals].entries()){
 assert.equal(issued-redeemed+ops,delta);
 const row=['Q1','Q2','Q3','Nine months'][i];
 const line='| '+[row,dollars(issued),dollars(redeemed),signed(issued-redeemed),signed(ops),signed(delta)].join(' | ')+' |';
 if(process.argv.includes('--rows'))console.log(line);
 else assert(claims.includes(line),row);
}
if(!process.argv.includes('--rows')){
 for(const x of [first,last])assert(claims.includes(dollars(x)));
 assert.equal(((last/first-1)*100).toFixed(2),'-0.55');
 assert.equal(((47.38/49.61-1)*100).toFixed(2),'-4.50');
 console.log('IBIT quarterly flows, operating results, balances and share counts reconcile.');
}
// IBIT fact sheet pp. 1–2 and September 2026 10-Q. Use cents for the bridge.
{
 const issuerShares=1414960000, reportedShares=1414760000, basketSize=40000;
 const basketCents=189575584, coinsDisplayed=801033;
 const deltaPriceCents=8372181-8369725, issuerCents=6706047000000;
 const shareEffect=(issuerShares-reportedShares)/basketSize*basketCents;
 const priceEffect=deltaPriceCents*coinsDisplayed;
 const delta=issuerCents-last*100, model=shareEffect+priceEffect;
 assert.equal(deltaPriceCents,2456);
 assert.equal(issuerShares-reportedShares,200000);
 assert.equal((issuerShares-reportedShares)/basketSize,5);
 assert.equal(28437344-28436623,721);
 assert.equal(67044294946+23930+28437344-28436623-13004484,last);
 assert.equal(Math.round(issuerShares/basketSize*basketCents/1e6)*1e6,issuerCents);
 assert.equal(Math.round((last*100+model)/1e6)*1e6,issuerCents);
 assert.equal(delta-model,273732);
 if (!process.argv.includes('--rows')) {
   for (const n of [delta,priceEffect,shareEffect,model])
     assert(claims.includes('$'+(n/1e8).toFixed(3)+' million'));
   assert(claims.includes((delta/last).toFixed(4)+'%'));
   for(const s of ['1,414,960,000','1,414,760,000','$1,895,755.84','$83,721.81','$83,697.25','801,033','$67,060.47 million','$67,031,315,113','net to $721'])
     assert(claims.includes(s));
   console.log('IBIT same-date price and share-count comparison matches published precision. Share-count cause unknown.');
 }
}
// Circle Q3 2026 Form 10-Q, MD&A, September 30 snapshots in millions.
const report=chapter('reserves');
const snapshots=[[9649,0,64165,73749],[9732,1758,62467,73879]];
const rows=snapshots.map(([cash,bills,shares,supply])=>{
 const sum=cash+bills+shares;
 return [cash,bills,shares,sum,supply,sum-supply];
});
const display=n=>n.toLocaleString('en-US');
['Cash line in filing','US Treasuries held directly','Shares in the Circle Reserve Fund','Sum of those three lines','USDC in circulation at period end','Difference between reported measures'].forEach((label,i)=>{
 const line='| '+label+' | '+rows.map(row=>display(row[i])).join(' | ')+' |';
 assert(report.includes(line),line);
});
const [cash,,fund,total]=rows[1];
assert(report.includes((fund/total*100).toFixed(2)+'%'));
// Exact US dollars, later date of each monthly report, September to November 2026.
// Treasuries, repo, fund cash, fund adjustment, fund total, direct Treasuries,
// outside cash, outside adjustment, reserve total, circulation.
const reserves=[[25361578416,36654000000,1003847741,-552000382,62467425775,1757678272,9502194346,229389308,73956687701,73878861314],[25400521275,32442000000,1003464665,121670296,58967656236,1888539014,10631263017,-955592892,70531865375,70453807800],[18860436964,36353000000,1003346598,251171342,56467954904,2228157584,8900649957,500903585,68097666030,68019310326]];
for (const r of reserves){
 assert.equal(r.slice(0,4).reduce((a,b)=>a+b),r[4]);
 assert.equal(r.slice(4,8).reduce((a,b)=>a+b),r[8]);
 r.push(r[8]-r[9]);
}
const millions=n=>(Math.abs(n)/1e6).toLocaleString('en-US',{minimumFractionDigits:3,maximumFractionDigits:3});
const body=report.split('| Reported item |')[1].trim().split('\n').slice(2,13);
for(const [i,line] of body.entries()){
 const columns=line.replaceAll('**','').split('|').slice(2,5).map(s=>s.trim());
 const computed=reserves.map(r=>(r[i]<0?'−':[3,7].includes(i)?'+':'')+millions(r[i]));
 assert.deepEqual(columns,computed);
}
assert.equal(body.length,11);
const [sep,,nov]=reserves;
const adjusted=sep[6]+sep[7];
assert.deepEqual([adjusted,sep[5],sep[4],sep[8],sep[9],sep[10]].map(n=>Math.round(n/1e6)),rows[1]);
for(const amount of [sep[6],sep[7],adjusted,sep[10]])assert(report.includes('$'+display(amount)));
const need=10000000000-sep[6];
for(const n of [need,500000000-need])assert(report.includes('$'+millions(n)+' million'));
assert(report.includes('$'+(10000-cash)+' million'));
assert.equal(((sep[9]-nov[9])/1e9).toFixed(2),'5.86');
assert.equal(((sep[4]-nov[4])/1e9).toFixed(2),'6.00');
console.log('Three detailed USDC examinations, two quarterly snapshots and the illustrative cash timing comparison reconcile.');
// Page 2 of October 2026 examination. Values in whole USDC units.
const fridays=[[73784285417,2087611998,145158012,230847,71551284560],[73525235142,1758217803,1313066837,142702,70453807800]];
const weekly=report.split('| Item | October 23 | October 30 |')[1].trim().split('\n').slice(1,6);
assert.equal(weekly.length,5);
for (const [i,line] of weekly.entries()){
 assert.deepEqual(line.replaceAll('**','').split('|').slice(2,4).map(v=>v.trim()),fridays.map(row=>display(row[i])));
}
for(const [issued,unissued,restricted,pending,supply] of fridays)assert.equal(issued-unissued-restricted-pending,supply);
assert.equal(fridays[1][4],reserves[1][9]);
for(const i of [0,2,4])assert(report.includes(display(Math.abs(fridays[0][i]-fridays[1][i]))));
console.log('October circulation, exclusions and weekly changes agree with both reported dates.');
// Tether direct-redemption fee illustration, assuming eligibility and acceptance.
{
 const access=chapter('market-access');
 const usd=n=>'$'+n.toLocaleString('en-US');
 const fee=n=>n<100000?null:Math.max(1000,n*0.001);
 assert.equal(fee(99999),null);
 assert(access.includes('| $90,000 | Below the minimum |'));
 for(const n of [100000,1000000,2000000]){
  const applied=fee(n);
  assert(access.includes('| '+[n,applied,n-applied].map(usd).join(' | ')+' |'));
 }
 assert.equal(fee(100000)/100000,0.01);
 console.log('Illustrative USDT fee thresholds and net amounts reconcile.');
}
// Additional procurement costs in thousands. Derive the last column separately
// by comparing each choice to every alternative in every possible future.
{
 const note=chapter('readiness');
 const compare=refund=>{
   const costs=[[0,180,180],[30,30+30,30+180-refund],[100,100,100]];
   const regret=costs.map(choice=>Math.max(...costs.flatMap(other=>choice.map((v,j)=>v-other[j]))));
   const least=costs[0].map((_,j)=>Math.min(...costs.map(c=>c[j])));
   const ceiling=costs.map(c=>Math.max(...c));
   return {costs,regret,least,ceiling};
 };
 const t=compare(0);
 const captions=['Keep the regular slot','Pay 30 to reserve capacity','Complete the change early'];
 for(const [i,row] of t.costs.entries())
   assert(note.includes('| '+[captions[i],...row,t.regret[i]].join(' | ')+' |'));
 assert(note.includes('| Lowest cost in each future | '+t.least.join(' | ')+' | — |'));
 for(let r=0;r<=30;r++){
   const {regret,ceiling}=compare(r);
   assert.deepEqual(regret,[120,110-r,100]);
   assert.equal(ceiling.indexOf(Math.min(...ceiling)),2);
   assert.equal(Math.sign(regret[1]-regret[2]),Math.sign(10-r));
 }
 assert.equal(compare(30).regret[1],80);
 assert(note.includes('refund of $10,000')&&note.includes('to $80,000'));
 console.log('Renewal example and change in ranking at a $10,000 refund verified.');
}
// Lee Enterprises. Tenths of $1 million. First two rows are distinct fiscal years.
// Later amounts within FY26 are cumulative, including both reported categories.
{
 const report=chapter('reporting');
 const items=[[20],[20],[8,58],[9,64],[9,64]];
 const total=parts=>parts.reduce((a,b)=>a+b,0);
 const running=items.map(total);
 const increments=running.map((n,i)=>i<2 ? n : n-running[i-1]);
 assert.deepEqual(increments,[20,20,46,7,0]);
 assert.equal(total(increments),running[0]+running[4]);
 const amount=n=>'$'+(n/10).toFixed(1);
 const rows=report.split('## How long did insurance take to pay?')[1].split('## What to record')[0].split('\n').filter(line=>line.startsWith('| ['));
 assert.equal(rows.length,5);
 rows.forEach((line,i)=>assert(line.includes('| '+items[i].map(amount).join(' + ')+' | '+amount(increments[i]))));
 assert(report.includes(amount(total(increments))+' million'));
 assert(report.includes(amount(105-total(increments))+' million difference'));
 console.log('Lee fiscal-year insurance totals and incremental receipts reconcile to reported precision.');
}
// Different amounts of the original asset can be replaced despite identical cash.
{
 const text=chapter('recoveries');
 const claim=100, payout=120;
 const rows=text.split('\n').filter(x=>x.startsWith('| $'));
 assert.equal(rows.length,3);
 [80,120,200].forEach((price,i)=>{
  const diff=payout-price;
  const change=diff===0?'Exact':'$'+Math.abs(diff)+(diff>0?' left':' needed');
  const units=(payout/price).toFixed(2);
  assert.equal(rows[i],['', '$'+price, payout*100/claim+'%',units,change,''].join(' | ').trim());
 });
 console.log('Three replacement prices match cash, units and surplus or shortfall.');
}
// NAO, paras 1.16–1.17. The second proportion is conditional on sign-up.
{
 const access=chapter('access'), created=10000*38/100, mismatch=created*83/1000;
 assert.equal(created,3800);
 assert.equal(Math.round(mismatch),315);
 assert.equal(Math.round(created-mismatch),3485);
 for(const n of [created,Math.round(mismatch),Math.round(created-mismatch)])assert(access.includes(n.toLocaleString('en-US')));
 console.log('Driving service example applies the mismatch rate to completed accounts.');
}
// CFPB lists separate allocations, not an account of payments.
{
 const doc=chapter('confirmation');
 const allocated=[46248291,8965767,30483776];
 const sum=allocated.reduce((a,b)=>a+b,0);
 assert.equal(sum,85697834);
 for(const v of [...allocated,sum])assert(doc.includes('$'+v.toLocaleString('en-US')));
 console.log('Three Synapse fund allocations sum to $85,697,834. Payments unresolved.');
}
// Comparing four funds. BTC quantities are transcribed as ten-thousandths of one BTC.
{
 const text=chapter('contagion');
 const f=[
  // ticker in September, units, displayed quantity increment, price in cents, dollar value, reporting increment
  ['IBIT',8010330000,10000,8369725,67044294946,1],
  ['FBTC',1831670000,10000,8369725,15330573000,1000],
  ['BITB',379261475,1,8355683,3168989000,1000],
  ['ARKB',345784206,1,8355179,2889089000,1000]
 ];
 const num=x=>x.toLocaleString('en-US',{maximumFractionDigits:4});
 for(const [ticker,q,h,p,v,u] of f){
  const row=text.split('\n').find(line=>line.startsWith('| [')&&line.includes(ticker+']'));
  assert(row&&row.includes('| '+num(q/10000)+' | $'+num(v)+' |'));
  assert(text.includes('$'+num(p/100)));
  // Compare the intervals for the rounded quantity times price and the rounded dollar amount.
  for(const sign of [-1,1]){
   const value=(2n*BigInt(q)+BigInt(sign*h))*(2n*BigInt(p)+BigInt(sign));
   const bound=2000000n*BigInt(2*v-sign*u);
   assert(BigInt(sign)*(value-bound)>=0n,ticker);
  }
 }
 const [i,fid,bit,ark]=f.map(x=>x[1]), total=i+fid+bit+ark;
 assert.equal(total,10567045681);
 assert.equal(total-fid,8735375681);
 for(const c of [total,total-fid])assert(text.includes(num(Math.round(c/10000))+' BTC'));
 const pct=(num,den)=>(num*100/den).toFixed(1)+'%';
 assert.equal(pct(i+bit+ark,total),'82.7%');
 assert.equal(pct(bit+ark,fid+bit+ark),'28.4%');
 assert(text.includes('82.7%')&&text.includes('28.4%'));
 const base=15304852517,index=15331574748,late=15330572825;
 for(const n of [base,index,late,index-base,late-base,index-late])assert(text.includes('$'+num(n)));
 assert.equal(Math.round(late/1000)*1000,f[1][4]);
 console.log('Four bitcoin fund investment schedules match reported precision. Sample sensitivity and Fidelity valuation differences checked.');
}
{
 // ECB outsourcing register, 2024 collection, slide 13. Tenths of a percent.
 const matrix=[[737,[52,829,119]],[86,[52,611,337]]];
 const sum=a=>a.reduce((x,y)=>x+y,0);
 assert.equal(sum(matrix.map(([w])=>w))+177,1000);
 const joint=sum(matrix.map(([w,row])=>{
  assert.equal(sum(row),1000);
  return w*(row[1]+row[2]);
 }));
 assert.equal(joint,780204);
 const text=chapter('readiness');
 for(const label of ['€73.70','€8.60','5.2%','94.8%', '€'+Math.round(joint/10000)+' per €100'])assert(text.includes(label));
 console.log('ECB joint budget estimate checked against both conditional distributions.');
}
{
 // Tether International September 30, 2026. Financial Figures pp. 3 and 4.
 const short=[122839738995,9518706336,7177537907,21981521,20427407];
 const sum=a=>a.reduce((x,y)=>x+y,0);
 const btc=8367170264;
 const assets=sum([sum(short),63881392,19084651736,btc,4177803686,6004074506,14175117624]);
 const tokens=183469787261, liabilities=183496460904, excess=assets-liabilities;
 assert.equal(sum(short),139578392166);
 assert.equal(assets,191451091374);
 assert.equal(excess,7954630470);
 const section=report.split('## Could a bitcoin price shock')[1];
 for (const n of [assets,tokens,liabilities-tokens,liabilities,excess,btc,sum(short),short[0],short[4]])assert(section.includes(display(n)),n);
 for(const d of [(100*btc/assets).toFixed(2)+'%',(btc/excess).toFixed(2)+'%', '$'+(btc/1e8).toFixed(1)+' million'])assert(section.includes(d),d);
 console.log('Tether assets and liabilities, direct share and isolated 1% price illustration reconcile.');
}
{
 // Coinbase reconciliation from net income to adjusted EBITDA, $000.
 const text=chapter('reporting');
 const fy25=345179, ytd25=354630;
 const delta=[306654,47976,fy25-ytd25,8610,-33854,-18441];
 assert.equal(delta[0]+delta[1],ytd25);
 assert.equal((-delta[2]/1000).toFixed(1),'9.5');
 assert.equal(delta[3]+delta[4],-25244);
 assert.equal(delta.slice(3).reduce((s,x)=>s+x,0),-43685);
 const million=n=>(n/1000).toFixed(3);
 let end=0;
 for(const q of delta){
  end+=q;
  const part='| '+(q<0?'−':'+')+million(Math.abs(q))+' | '+million(end)+' |';
  assert(text.includes(part),part);
 }
 assert.equal(end,301494);
 assert(text.includes('$'+million(end)+'m of net incident charges'));
 console.log('Coinbase quarterly changes, first half, nine-month balances and full year agree.');
}
{
 const eur=n=>'€'+n.toLocaleString('en-US');
 for(const fixed of [400000,800000]){
  const q=fixed/4;
  const figures=[fixed,q,Math.max(125000,q),Math.max(150000,q)];
  assert(claims.includes('| '+figures.map(eur).join(' | ')+' |'));
 }
 console.log('Both fictional EU provider minimums use the higher of class and overhead amounts.');
}
{
 const air=chapter('contagion');
 // July 2024 domestic scheduled flights and all-cause cancellations, DOT 6/6A.
 const rows=[[92296,6053],[46130,1682],[138426,7735],[24769,1278]];
 for(const col of [0,1])assert.equal(rows[0][col]+rows[1][col],rows[2][col]);
 for(const [total,cancel] of rows){
  const expected='| '+display(total)+' | '+display(cancel)+' | '+(cancel/total*100).toFixed(1)+'% |';
  assert(air.includes(expected),expected);
 }
 assert(air.includes('$'+(380+170-50)+' million of adverse operating impact'));
 console.log('Airline monthly rates, network totals and operating impact arithmetic agree.');
}
{
 const watch=chapter('watchlist');
 // Netherlands Court of Audit, Feb 2026, figures 13, 14 and 19 and accompanying text.
 const n=63,prep=18,inventory=29,pilots=3+3;
 function outside(a,b){
  const allowed=[];
  for(let both=0;both<=n;both++){
   const cells=[a-both,b-both,both,n-a-b+both];
   if(cells.some(x=>x<0))continue;
   assert.equal(cells.reduce((s,v)=>s+v),n);
   allowed.push(a-both);
  }
  return [Math.min(...allowed),Math.max(...allowed)];
 }
 const [withoutPrep,maximum]=outside(inventory,prep),[noPilot]=outside(prep,pilots);
 assert.deepEqual([withoutPrep,maximum,noPilot],[11,29,12]);
 for(const phrase of [prep+' of '+n,inventory+' of '+n,'**At least '+withoutPrep+'**','all '+maximum+' could fit among the '+(n-prep),'**At least '+noPilot+'**'])assert(watch.includes(phrase),phrase);
 console.log('Dutch inventory and pilot bounds checked against every feasible pairwise overlap.');
}
{
 const doc=chapter('reporting');
 // Joint ESAs 2025 DORA report, para. 23. Check the statement conditional on a common base.
 const sum=32+26;
 assert(doc.includes('**'+sum+'%**'));
 assert(sum+1<200/3); // two percentages each rounded to nearest point
 console.log('DORA transaction categories total 58% on a common base. Two thirds is outside the rounding range.');
}
{
 const doc=chapter('access');
 // UK Cabinet Office UIN 20637, eight months, the last ending March 26.
 const monthly=[[205864,204652,217962,214731,183075,342315,258010,217006,1843615],[7009,5938,6687,9297,5944,12116,4174,2636,53801],[124,511,544,1008,775,1700,2274,1620,8556]];
 const [app,web,branch]=monthly.map(line=>{
  const value=line.slice(0,8).reduce((a,b)=>a+b,0);
  assert.equal(value,line[8]);return value;
 });
 const sum=app+web+branch,extra=Math.round(.01*app);
 for(const n of [app,web,branch,sum,extra,branch+extra,47867,40639,47867-40639])assert(doc.includes(n.toLocaleString('en-US')));
 for(const x of [(branch/sum*100).toFixed(2)+'%',((branch+extra)/branch).toFixed(2)+' times',(40639/47867*100).toFixed(1)+'%'])assert(doc.includes(x),x);
 console.log('One Login monthly route totals, counter scenario and separate Companies House attendance counts checked.');
}
{
 // FDIC May 2026, Table 2, notes 41 and 61, pages 34–35. Tenths of a billion.
 const svb=chapter('contagion');
 const wire=410-128,fall=1507-1205;
 assert.equal(wire,282);
 assert.equal(fall,302);
 assert.equal(Math.round(100*wire/fall),93);
 const union=73,monday=55,tuesday=36,both=monday+tuesday-union;
 assert.equal(both,18);
 const buckets=[monday-both,tuesday-both,both,100-union];
 assert.equal(buckets.reduce((a,b)=>a+b),100);
 assert.equal(83+51-106,28);
 for(const figure of [wire,fall,fall-wire,83+51,106,121])assert(svb.includes('$'+figure/10+'bn'));
 assert(svb.includes('**'+both+'%**'));
 assert(svb.includes('roughly '+Math.round(100*wire/fall)+'%'));
 console.log('SVB wire and domestic balance measures, repeated depositors and new transfer totals reconciled at published precision.');
}
{
 // FCA Financial Lives 2024. Published weights and percentages are rounded separately.
 const claims=chapter('claims'),access=chapter('access');
 const direct=424,all=17950,adults=54151439;
 const count=direct*adults/all/1e6,rate=Math.round(152*100/410);
 assert.equal(count.toFixed(2),'1.28');
 assert.equal(rate,37);
 assert(claims.includes('**'+count.toFixed(2)+' million**')&&claims.includes('**'+rate+'%**'));
 for(const [base,known,published,uncertain,rebased] of [[233,193,17,18,20],[131,114,45,14,53]]){
  assert(known<base);
  // Are the two published rates compatible given rounding?
  assert((published-.5)/(1-(uncertain-.5)/100)<rebased+.5);
  assert((published+.5)/(1-(uncertain+.5)/100)>rebased-.5);
  for(const term of [base+' respondents',known+' respondents',published+'%',rebased+'%'])assert(access.includes(term));
 }
 console.log('FCA survey percentages checked at published precision. The slide 148 headcount stays unresolved.');
}
{
 const life=chapter('lifetimes');
 // Eskom release. Quantities in thousands, precision as published.
 const active=5500;
 for(const base of [6910,7250])assert(life.includes('**'+(100*active/base).toFixed(1)+'%**'));
 assert.equal(Math.round((6910+341)/10)*10,7250);
 assert.equal(2200-900,1300);
 console.log('Eskom customer-base change and account correction figures reconcile at reported precision.');
}
{
 // Enumerate first-of-month starts for the maintenance-window comparison.
 const life=chapter('lifetimes'),dates=life.split('### When does a year change')[1].split('\n## ')[0];
 const show=d=>d.toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'});
 const fmt=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 let late=0;
 for(const end of [Date.UTC(2031,0,1),Date.UTC(2032,0,1)]){
  for(const finish of [Date.UTC(2031,0,1),Date.UTC(2031,11,31)]){
   const possible=[];
   for(let i=0;i<60;i++){
    const start=new Date(Date.UTC(2027,i,1)),ready=new Date(Date.UTC(2027,i+10,1));
    if(ready.getUTCMonth()===8 && ready<end && ready<=finish)possible.push([start,ready]);
   }
   const [start,ready]=possible.at(-1);
   late+=Number(start.getUTCFullYear()===2030);
   assert(dates.includes('| '+[fmt(new Date(end)),fmt(new Date(finish)),show(ready),show(start)].join(' | ')+' |'));
   if(end===Date.UTC(2031,0,1)){
    assert.equal(show(possible.at(-2)[0]),'November 2028');
    assert.equal(show(start),'November 2029');
   }
  }
 }
 assert.equal(late,1);
 console.log('Four planning cases matched the last September window before supplier support ends.');
}
{
 const scope=chapter('harm'),base=640994,enrolled=91000;
 assert(scope.includes('**'+base.toLocaleString('en-US')+' residents**'));
 assert(scope.includes(enrolled.toLocaleString('en-US')+' residents'));
 assert(scope.includes('**'+Math.round(100*enrolled/base)+'%**'));
 console.log('Connecticut monitoring enrollment share matches the rounded figures.');
}
{
 // HHS Office for Civil Rights, both annual reports, PDF page 9.
 const reports=chapter('reporting');
 const raw=[
   [[461,152,116,3],[43048365,55519648,14600391,5209],11270000,746],
   [[505,106,50,2],[34456670,206921071,1303493,226822],192000000,742]
 ];
 const sum=v=>v.reduce((a,b)=>a+b,0);
 const [a,b]=raw.map(([counts,people,max,portal])=>{
  const n=sum(counts),total=sum(people);
  for(const figure of [n,portal,total,max])assert(reports.includes(figure.toLocaleString('en-US')));
  assert(reports.includes(Math.round(100*max/total)+'%'));
  assert(reports.includes('**'+((total-max)/1e6).toFixed(1)+' million**'));
  return {n,total,rest:total-max};
 });
 for(const key of ['n','total','rest']){
  const pct=100*(b[key]-a[key])/a[key];
  assert.equal(pct>0,key==='total');
  assert(reports.includes('**'+Math.abs(pct).toFixed(1)+'%**'));
 }
 console.log('Both HHS totals match the four entity groups. Excluding each largest event reverses the comparison.');
}
{
 // HM Land Registry 2025–26, Appendix D in pounds. Financial notes in thousands of pounds.
 const paid=[[77,181390,180005],[80,673562,236066],[1,0,702],[5,779088,153798],[6,2950,9331],
  [0,0,0],[5,200,4391],[1,0,3],[7,5350,10428],[341,7042,76369],[252,38077,82157],[0,0,0]];
 const total=[0,1,2].map(i=>paid.reduce((n,row)=>n+row[i],0));
 assert.deepEqual(total,[775,1687659,753250]);
 // Appendix D prints a different subtotal. Keep both figures. Never allocate the discrepancy.
 const publishedLoss=1688459,reportedCosts=753250;
 const gross=publishedLoss+reportedCosts,net=gross-112192;
 const rowGross=total[1]+total[2],delta=gross-rowGross;
 assert.equal(delta,800);
 assert.equal(gross,2441709);
 assert.equal(net,2329517);
 assert.equal(rowGross,2440909);
 const section=chapter('approval');
 assert(section.includes((100*(paid[3][1]+paid[3][2])/rowGross).toFixed(2)+'%'));
 const lostShare=(100*(paid[10][1]+paid[10][2])/gross).toFixed(2);
 assert.equal(lostShare,'4.92');
 assert(section.includes('4.92%')&&section.includes('4.96%'));
 for(const n of [gross,net,paid[3][1],paid[3][2],publishedLoss,total[1],rowGross,delta])assert(section.includes('£'+n.toLocaleString('en-GB')));
 for(const ratio of [paid[3][0]/total[0],(paid[3][1]+paid[3][2])/gross])assert(section.includes('**'+(100*ratio).toFixed(2)+'%**'));
 const reported=8100+1524,unreported=35300-1589;
 const revision=2473-917,final=43400+revision-1621;
 assert.deepEqual([reported,unreported,revision,final],[9624,33711,1556,43335]);
 assert.equal(reported+unreported,final);
 assert.equal(Math.round(unreported*100/final),78);
 for(const n of [reported,unreported,final,revision])assert(section.includes('£'+(n/1000).toFixed(3)+'m'));
 console.log('Land Registry checks confirmed an unresolved £800 Appendix D difference and both routes to the closing provision.');
}
{
 // Tenths of $1m. Each printed $0.01bn interval has half-width 50 here.
 const text=chapter('contagion').split('## Would a company')[1].split('## Could it reach')[0];
 const rows=text.split('\n').filter(s=>/^\| \[(Nov|Dec) /.test(s))
  .map(s=>s.split('|').slice(2,5).map(x=>Math.round(Number(x.replaceAll(',',''))*10)));
 assert.deepEqual(rows,[[47500,1512,49012],[37300,10900,48200],[36800,8474,45274],[36600,10800,47400]]);
 for(const [reserve,cash,total] of rows)assert.equal(reserve+cash,total);
 const [n0,n1,d0,d1]=rows;
 const uses=176+648,nov=n0[2]-n1[2];
 assert.deepEqual([n0[0]-n1[0],nov,uses,uses-nov],[10200,812,824,12]);
 // Construct one feasible allocation. Existence does not prove actual amount.
 const rounds=(amount,expected)=>assert.equal(Math.round(amount/100)*100,expected);
 for(const transfer of [9990,10000]){
   rounds(n0[0]-176-transfer,n1[0]);
   rounds(n0[1]-648+transfer,n1[1]);
 }
 const issued=6295,added=issued-3283-683;
 assert.equal(added,2329);
 rounds(d0[0]-143-90,d1[0]);
 rounds(d0[1]+added,d1[1]);
 assert.deepEqual([d1[2]-d0[2],added-143-90],[2126,2096]);
 for(const s of ['$1,020m','$81m','$82.4m','$1.2m','$629.5m','$213m','$209.6m','855,000 BTC','September 15, 2027'])assert(text.includes(s));
 console.log('Strategy dollar balances and stock proceeds checked. Multiple November reallocations fit the published precision.');
}
{
 const s=chapter('contagion').split('### When the bitcoin is pledged')[1].split('## Could it reach')[0];
 const principal=200,example=250;
 const [call,target,lower]=[130,143,105].map(p=>p*principal/100);
 assert(lower<example && example<call && call<target);
 assert.deepEqual([call,target,lower,target-example,target-call],[260,286,210,36,26]);
 assert.equal((404.6/principal*100).toFixed(1),'202.3');
 assert.equal(6997+7500+4253,18750);
 assert.equal(450+300,750);
 for(const term of ['125%','130%','143%','105%','202.3%','17,477','13,597','18,750','4,253','4,850','163%','30-day','24-hour'])assert(s.includes(term));
 for(const value of [principal,example,call,target,lower,target-example,target-call,750])assert(s.includes('$'+value+'m'));
 console.log('Collateral trigger, restoration, default and overlapping claims distinguished. MARA opening pledges and payoff amounts agree.');
}
{
 // Ofgem, figures in thousands of pounds. Carry published precision differences.
 const s=chapter('readiness').split('### How much will Britain')[1].split('## Is it worth paying')[0];
 const submitted=70488,consult=69222,final=68322;
 assert.deepEqual([14860+55629-submitted,14860+54362-consult,14860+53462-final],[1,0,0]);
 assert.equal(79159-(submitted+8670),1);
 assert.equal((55629-54362)-(submitted-consult),1);
 assert.equal(consult-final,900);
 for(const k of [submitted,consult,final,79159,900,14860,53462,1,70489])assert(s.includes('£'+(k/1000).toFixed(3)+'m'));
 for(const k of [79159,final+8670,submitted-final])assert(s.includes('£'+(k/1000).toFixed(1)+'m'));
 console.log('Ofgem service budget reconciled. Original £1,000 rounding differences preserved. Individual project allowance undisclosed.');
}
{
 const article=chapter('confirmation').split('## Would a second count')[1].split('## Can someone recover')[0];
 const images=5025863+271399,contests=295+1660,checked=13719,discrepancies=86+1;
 assert.equal(images,5297264-2);
 assert.equal(contests,1955);
 assert.equal((100*checked/images).toFixed(3),'0.259');
 assert.equal(381+61,442);
 assert.equal((100*381/442).toFixed(1),'86.2');
 for(const n of [5025863,271399,images,5297264,contests,checked,discrepancies,381,61,442,41881])assert(article.includes(n.toLocaleString('en-US')));
 assert(article.includes('86.1%')&&article.includes('86.2%'));
 console.log('Paper batches, image counts and discrepancy categories reconciled. Published one-decimal percentage difference retained.');
}
{
 const s=chapter('harm').split('### Why did a $298')[1].split('## What a payment record')[0];
 // Work in cents through final rounding. The five days are only an arithmetic bridge.
 const subtotal=6997781300+13995562600+1239548450+1454899298+6092759000;
 const days=(Date.UTC(2026,3,29)-Date.UTC(2026,3,24))/86400000;
 const figure=subtotal+days*2160400;
 assert.deepEqual([subtotal,days,figure],[29780550648,5,29791352648]);
 for(const n of [subtotal,figure])assert(s.includes('$'+(n/1e8).toFixed(3)+'m'));
 assert(s.includes('$'+(figure/1e8).toFixed(1)+'m'));
 assert.equal(290-203,87);
 assert.equal(285+570,855);assert.equal(285+285,570);
 for(const v of [855,570,285,70,309,290,203,87])assert(s.includes('$'+v+'m'));
 console.log('Syntel history, published judgment components and incremental cash pledged reconcile. Payment not assumed.');
}
{
 const s=chapter('claims').split('## What if the customer has been out of contact')[1].split('## A falling fund')[0];
 const date=n=>new Date(Date.UTC(2026,9+n,15));
 const claim=Date.UTC(2028,4,1);
 assert(date(18).getTime()<claim&&claim<date(20).getTime());
 for(const d of [date(0),date(18),date(20),new Date(claim)])assert(s.includes(d.toLocaleDateString('en-US',{dateStyle:'long',timeZone:'UTC'})));
 console.log('Illustrative May claim falls between the two California conversion dates. Form of recovery remains open.');
}
{
 const trade=chapter('market-access').split('### Did the cancellation come first?')[1].split('## When could')[0];
 for(const t of [400,470,530])assert(trade.includes('| '+t+' | '+(t-50)+'–'+(t+50)+' |'));
 for(const [t,lo,hi] of [[470,-30,170],[530,30,230]]){
  const gaps=new Set();
  for(let broker=-50;broker<=50;broker++)for(let venue=-50;venue<=50;venue++)gaps.add(t+venue-400-broker);
  assert.equal(Math.min(...gaps),lo);
  assert.equal(Math.max(...gaps),hi);
  assert.equal(gaps.size,hi-lo+1);
 }
 const inventory=chapter('access').split('### Can a missing report')[1].split('## A passport')[0];
 for(const [current,removed] of [[85,10],[85,4],[87,4]]){
  const count=100-removed;
  assert(inventory.includes(current+' of '+count+', or '+(100*current/count).toFixed(1)+'%'));
  assert.equal(10*current>=9*count,current===87||removed===10);
 }
 assert.equal(96-87,9);
 console.log('Checked trade ordering at both timing bounds and the device coverage decision in all three cases.');
}
{
 const note=chapter('recovery').split('### What if a provider reports zero missed deadlines?')[1];
 for(const n of [3,30,300]){
  let lo=0,hi=1;
  for(let step=0;step<52;step++){
   const p=(lo+hi)/2;
   let noMiss=1;
   for(let i=0;i<n;i++)noMiss*=1-p;
   if(noMiss>0.05)lo=p;else hi=p;
  }
  assert(note.includes('| '+n+' | 0 | '+(100*hi).toFixed(2)+'% |'));
 }
 assert.equal(Math.round(100*.95**30),21);
 assert(.95**300<1e-6);
 console.log('Three upper limits checked by independent interval search on the probability of zero late payments.');
}
{
 const note=chapter('market-access').split('### Which record controls a tokenized fund share?')[1].split('## A trade can settle')[0];
 const chain=25790161,liquidity=38288958,total=64079119;
 assert.equal(chain+liquidity,total);
 for(const value of [chain,liquidity,total])assert(note.includes('$'+value.toLocaleString('en-US')));
 assert(note.includes('**'+(100*chain/total).toFixed(2)+'%**'));
 console.log('Fidelity Treasury Digital Fund net assets reconcile across the two classes at October 31.');
}
{
 const note=chapter('reporting').split('### What does public silence tell us?')[1].split('## When should')[0];
 const filing=Date.UTC(2024,6,12);
 for(const [m,d,elapsed] of [[3,19,84],[4,6,67]]){
  const date=Date.UTC(2024,m,d);
  assert.equal((filing-date)/86400000,elapsed);
  assert(note.includes(new Date(date).toLocaleDateString('en-US',{month:'long',day:'numeric',timeZone:'UTC'})));
  assert(note.includes('**'+elapsed+' '));
 }
 console.log('AT&T claim and cover dates checked against July 12 filing date.');
}
{
 const sequence=chapter('decisions').split('## The fifteen-minute warning')[1].split('## Response priorities')[0];
 const post=11;
 for(const minutes of [26,42]){
  assert(sequence.includes('4:'+minutes+' pm'));
  assert(sequence.includes((minutes-post)+' minutes'));
 }
 const changes=[1100,2500].map(rise=>rise-2100);
 assert.deepEqual(changes,[-1000,400]);
 assert(sequence.includes('$1,000 decline')&&sequence.includes('$400 gain'));
 const reports=chapter('reporting').split('### When should an early reassurance expire?')[1].split('## When should an old privacy')[0];
 for(const n of [160000,300000,20000,160000+300000+20000])assert(reports.includes(n.toLocaleString('en-US')));
 console.log('Checked the two public correction times and hypothetical prices, plus the sum of the three Medibank estimates.');
}
{
 const note=chapter('claims').split('### Do two banks provide two ways to reach the cash?')[1].split('### Does a €')[0];
 const money=n=>'$'+n.toLocaleString('en-US');
 for(const i of [0,1]){
  const placed=[249000,300000-249000];
  placed[i]+=100000;
  const insured=placed.reduce((s,n)=>s+Math.min(n,250000),0);
  const excess=placed.reduce((s,n)=>s+Math.max(n-250000,0),0);
  assert.equal(insured+excess,400000);
  assert(note.includes([i?'Second bank':'First bank',...[...placed,insured,excess].map(money)].join(' | ')));
 }
 console.log('Direct deposits at either program bank matched by bank, limit and combined balance.');
}
{
 const note=chapter('access').split('### Does 99.3% completion')[1].split('### Can a missing report')[0];
 const n=1096762,totals=[738655,1023766,1042552,1079075,1081448,1083785];
 const fmt=n=>n.toLocaleString('en-US');
 for(const k of totals)assert(note.includes([fmt(k),(100*k/n).toFixed(2)+'%',fmt(n-k)].join(' | ')));
 for(const i of [1,5])assert(note.includes(fmt(totals[i]-totals[i-1])));
 let low=n,high=0;
 for(let k=0;k<=n;k++)if(Math.round(1000*k/n)===993){low=Math.min(low,n-k);high=Math.max(high,n-k)}
 assert(note.includes('**'+fmt(low)+' to '+fmt(high)+'**'));
 console.log('Six cumulative recall counts checked. Enumerated all possible counts at the reported population to verify rounding limits.');
}
{
 const passage=chapter('decisions').split('### Two countries, nine minutes apart')[1].split('## The fifteen-minute warning')[0];
 const records=[
   ['Europe/London','04:30','2018-12-06T04:30Z'],
   ['Asia/Tokyo','13:39','2018-12-06T04:39Z'],
   ['Asia/Tokyo','18:04','2018-12-06T09:04Z'],
   ['Europe/London','21:30','2018-12-06T21:30Z'],
   ['Europe/London','03:12','2018-12-07T03:12Z']
 ];
 const minutes=records.map(([timeZone,local,iso])=>{
  const d=new Date(iso);
  assert.equal(new Intl.DateTimeFormat('en-GB',{timeZone,hour:'2-digit',minute:'2-digit'}).format(d),local);
  assert(passage.includes(local)&&passage.includes(iso.slice(11,16)));
  return d.getTime()/60000;
 });
 assert.equal(minutes[1]-minutes[0],9);
 for(const [i,j] of [[0,4],[1,2]]){
  const m=minutes[j]-minutes[i];
  assert(passage.includes(Math.floor(m/60)+' h '+m%60+' min'));
 }
 console.log('Verified both 2018 network timelines in local time and UTC.');
}
{
 const note=chapter('recovery');
 for (const [base,end] of [[300951,167866],[255,484]]){
   const delta=end-base;
   const fmt=x=>(Math.abs(x)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
   assert(note.includes([fmt(base),fmt(end),(delta<0?'−':'+')+fmt(delta)].join(' | ')));
   assert(note.includes((Math.abs(delta)*100/base).toFixed(1)+'%'));
 }
 assert(note.includes((100*(484-255)/(300951-167866)).toFixed(2)+'%'));
 assert(note.includes('₹'+Math.max(0,3-1)*100+'.'));
 assert(Math.max(0,3-5)===0 && note.includes('No delay amount under this rule.'));
 const index=chapter('access');
 for(const [first,second] of [[900,100],[100,900]]){
   const n=(12*first+60*second)/100;
   assert(index.includes(String(n)));
 }
 for(const [avg,day] of [[944,901],[977,835]]){
  assert(chapter('contagion').includes([avg/10+'%',day/10+'%',(avg-day)/10].join(' | ')));
 }
 console.log('Checked currency changes, reversal examples, sign-in weighting and the two settlement comparisons.');
}
{
 const note=chapter('readiness').split('### Was an unused precaution')[1].split('## A financial survey')[0];
 // New York Fed 1999 open market operations, Table 6, by coverage week and auction.
 const weeks=[[12,12,20,30,15,10,15],[18,25,50,50,30,25,25],[12,12,25,40,20,20,15]];
 const sum=x=>x.reduce((a,b)=>a+b,0);
 const series=weeks.map(sum);
 for(const n of [...series,sum(series)])assert(note.includes('$'+n+' billion'));
 assert.deepEqual(series,[114,223,144]);
 console.log('Checked the three standby financing totals across seven auctions.');
}
{
 const text=chapter('claims');
 for(const [date,cutoff,passed] of [['2026-12-16','18:59:59',true],['2026-03-16','19:59:59',false]]){
  const time=new Date(date+'T23:59:59Z');
  const local=zone=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,timeStyle:'medium'}).format(time);
  assert.equal(local('Europe/London'),'23:59:59');
  assert.equal(local('America/New_York'),cutoff);
  assert.equal(cutoff<'19:15:00',passed);
  assert(text.includes((Number(cutoff.slice(0,2))-12)+cutoff.slice(2)+' pm'));
 }
 console.log('Checked the London benchmark cutoff in New York on both dates.');
}
{
 const line=chapter('claims').split('### Can an error be confirmed')[1].split('### What if the shares')[0];
 // NY Fed SOFR JSON and the April 16 worksheet, both keyed to trading day.
 const pub=[[2,180,849],[3,183,825],[4,174,859],[5,175,829],[6,175,845],[9,175,833],[10,175,811],[11,176,811],[12,173,871]];
 const info=new Map([[2,[180,807]],[3,[183,763]],[4,[172,780]],[5,[175,758]],[6,[174,775]],[9,[175,774]],[10,[175,734]],[11,[175,752]],[12,[172,793]]]);
 let a=0,b=0,same=0,unchanged=0;
 for(const [day,rate,volume] of pub){
  const [revised,size]=info.get(day);info.delete(day);
  const fmt=x=>(x/100).toFixed(2)+'%';
  assert(line.includes('| '+[day,fmt(rate),fmt(revised),volume,size].join(' | ')+' |'));
  assert(volume>size&&[0,1,2].includes(rate-revised));
  a+=volume;b+=size;
  if(rate===revised){same++;unchanged+=volume-size}
 }
 assert.equal(info.size,0);
 assert.deepEqual([a,b,same,unchanged],[7533,6936,5,311]);
 for(const n of [a,b,a-b,unchanged])assert(line.includes('$'+n.toLocaleString('en-US')+' billion'));
 console.log('All nine SOFR pairs and volume totals matched.');
}
{
 const note=chapter('market-access').split('### When does a gold token')[1].split('## A trade can settle')[0];
 const eligible=['Tuesday','Wednesday'];
 for(const t of ['16:59','17:00']){
  const i=t<'17:00'?0:1;
  assert(note.includes('| '+t+' | '+(i?'Second':'First')+' eligible day after the trade | '+eligible[i]+' |'));
 }
}
{
 const note=chapter('contagion');
 assert.equal(70*90/100,63);
 assert(note.includes('63 and seven claims'));
 const fmt=n=>'$'+(n*10000).toLocaleString('en-US');
 for(const h of [7,9,12]){
   const deductible=Math.max(0,h-8),trigger=h>8?h:0;
   assert(note.includes('| '+h+' hours | '+[h,deductible,trigger].map(fmt).join(' | ')+' |'));
   assert.equal(trigger-deductible,h<8?0:8);
 }
 assert(note.includes('potential recovery by $80,000'));
}
{
 const note=chapter('market-access');
 const lastFriday=new Date('2026-12-25T16:00:00Z');
 assert.equal(lastFriday.getUTCDay(),5);
 assert.equal(new Date(+lastFriday+7*864e5).getUTCMonth(),0);
 const clock=(h,zone)=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date('2026-12-24T'+h+':00:00Z'));
 for(const [utc,local,expected,pt] of [[16,'Europe/London','16:00','08:00'],[18,'America/Chicago','12:00','10:00']]){
  assert.equal(clock(utc,local),expected);
  assert.equal(clock(utc,'America/Los_Angeles'),pt);
  assert(note.includes('December 24, '+parseInt(pt)+' am'));
 }
 assert(note.includes('38 CME Bitcoin futures')&&note.includes(38*5+' bitcoin in contract units'));
}
{
 const dates=Array.from({length:21},(_,i)=>new Date(Date.UTC(2026,11,32+i))).filter(d=>d.getUTCDay()===5);
 assert.deepEqual(dates.map(d=>d.toISOString().slice(0,10)),['2027-01-01','2027-01-08','2027-01-15']);
 assert(chapter('market-access').includes('January 1, 8 and 15 are the three calendar Fridays.'));
}
{
 const note=chapter('market-access');
 const rows=[['Executive pay',489234017,51332440,1993271,146472262],['Auditor',628102059,59185483,1744448,null]];
 for(const [name,...inputs] of rows){
  const total=inputs.reduce((a,x)=>a+(x??0),0);
  assert.equal(total,689031990);
  const published=inputs.concat(total).map(x=>x===null?'Not applicable':x.toLocaleString('en-US'));
  assert(note.includes('| '+[name,...published].join(' | ')+' |'));
 }
 assert.equal((100*rows[0][4]/689031990).toFixed(1),'21.3');
 assert(note.includes('about 21.3%'));
}
{
 const note=chapter('harm');
 for(const [label,a,b] of [['Active freeze',7,28],['New freeze in a quarter',2,23]]){
  assert(note.includes('| '+label+' | '+a/10+'% | '+b/10+'% | +'+(b-a)/10+' percentage points |'));
 }
 assert.equal(28/7,4);
}
{
 const text=chapter('harm');
 const a=(1000-140)*39/10,b=140*91/10;
 assert.equal(a+b,4628);
 assert.equal(Math.round(100*b/(a+b)),28);
 assert([a,b].every(x=>text.includes(x.toLocaleString('en-US')+' hours')));
 assert(text.includes('28% of the effort'));
}
{
 const note=chapter('contagion');
 const buckets=[5157,4950,2167,496,1416],total=buckets.reduce((a,b)=>a+b);
 assert.equal(total,14186);
 for(const n of [...buckets,total])assert(note.includes('| '+n.toLocaleString('en-US')+' |'));
 assert(note.includes((34700/1416).toFixed(1)+'% of the category'));
 assert(note.includes((34700/total).toFixed(1)+'% of the whole'));
 assert(note.includes('$337 billion remained')&&note.includes('$347 billion was eligible'));
}
{
 const note=chapter('market-access');
 const coupon=200000000*11575/1000000;
 assert.equal(coupon,2315000);
 assert(note.includes('CHF '+coupon.toLocaleString('en-US'))&&note.includes('1.1575%'));
}
{
 const s=chapter('recovery');
 const visits=[6114,7039,6704],left=[158,360,260];
 for(const numbers of [visits,left])assert(s.includes('| '+numbers.map(n=>n.toLocaleString('en-US')).join(' | ')+' |'));
 const rates=visits.map((v,i)=>left[i]/v);
 assert(s.includes('| '+rates.map(r=>(100*r).toFixed(2)+'%').join(' | ')+' |'));
 assert.equal(Math.round(100*rates[2]/rates[0]),150);
}
{
 const s=chapter('claims'), delayed=17,used=31;
 assert(s.includes('Only '+used+' reported')&&s.includes('Of those, '+delayed+' reported'));
 assert(s.includes('**'+(100*delayed/used).toFixed(1)+'%**'));
 assert.notEqual(Math.round(100*delayed/used),53);
}
{
 const s=chapter('readiness'), costs=100000, award=costs*7/10;
 const fmt=n=>'$'+n.toLocaleString('en-US');
 for(const early of [award/2,0]){
  assert(s.includes('| '+[early,costs-early,costs-award].map(fmt).join(' | ')+' |'));
  assert.equal(costs-early<=70000,early>0);
 }
}

// ETHB September 30 schedule, December 23 daily holdings. Use ether units for both.
{
 const septFree=441284-337045,decFree=25915.28440,decStaked=270509.50290;
 assert.equal(septFree,104239);
 for (const [free,total,display] of [[septFree,441284,'23.62%'],[decFree,decStaked+decFree,'8.74%']]) {
   assert.equal((100*free/total).toFixed(2)+'%',display);
   assert.ok(claims.includes('**'+display+'**'));
 }
 assert.equal(10+90,100);
 assert.equal(Math.max(0,15-10),5);
}

// The issue date and the validation date can lead to different next actions.
{
 const span=(a,b)=>(Date.parse(b+'T00:00Z')-Date.parse(a+'T00:00Z'))/86400000;
 const validation='2026-11-01',cutover='2027-03-01',expiry='2027-04-30';
 const age=span(validation,cutover),left=span(cutover,expiry);
 assert(age>99 && age<199 && left>0 && span(validation,expiry)<199);
 const watch=chapter('watchlist');
 assert(watch.includes('it is '+age+' days old') && watch.includes('remaining '+left+' days'));
 assert.equal(span('2027-02-23','2027-03-15'),20);
}

// Published threshold counts at roughly 2035. Aggregate counts only.
{
 const note=chapter('forecast-check');
 const cases=new Set(),change=new Set();
 for(let outside20=0;outside20<=44-21;outside20++){
   for(let outside25=0;outside25<=26-21;outside25++){
     const a=23-outside20,b=13-outside25;
     if(a<0||b<0||a>21||b>21)continue;
     cases.add(a+' + '+outside20+' = 23 | '+b+' + '+outside25+' = 13');
     change.add(b-a);
   }
 }
 assert.equal(cases.size,132);
 assert.deepEqual([...change].sort((a,b)=>a-b),Array.from({length:27},(_,i)=>i-13));
 const examples=note.split('\n').filter(row=>row.includes(' = 23 | ')&&row.endsWith(' = 13 |'));
 assert.equal(examples.length,3);
 for(const row of examples)assert(cases.has(row.split('|').slice(2,4).join('|').trim()));
 assert(note.includes('13 fewer to 13 more'));
 console.log('132 possible allocations of the two survey totals reproduce the full range of net changes.');
}

// Bank of England 2024 statistics, incident notes (d) and (e).
{
 const chapterText=chapter('recovery');
 for(const [startH,startM,endH,endM,minutes] of [[10,57,15,2,245],[16,39,18,10,91]]) {
   assert.equal((endH-startH)*60+endM-startM,minutes);
   assert(chapterText.includes(minutes+' minutes'));
 }
}

// Fictional US warranty example. Constant per-incident limit assumed.
{
 const cap=10000, paid=17000,eligibleLoss=8000;
 const room=Math.min(cap,eligibleLoss,Math.max(0,2*cap-paid));
 assert.equal(room,3000);
 assert(claims.includes('at most **$'+room.toLocaleString('en-US')+'**'));
}

// EBA RAQ, autumn 2026, pp. 3, 36, 37, 57 and the companion report pp. 41–42.
// Treat the report's 66% as a rounded combined fraction. No individual data.
{
 const round=(m,n)=>Math.floor((200*m+n)/(2*n));
 const compatible=(n,shares)=>{
   const result=[];
   const visit=(xs,left)=>{
     if(xs.length===shares.length){if(left===0)result.push(xs);return;}
     for(let k=0;k<=left;k++)if(round(k,n)===shares[xs.length])visit(xs.concat(k),left-k);
   };
   visit([],n);return result;
 };
 const plans=[],dates=[];
 for(let n=1;n<=85;n++){
   for(const xs of compatible(n,[5,45,33,9,8]))
     plans.push({n,unapproved:xs[0]+xs[1]+xs[2],counts:xs});
   for(const [early,later,none] of compatible(n,[66,7,27]))
     for(let first=1;first<=early;first++)if(round(early-first,n)===65)
       dates.push({n,early,counts:[first,early-first,later,none]});
 }
 assert.deepEqual(plans.map(r=>r.n),[64,66,76,78,85]);
 assert.deepEqual(dates.map(r=>r.n),[71,74,82,83,85]);
 assert.deepEqual(plans.at(-1).counts,[4,38,28,8,7]);
 assert.deepEqual(dates.at(-1).counts,[1,55,6,23]);
 assert.deepEqual(compatible(85,[15,58,22,5]),[[13,49,19,4]]);
 assert.equal(Math.min(...plans.map(r=>r.unapproved)),53);
 assert.equal(Math.min(...dates.map(r=>r.early)),47);
 const overlaps=(a,b)=>Array.from({length:86},(_,i)=>i).filter(shared=>shared<=a&&shared<=b&&a+b-shared<=85);
 const complete=overlaps(plans.at(-1).unapproved,dates.at(-1).early);
 const any=plans.flatMap(p=>dates.flatMap(d=>overlaps(p.unapproved,d.early)));
 assert.deepEqual([Math.min(...complete),Math.max(...complete),Math.min(...any)],[41,56,15]);
 const text=chapter('readiness');
 for(const s of ['**41 banks**','**15 banks**','53 + 47','64 for Q31 and 71 for Q33','66% by 2030'])assert(text.includes(s));
 const vendors=[];
 for(let n=1;n<=85;n++)for(const xs of compatible(n,[15,58,22,5]))
   vendors.push({n,noDocs:xs[0]+xs[1],xs});
 assert.deepEqual(compatible(85,[5,26,35,32,2]),[[4,22,30,27,2]]);
 assert.deepEqual(vendors[0],{n:55,noDocs:40,xs:[8,32,12,3]});
 const jointly=(pair,v)=>Math.min(...pair.map(k=>overlaps(k,v.noDocs)[0]));
 assert.equal(jointly(complete,vendors.at(-1)),18);
 assert.equal(jointly(any,vendors[0]),0);
 assert.equal(vendors.length*dates.length*plans.length,250);
 const triples=plans.flatMap(p=>dates.flatMap(d=>vendors.map(v=>jointly(overlaps(p.unapproved,d.early),v))));
 assert.equal(Math.min(...triples),0);
 for(const key of ['18 of the 56','55 supplier replies','40 reporting','drops to **zero**'])assert(text.includes(key));
 console.log('EBA conditional counts, all 25 denominator pairs and 250 triples checked.');
}

// FINMA guidance 05/2026 p. 4. Conditional counts, not a published cross-tab.
{
 const n=60,compatible=pct=>Array.from({length:n+1},(_,k)=>k).filter(k=>Math.round(100*k/n)===pct);
 assert.deepEqual([20,8,70,2].map(compatible),[[12],[5],[42],[1]]);
 assert.equal(12+5+42+1,n);
 assert.equal(Math.round(100*(12+5)/n),28);
 assert.equal(12-Math.min(5,12),7);
 assert(chapter('readiness').includes('At least seven with a project'));
}

// CAT Alert 2020-02 v1.4. Integer tenths of a millisecond, no extra capture latency.
{
 const note=chapter('market-access').split('### Did the cancellation come first?')[1].split('## When could the public')[0];
 const gaps=(match,tol)=>{
   let lo=Infinity,hi=-Infinity;
   for(let receipt=3500;receipt<=4500;receipt++)
    for(let execution=match-tol;execution<=match+tol;execution++){
      const d=execution-receipt;
      lo=Math.min(lo,d);hi=Math.max(hi,d);
    }
   return [lo/10,hi/10];
 };
 assert.deepEqual(gaps(4700,500),[-30,170]);
 assert.deepEqual(gaps(5300,500),[30,230]);
 assert.deepEqual(gaps(4700,1),[19.9,120.1]);
 for(const s of ['350–450','420–520','480–580','469.9 and 470.1','30 milliseconds before','170 after','19.9 to 120.1 milliseconds after']) assert(note.includes(s));
 console.log('Three clock comparisons checked across the full 0.1 ms grid.');
}

// Iyer and Puri (2012), Tables 1B and 7. No assumed denominator for follow-up.
{
 const note=chapter('warnings').split('### Did depositors bring the money back?')[1].split('## Who said')[0];
 const tenths=(k,n)=>Math.round(1000*k/n)/10;
 assert.equal(307+10384,10691);
 assert.deepEqual([tenths(307,10691),tenths(422-419,419),tenths(17,307),tenths(18,307)],[2.9,0.7,5.5,5.9]);
 assert.equal(Array.from({length:308},(_,k)=>tenths(k,307)).includes(5.8),false);
 assert.equal((110-65)/10,4.5);
 for(const x of ['307 of 10,691','2.9%','41.9 million','5.8% | 42.3','11.0% | 41.8','6.5% | 42.2','0.7% higher','4.5 percentage points','5.5%','5.9%']) assert(note.includes(x),x);
}

// Wall-clock times as published. This is a scheduled window, not measured downtime.
{
 const hours = (Date.UTC(2027,0,4,9)-Date.UTC(2026,11,23,17))/3600000;
 assert.equal(hours,280);
 assert(chapter('watchlist').includes(hours+' scheduled hours'));
 console.log('Verified the advertised Australian register window across year-end.');
}
