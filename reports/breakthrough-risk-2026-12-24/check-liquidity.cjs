// Compare cumulative resources with an event-by-event cash ledger. A temporary
// external advance keeps the schedule moving when ordinary resources run out.
const assert=require('node:assert/strict');
const {planLiquidity}=require('./liquidity');
let count=0;
for(const start of [15,30,45,60])for(const at of [570,599,600,601,690,719,720,721,870,899,900,901,960])
for(let credit=0;credit<=90;++credit)
for(const second of [null,0,599,600,601,719,720,721,840,899,900,901]){
 const r=planLiquidity(start,at,credit,second);
 let available=start,borrowed=0,extra=0,first=null,peak=0,peakExtra=0,cap=credit;
 const events=[[at,75],[990,20],[600,-25],[720,-50],[900,-30]];
 if(second!==null)events.push([second,0]);
 const margins=[],limits=[];
 for(const [t,delta] of events.sort((a,b)=>a[0]-b[0]||b[1]-a[1])){
   if(!delta){
     cap+=20;
     const refinance=Math.min(extra,cap-borrowed);
     extra-=refinance;borrowed+=refinance;
   }
   available+=delta;
   if(available<0){
     const draw=Math.min(cap-borrowed,-available);
     borrowed+=draw;available+=draw;
     if(available<0){
       first??=t;
       extra-=available;available=0;
     }
   }else{
     const repayExtra=Math.min(available,extra);
     extra-=repayExtra;available-=repayExtra;
     const repay=Math.min(available,borrowed);
     borrowed-=repay;available-=repay;
   }
   peak=Math.max(peak,borrowed+extra);
   peakExtra=Math.max(peakExtra,extra);
   if(delta<0){margins.push(available+cap-borrowed-extra);limits.push(cap)}
 }
 assert.equal(available,r.close);
 assert.equal(extra+borrowed,0);
 assert.equal(first,r.first);
 assert.equal(peak,r.peak);
 assert.equal(peakExtra,r.gap);
 assert.deepEqual(limits,r.positions.map(x=>x.credit));
 assert.deepEqual(margins,r.positions.map(x=>x.margin));
 assert.equal(Math.max(0,-Math.min(...margins)),r.gap);
 ++count;
}
assert.equal(planLiquidity(30,870,0).gap,45);
assert.equal(planLiquidity(30,720,0).gap,0);
assert.equal(planLiquidity(30,721,0).gap,45);
for(const [second,gap] of [[null,15],[0,0],[720,0],[721,15],[840,15]]){
 const r=planLiquidity(30,870,30,second);
 assert.equal(r.gap,gap);assert.equal(r.close,20);
}
assert.equal(count,56784);
console.log('56,784 cash schedules matched sequential funding, refinancing and repayment at each deadline.');
