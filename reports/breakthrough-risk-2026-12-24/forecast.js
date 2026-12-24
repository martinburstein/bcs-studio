(()=>{
 const table=document.querySelector('#forecast .table');
 const data=[...table.querySelectorAll('tbody tr')].map(row=>{
  const [years,early,late]=[...row.cells].map(x=>x.textContent);
  return [+years,early,late];
 });
 if(data.length!==4||data.some(([n,a,b])=>!n||![a,b].every(s=>/^\d+–\d+%$/.test(s))))return;
 const box=document.createElement('div');
 box.id='compare';
 box.innerHTML='<div class="eyebrow">Compare two surveys</div><h3>What stays fixed?</h3><div role="group" aria-label="Comparison basis"><button id="fixed-date">Calendar year</button> <button id="fixed-span">Years ahead</button></div><div id="comparison" aria-live="polite"></div><p class="fkey">Panelists chose ranges. Each bar shows the average of their lower bounds and the average of their upper bounds. Its width reflects the choices offered in the survey. It cannot tell us how often the forecast will be right.</p>';
 const sameDate=box.querySelector('#fixed-date'),sameSpan=box.querySelector('#fixed-span');
 function bar(when,period,label){
  const [start,end]=label.slice(0,-1).split('–').map(Number);
  return '<div class="frow"><div>'+when+' <small>· '+period+'</small></div><div class="ftrack" aria-hidden="true"><div style="margin-left:'+start+'%;width:'+(end-start)+'%"></div></div><strong>'+label+'</strong></div>';
 }
 const axes='<div class="frow fax" aria-hidden="true"><div>Panel · horizon</div><div><span>0%</span><span>50%</span><span>100%</span></div><div>Range</div></div>';
 function draw(fixed){
  sameDate.setAttribute('aria-pressed',String(fixed));sameSpan.setAttribute('aria-pressed',String(!fixed));
  const answer=fixed
   ? 'For 2035, the first panel looked 15 years ahead and the second looked 10 years ahead. Both ends of the range fell.'
   : 'Compare the next 10 years. The 2020 panel looked toward 2030, the 2025 panel toward 2035. Both ends of the range rose.';
  let html='<p class="fread">'+answer+'</p>'+axes;
  for(const [n,,late] of data){
   const earlier=data.find(([k])=>k===n+(fixed?5:0));
   if(!earlier)continue;
   html+='<div class="fpair"><h4>'+(fixed?'Around '+(2025+n):n+' years ahead')+'</h4>';
   html+=bar('2020',fixed?earlier[0]+'y':'~'+(2020+n),earlier[1]);
   html+=bar('2025',fixed?n+'y':'~'+(2025+n),late)+'</div>';
  }
  box.querySelector('#comparison').innerHTML=html;
  box.querySelector('.fax>div').textContent=fixed?'Panel · years':'Panel · date';
 }
 sameSpan.onclick=()=>draw(false);sameDate.onclick=()=>draw(true);
 draw(true);
 const source=document.createElement('details');
 source.className='original-table';
 source.innerHTML='<summary>View the original comparison table</summary>';
 table.before(box,source);source.append(table);
})();
