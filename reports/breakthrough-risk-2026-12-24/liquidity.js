// Fictional values in millions. The base line is immediately usable. A separate $20m line may open later.
function planLiquidity(opening,arrival,limit,extraAt=null) {
  const deadlines=[[600,25],[720,50],[900,30]];
  let cumulative=0;
  const positions=deadlines.map(([time,due])=>{
    cumulative+=due;
    const incoming=arrival<=time?75:0;
    const cash=opening+incoming-cumulative;
    const credit=limit+(extraAt!==null && time>=extraAt ? 20 : 0);
    return {time,due,incoming,cumulative,cash,credit,margin:cash+credit};
  });
  const peak=Math.max(0,...positions.map(p=>-p.cash));
  const gap=Math.max(0,...positions.map(p=>-p.margin));
  return {positions,peak,gap,first:positions.find(p=>p.margin<0)?.time??null,close:opening+75+20-cumulative};
}
if(typeof module!=='undefined')module.exports={planLiquidity};
