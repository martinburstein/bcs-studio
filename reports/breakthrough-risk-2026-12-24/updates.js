// One set of source rows for the full table, the date view and the printed record.
const revealNotice=(()=>{
 const panel=$('#updates'),table=panel.nextElementSibling;
 const rows=[...table.querySelectorAll('tbody tr')];
 if(rows.length!==6||rows.some(row=>row.cells.length!==3||!row.cells[0].querySelector('a')))throw Error('Incomplete notice history');
 const notes=[table.nextElementSibling,table.nextElementSibling.nextElementSibling];
 if(!notes[0].textContent.startsWith('Why the count')||!notes[1].textContent.startsWith('What would change'))throw Error('Notice review paragraphs changed');
 table.classList.add('nt-table');
 panel.innerHTML='<div class="nt-line"><div>Medibank · 2022</div><button type="button" class="nt-all">All six notices</button></div>'+
 '<div class="nt-dates"></div><div class="nt-state"><span>Selected evidence</span><span class="nt-count"></span></div>';
 const all=panel.querySelector('.nt-all'),dates=panel.querySelector('.nt-dates'),count=panel.querySelector('.nt-count');
 const buttons=rows.map((row,i)=>{
  const b=document.createElement('button');b.type='button';
  b.textContent=row.cells[0].textContent;b.onclick=()=>choose(i);
  dates.append(b);return b;
 });
 function choose(i){
  all.setAttribute('aria-pressed',String(i===-1));
  buttons.forEach((b,j)=>{
   b.setAttribute('aria-pressed',String(i===j));
   rows[j].classList.toggle('nt-omit',i!==-1&&i!==j);
  });
  notes.forEach(note=>note.classList.toggle('nt-omit',i!==-1&&i!==rows.length-1));
  count.textContent=i===-1?'All dates':(i+1)+' of '+rows.length+' · '+buttons[i].textContent;
 }
 all.onclick=()=>choose(-1);
 choose(0);
 panel.querySelector('.nt-state').setAttribute('role','status');
 return target=>{
  // A citation from the catalogue must be visible before the page jumps to it.
  const i=rows.findIndex(row=>row.contains(target));
  if(i!==-1&&rows[i].classList.contains('nt-omit'))choose(i);
  else if(notes.some(n=>n.contains(target))||target.matches('h3')&&target.nextElementSibling?.nextElementSibling===panel)choose(-1);
 };
})();
