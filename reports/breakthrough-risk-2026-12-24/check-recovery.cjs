const assert=require('node:assert/strict');
const {assessQueue}=require('./recovery.js');
function processHourly(hours,arrivals,continuity,capacity,windowHours,newFirst){
 let old=0,fresh=0;
 for(let h=0;h<hours;h++)old=Math.max(0,old+arrivals-continuity);
 const start=old;
 for(let h=0;h<windowHours;h++){
  fresh+=arrivals;
  if(newFirst){
   old=Math.max(0,old-Math.max(0,capacity-fresh));fresh=Math.max(0,fresh-capacity);
  }else{
   fresh=Math.max(0,fresh-Math.max(0,capacity-old));old=Math.max(0,old-capacity);
  }
 }
 return {start,old,fresh};
}
let n=0;
for(const hours of [0,1,2,3,5,8,12])
for(const arrivals of [0,20,40,70,100,120,180,200])
for(const continuity of [0,10,30,60,80,100])
for(const windowHours of [1,2,3,4,6,8,12])
for(let capacity=0;capacity<=400;capacity+=5){
 const out=assessQueue({hours,arrivals,continuity,capacity,windowHours});
 const early=processHourly(hours,arrivals,continuity,capacity,windowHours,false);
 const late=processHourly(hours,arrivals,continuity,capacity,windowHours,true);
 assert.equal(out.old,early.start);
 assert.equal(out.minOld,early.old);assert.equal(out.maxOld,late.old);
 assert.equal(out.pending,early.old+early.fresh);assert.equal(out.pending,late.old+late.fresh);
 assert.equal(out.processed+out.pending,out.old+out.incoming);
 assert.equal(out.pending===0,capacity>=out.required);
 n++;
}
console.log(n.toLocaleString('en-US')+' combinations of workload and capacity matched hourly processing under both queue orders.');
const {compareBackup}=require('./recovery.js');
let checked=0;
for(let hours=0;hours<=12;hours++)
for(let arrivals=10;arrivals<=200;arrivals+=10)
for(let capacity=0;capacity<=400;capacity+=5)
for(let windowHours=1;windowHours<=12;windowHours++){
 const run=rate=>processHourly(hours,arrivals,rate,capacity,windowHours,true);
 const {minimum,base,handled,selected}=compareBackup({hours,arrivals,continuity:37,capacity,windowHours});
 const counted=run(37);
 assert.equal(handled,hours*arrivals-counted.start);
 assert.equal(selected.pending,counted.old+counted.fresh);
 assert.equal(base.old,hours*arrivals);
 if(minimum===null){
  const max=run(arrivals);
  assert(max.old+max.fresh>0);
 }else{
  assert(Number.isInteger(minimum)&&minimum>=0&&minimum<=arrivals);
  const enough=run(minimum);
  assert.equal(enough.fresh+enough.old,0);
  if(minimum>0){
   const fewer=run(minimum-1);
   assert(fewer.old+fewer.fresh>0);
  }
 }
 checked++;
}
assert.equal(checked,252720);
console.log(checked.toLocaleString('en-US')+' backup thresholds checked against hourly queues, including zero pause and impossible deadlines.');
const {withReview}=require('./recovery.js');
let reviews=0;
for(let hours=0;hours<=12;hours++)
for(let arrivals=10;arrivals<=200;arrivals+=10)
for(let capacity=0;capacity<=400;capacity+=5)
for(let windowHours=1;windowHours<=12;windowHours++)
for(const pct of [0,25,50,75,100]){
 const args={hours,arrivals,capacity,windowHours,continuity:37};
 // Independently accumulate later work hour by hour. All fractions are exact quarters.
 function remaining(rate,perHour=capacity){
  let todo=0;
  for(let h=0;h<hours;h++){
   const byBackup=Math.min(rate,arrivals);
   todo+=arrivals-byBackup;
   todo+=byBackup*pct/100;
  }
  for(let h=0;h<windowHours;h++)todo=Math.max(0,todo+arrivals-perHour);
  return todo;
 }
 const plan=withReview(args,pct);
 const {minimum,hourly}=plan;
 assert.equal(plan.work,remaining(37,0));
 assert.equal(plan.gap,remaining(37));
 assert.equal(remaining(37,hourly),0);
 assert(remaining(37,hourly-1)>0);
 if(minimum===null)assert(remaining(arrivals)>0);
 else{
  assert(minimum>=0&&minimum<=arrivals);
  assert.equal(remaining(minimum),0);
  if(minimum>0)assert(remaining(minimum-1)>0);
 }
 if(pct===0)assert.equal(minimum,compareBackup(args).minimum);
 reviews++;
}
assert.equal(reviews,1263600);
for(const x of [-1,101,22.5,NaN,'50'])assert.throws(()=>withReview({},x),RangeError);
console.log(reviews.toLocaleString('en-US')+' follow-up workload and capacity cases matched hourly checks.');
