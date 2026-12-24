// Dates are first unavailable and first available days. Day 31 is May 1.
function transitionDays(stopI, startI, stopC, startC) {
 const duration=(a,b)=>Math.max(b-a,0);
 const instruction=duration(stopI,startI),confirmation=duration(stopC,startC);
 const both=duration(Math.max(stopI,stopC),Math.min(startI,startC));
 const pending=confirmation-both, missing=instruction+pending;
 return {instruction, confirmation, both, pending, missing, complete:30-missing};
}
if(typeof module!=='undefined'&&module.exports)module.exports=transitionDays;
