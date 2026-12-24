// Reconstruct only the seven delayed CFTC editions enumerated in the article.
(()=>{
 const box=$('#publication');
 const source=box.previousElementSibling.querySelector('table');
 if(!source||source.rows[0].cells[0].textContent!=='Scheduled publication')throw Error('Publication schedule unavailable');
 const start=Date.UTC(2023,1,3),unit=86400000;
 const display=d=>new Date(start+unit*d).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
 const days=Array.from({length:47},(_,i)=>display(i));
 const reports=Array.from(source.rows).slice(1).map(row=>{
  const [scheduled,actual,delay]=Array.from(row.cells,c=>c.textContent);
  const due=days.indexOf(scheduled),issued=days.indexOf(actual);
  if(due<0||issued<due||issued-due!==Number(delay))throw Error('Check CFTC dates');
  return {due,issued};
 });
 if(reports.length!==7||reports.at(-1).issued!==days.length-1)throw Error('Check edition coverage');
 box.innerHTML='<div class="co-header"><label for="co-date">Which reports had appeared?</label><strong id="co-stamp"></strong></div>'+
 '<div class="co-controls"><button type="button" aria-label="Previous day">−</button><input type="range" id="co-date" aria-describedby="co-scope" min="0" max="46" step="1" value="41"><button type="button" aria-label="Next day">+</button></div>'+
 '<div class="co-jumps" role="group" aria-label="Jump to a date"></div>'+
 '<div class="co-grid" aria-hidden="true"></div><div class="co-state" role="status" aria-atomic="true"></div>'+
 '<p id="co-scope">End of day in 2023. Each tile names a scheduled publication date. Only the seven editions in the table are counted.</p>';
 const slider=$('#co-date'),[left,right]=box.querySelectorAll('.co-controls button');
 const presets=[21,41,42,46];
 const shortcuts=presets.map(d=>{
  const b=document.createElement('button');b.type='button';b.textContent=days[d];b.onclick=()=>show(d);
  box.querySelector('.co-jumps').append(b);return b;
 });
 const cards=reports.map(({due})=>{
  const col=document.createElement('div');
  const title=document.createElement('strong');
  title.textContent=days[due];col.append(title,document.createElement('span'));
  box.querySelector('.co-grid').append(col);return col;
 });
 function show(d){
  slider.value=String(d);
  slider.setAttribute('aria-valuetext',days[d]+' 2023');
  $('#co-stamp').textContent=days[d]+' 2023';
  left.disabled=d===0;right.disabled=d===days.length-1;
  shortcuts.forEach((b,i)=>b.setAttribute('aria-pressed',String(presets[i]===d)));
  let seen=0,waiting=[];
  cards.forEach((el,i)=>{
   const {due,issued}=reports[i];
   const status=issued<=d?'Out':due<=d?'Late':'Later';
   el.dataset.outcome=status;
   el.lastChild.textContent={Out:'Issued',Late:'Late',Later:'Later'}[status];
   if(status==='Out')seen++;
   if(status==='Late')waiting.push(days[due]);
  });
  const count=seen+waiting.length;
  const open=waiting.length?(waiting.length===1?' The missing report was due on ':' Missing reports were due on ')+waiting.join(', ')+'.':(d===46?' All seven delays had ended.':' The next report was due on 17 Mar.');
  const status=seen===count?'All '+count+' reports due had appeared.':seen+' of '+count+' scheduled reports had appeared.';
  box.querySelector('.co-state').textContent=days[d]+' · '+status+open;

 }
 left.onclick=()=>show(slider.valueAsNumber-1);right.onclick=()=>show(slider.valueAsNumber+1);
 slider.oninput=()=>show(slider.valueAsNumber);
 show(slider.valueAsNumber);
})();
