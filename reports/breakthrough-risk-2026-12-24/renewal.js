// Fictional dollar amounts in thousands. The baseline in each future uses only affordable plans.
(()=>{
 const box=$('#renewal');
 const names=['Keep the regular slot','Reserve capacity','Finish early'];
 const presets=[['Original terms',210,0,false],['Refund first',180,30,false],['Refund later',180,30,true]];
 const amount=n=>'$'+(n*1000).toLocaleString('en-US');
 box.innerHTML='<div class="rn-top">Which plans can you fund?</div>'+
  '<div class="rn-picks">'+presets.map(([name])=>'<button type="button">'+name+'</button>').join('')+'</div>'+
  '<div class="rn-pair">'+[['budget','Cash available',90,210],['refund','Refund on supplier failure',0,30]].map(([id,label,min,max])=>
   '<div><label for="rn-'+id+'">'+label+' <output for="rn-'+id+'"></output></label><input type="range" id="rn-'+id+'" min="'+min+'" max="'+max+'" step="5" value="'+max+'"></div>').join('')+'</div>'+
  '<label class="rn-late"><input type="checkbox" id="rn-late">Refund arrives after the emergency payment</label>'+
  '<div class="rn-caption">Each bar shows peak cash needed. The vertical line marks your available cash.</div>'+
  names.map(name=>'<div class="rn-choice"><div><span>'+name+'</span><b></b></div><div class="rn-track" aria-hidden="true"><i></i></div><div class="rn-note"></div></div>').join('')+
  '<div class="rn-result" role="status" aria-atomic="true"></div>';
 const cash=$('#rn-budget'),refund=$('#rn-refund'),late=$('#rn-late');
 const controls=box.querySelectorAll('button'),rows=box.querySelectorAll('.rn-choice');
 function draw(){
  const b=Number(cash.value),r=Number(refund.value),after=late.checked;
  for(const slider of [cash,refund]){
   const value=amount(+slider.value);
   slider.previousElementSibling.querySelector('output').textContent=value;
   slider.setAttribute('aria-valuetext',value);
  }
  late.disabled=!r;
  if(!r)late.checked=false;
  controls.forEach((button,i)=>{
   const [,budget,fee,delay]=presets[i];
   button.setAttribute('aria-pressed',String(b===budget&&r===fee&&late.checked===delay));
  });
  const costs=[[0,180,180],[30,60,210-r],[100,100,100]];
  const peaks=[180,210-(after?0:r),100];
  const possible=costs.filter((_,i)=>peaks[i]<=b);
  const best=possible.length?[0,1,2].map(j=>Math.min(...possible.map(row=>row[j]))):[];
  const losses=costs.map((row,i)=>peaks[i]>b?null:Math.max(...row.map((c,j)=>c-best[j])));
  const low=Math.min(...losses.filter(v=>v!==null));
  const winners=names.filter((_,i)=>losses[i]===low);
  box.style.setProperty('--rn-cap',100*b/210+'%');
  rows.forEach((row,i)=>{
   const over=peaks[i]>b;
   row.classList.toggle('rn-short',over);
   row.querySelector('b').textContent=amount(peaks[i]);
   row.querySelector('i').style.width=100*peaks[i]/210+'%';
   row.querySelector('.rn-note').textContent=over?'Short by '+amount(peaks[i]-b):possible.length===1?'Only affordable plan':'Largest avoidable cost '+amount(losses[i]);
  });
  let result;
  if(!possible.length)result='No plan covers every outcome. Even the least costly way to guarantee funding needs another '+amount(100-b)+'.';
  else if(possible.length===1)result='Only early completion fits every outcome. That leaves no alternative to compare.';
  else if(winners.length>1)result=winners.join(' or ').replace(' or Finish',' or finish')+' · tied at '+amount(low)+' in avoidable cost.';
  else result=winners[0]+'. The largest avoidable cost is '+amount(low)+' among affordable plans.';
  if(r&&after)result+=' Reserving still requires '+amount(210)+' before the refund brings the final cost to '+amount(210-r)+' if the supplier fails.';
  box.querySelector('.rn-result').textContent=result;
 }
 function set(i){
  const [,b,r,d]=presets[i];cash.value=b;refund.value=r;late.checked=d;draw();
 }
 controls.forEach((button,i)=>button.onclick=()=>set(i));
 cash.oninput=refund.oninput=late.onchange=draw;
 set(0);
})();
