(()=>{
 const inputs=['#cash-start','#cash-time','#cash-line'].map(id=>$(id));
 const more=$('#cash-more');
 const money=n=>'$'+n+'m';
 const hour=n=>String(n/60).padStart(2,'0')+':00';
 function drawCash(){
  const [start,arrival,limit]=inputs.map(el=>Number(el.value));
  const extraAt=more.value===''?null:Number(more.value);
  const {positions,peak,gap,first,close}=planLiquidity(start,arrival,limit,extraAt);
  const sum=$('#cash-summary'),title=document.createElement('strong'),text=document.createElement('div');
  title.textContent=gap?'First gap at '+hour(first)+' · '+money(gap)+' more needed at peak':'Enough funding for every deadline';
  title.className=gap?'insufficient':'';
  const capacity=extraAt>0?'Credit rises from '+money(limit)+' to '+money(limit+20)+' at '+hour(extraAt):'Usable credit '+money(positions[0].credit);
  text.textContent='Peak need before credit '+money(peak)+' · '+capacity+' · Closing cash after repayment '+money(close);
  sum.replaceChildren(title,text);
  const rows=$('#cash-rows');
  rows.replaceChildren();
  for(const {time,due,margin} of positions) {
   const r=document.createElement('div'),when=document.createElement('span'),amount=document.createElement('b'),track=document.createElement('div'),bar=document.createElement('div');
   r.className='cash-row';when.textContent=hour(time)+' · '+money(due)+' due';
   amount.textContent=(margin<0?'−':margin>0?'+':'')+money(Math.abs(margin));
   track.className='cash-track';track.setAttribute('aria-hidden','true');
   bar.style.width=100*Math.abs(margin)/440+'%';
   bar.style[margin<0?'right':'left']='50%';
   if(margin<0)r.classList.add('short');
   track.append(bar);r.append(when,track,amount);rows.append(r);
  }
 }
 for(const x of [...inputs,more])x.onchange=drawCash;
 $('#cash-reset').onclick=()=>{more.value='';inputs.forEach((x,i)=>x.value=['30','870','0'][i]);drawCash()};
 drawCash();
})();
