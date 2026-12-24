'use strict';
function crowd(a,b,common){
 const low=Math.max(0,a+b-100),high=Math.min(a,b);
 const both=Math.min(high,Math.max(low,common));
 return {low,high,both,first:a-both,second:b-both,neither:100-a-b+both,min:a-high,max:a-low,total:a+b-both};
}
if(typeof module!=='undefined')module.exports=crowd;
