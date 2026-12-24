const assert=require('node:assert/strict');
const calculate=require('./transition-days');
let count=0;
for(let a=1;a<=31;a++)for(let b=1;b<=31;b++)
 for(let c=1;c<=31;c++)for(let d=1;d<=31;d++){
  let complete=0,neither=0,unconfirmed=0,cannotSend=0,cannotReply=0;
  for(let day=1;day<=30;day++){
   const sending=day<a||day>=b,replying=day<c||day>=d;
   if(!sending)cannotSend++;
   if(!replying)cannotReply++;
   if(!sending&&!replying)neither++;
   if(sending&&replying)complete++;
   if(sending&&!replying)unconfirmed++;
  }
  const x=calculate(a,b,c,d);
  if(x.both!==neither||x.pending!==unconfirmed||x.instruction!==cannotSend||
    x.confirmation!==cannotReply||x.complete!==complete||x.missing!==30-complete)throw Error([a,b,c,d].join(','));
  count++;
 }
assert.equal(count,923521);
console.log('All 923,521 April transitions matched the daily comparison, including 1 May boundaries.');
