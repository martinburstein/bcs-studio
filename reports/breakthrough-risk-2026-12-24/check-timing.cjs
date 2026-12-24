const assert=require('node:assert/strict'),timing=require('./timing.js');
let n=0;
for(const event of [...Array(181).keys()])for(const life of [1,2,6,12,24,35,36,37,49,60,120,180,300])
for(const delay of [0,1,6,12,24,59,60])for(const duration of [1,2,5,12,24,35,36,60,119,120]){
 const args={event,life,delay,duration};
 const calc=timing(args),now=timing({...args,delay:0});
 let groups=0,bridge=0;
 for(let month=0;month<delay+duration;month++){
   if(month>=event)bridge++;
   else if(month+life>event)groups++;
 }
 assert.equal(calc.groups,groups);
 assert.equal(calc.bridge,bridge);
 assert.equal(calc.total,groups);
 assert.equal(calc.prior,0);
 assert(calc.start>=0&&calc.start<=calc.end&&calc.end<=event&&calc.end<=calc.ready);
 assert(calc.groups>=now.groups&&calc.bridge>=now.bridge);
 n++;
}
let histories=0;
for(let event=0;event<=180;event++)for(let life=1;life<=300;life++){
 let prior=0,groups=0;
 for(let c=0;c<36;c++)if(c<event&&event<c+life)groups++;
 for(let age=0;age<=300;age++){
  if(age>0&&life-age>event)prior++;
  const ans=timing({event,life,archiveMonths:age,delay:12,duration:24});
  assert.equal(ans.prior,prior);
  assert.equal(ans.total,groups+prior);
  histories++;
 }
}
console.log(histories+' archive cases matched past and new monthly counts with a 12-month delay and a 24-month deployment.');
for(const key of ['event','life','delay','duration','archiveMonths'])for(const x of [-1,1.5,NaN,Infinity,1201,'4'])assert.throws(()=>timing({duration:24,delay:2,event:5,life:36,[key]:x}),RangeError);
console.log(n+' timing cases matched independent monthly counts.');
