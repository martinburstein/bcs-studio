// Equal-size cases arrive before processing each hour. There is no rework.
function assessQueue({hours,arrivals,continuity,capacity,windowHours}){
 const old=hours*Math.max(0,arrivals-continuity);
 const incoming=windowHours*arrivals;
 const processed=Math.min(old+incoming,windowHours*capacity);
 const pending=old+incoming-processed;
 const minOld=Math.max(0,old-processed);
 const maxOld=Math.min(old,pending);
 const required=Math.ceil((old+incoming)/windowHours);
 return {old,incoming,processed,pending,minOld,maxOld,required};
}
// Backup work can finish only during the pause. Spare capacity after it
// ends is the only resource available for unfinished work from the pause.
function compareBackup(args){
 const {hours,arrivals,capacity,windowHours}=args;
 const base=assessQueue({...args,continuity:0});
 const selected=assessQueue(args);
 const spare=windowHours*(capacity-arrivals);
 let minimum=null;
 if(spare>=0)minimum=hours===0?0:Math.max(0,arrivals-Math.floor(spare/hours));
 return {minimum,base,selected,handled:base.old-selected.old};
}
if(typeof module!=='undefined')module.exports={assessQueue,compareBackup};

// A second plan shares the same staff for normal processing and follow-up.
// Work is divisible. Calculate in hundredths of a regular request's effort.
function withReview(args,percent){
 if(!Number.isInteger(percent)||percent<0||percent>100)throw RangeError('review effort must be between 0% and 100%');
 const {hours,arrivals,capacity,windowHours}=args;
 const handled=hours*Math.min(arrivals,args.continuity);
 const baseline=(hours+windowHours)*arrivals*100;
 const available=capacity*windowHours*100;
 const needed=baseline-handled*(100-percent);
 const gain=hours*(100-percent);
 const threshold=gain?Math.ceil((baseline-available)/gain):Infinity;
 const minimum=baseline<=available?0:threshold<=arrivals?threshold:null;
 return {minimum,work:needed/100,available:available/100,follow:handled*percent/100,
   gap:Math.max(0,needed-available)/100,hourly:Math.ceil(needed/(windowHours*100))};
}
if(typeof module!=='undefined')module.exports.withReview=withReview;
