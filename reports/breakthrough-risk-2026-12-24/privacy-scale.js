// Build the two-year comparison from the same rows shown to the reader.
(()=>{
 const panel=$('#privacy-scale');
 const first=Array.from(document.querySelectorAll('#reporting table tr')).find(tr=>tr.cells[0].textContent==='Reported total affected');
 const totals=first.closest('table');
 function values(label){
  const row=Array.from(totals.rows).find(r=>r.cells[0].textContent===label);
  const pair=Array.from(row.cells).slice(1).map(c=>Number(c.textContent.replaceAll(',','')));
  if(pair.length!==2||pair.some(n=>!Number.isSafeInteger(n)||n<=0))throw Error('Missing annual comparison');
  return pair;
 }
 const all=values('Reported total affected'),largest=values('Largest reported incident, approximate');
 const years=Array.from(totals.rows[0].cells).slice(1).map(x=>parseInt(x.textContent,10));
 const scale=250e6;
 if(years.join()!=='2023,2024'||all.some((n,i)=>n>scale||largest[i]>=n))throw Error('Check privacy scale');
 panel.innerHTML='<div class="pv-title">Reported number affected</div><div class="pv-choice" role="group" aria-label="Largest incident in each year"><button>Include largest</button><button>Exclude largest</button></div><div class="pv-out" role="status" aria-atomic="true"></div><div class="pv-legend">Each bar runs from 0 to 250 million. The estimate can include people counted in more than one incident.</div>';
 const controls=Array.from(panel.querySelectorAll('button'));
 function show(remove){
  const sizes=all.map((n,i)=>remove?n-largest[i]:n);
  controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(!!i===remove)));
  const lines=years.map((y,i)=>{
   const row=document.createElement('div');
   row.className='pv-year';
   row.innerHTML='<div><b></b><span></span></div><div class="pv-track" aria-hidden="true"><div></div><div></div></div>';
   row.querySelector('b').textContent=y;
   row.querySelector('span').textContent=(sizes[i]/1e6).toFixed(1)+' million';
   const [base,extra]=row.querySelector('.pv-track').children;
   base.style.width=100*(all[i]-largest[i])/scale+'%';
   extra.style.width=(remove?0:100*largest[i]/scale)+'%';
   return row;
  });
  const result=document.createElement('div'),pct=(sizes[1]/sizes[0]-1)*100;
  result.className='pv-result';
  result.textContent=Math.abs(pct).toFixed(1)+'% '+(pct>0?'increase':'decrease')+(remove?' after excluding each year’s largest incident.':' across all large incidents. Orange marks the largest incident in each year.');
  panel.querySelector('.pv-out').replaceChildren(...lines,result);
 }
 controls.forEach((b,i)=>b.onclick=()=>show(!!i));
 show(false);
})();
