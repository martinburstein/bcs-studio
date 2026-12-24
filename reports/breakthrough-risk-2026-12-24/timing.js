// Integer month boundaries. A group created at c is sensitive on [c,c+life).
function timing({event,life,delay,duration,archiveMonths=0}){
 for(const n of [event,life,delay,duration,archiveMonths])if(!Number.isSafeInteger(n)||n<0||n>1200)throw RangeError('whole months from 0 to 1200');
 const ready=duration+delay;
 const end=Math.min(event,ready);
 const start=Math.min(end,Math.max(0,event-life+1));
 // Existing groups date from month -archiveMonths through -1. At equality
 // a group's sensitivity period has ended, so it is not counted.
 const prior=Math.min(archiveMonths,Math.max(0,life-event-1));
 return {ready,start,end,prior,total:prior+end-start,groups:end-start,bridge:Math.max(0,ready-event)};
}
if(typeof module!=='undefined')module.exports=timing;
