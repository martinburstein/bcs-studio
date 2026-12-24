(()=>{
 const slider=document.getElementById('over-slider');
 const tiles=document.getElementById('over-tiles');
 const note=document.getElementById('over-text');
 function draw(){
  const both=Number(slider.value),cost=11-both,early=16-both,none=24-both-cost-early;
  document.getElementById('over-count').value=String(both);
  const groups=[['B','Both',both],['P','Prices only',cost],['T','Testing only',early],['–','Neither cited',none]];
  const cells=[],items=document.createElement('div');
  items.className='over-legend';
  for(const [letter,name,n] of groups){
   const cell=document.createElement('b');
   cell.dataset.code=letter;
   cell.textContent=letter;
   cell.setAttribute('aria-hidden','true');
   const entry=document.createElement('span');
   entry.append(cell,' '+name+' · '+n);
   items.append(entry);
   for(let i=0;i<n;i++)cells.push(cell.cloneNode(true));
  }
  tiles.replaceChildren(...cells);
  const line=document.createElement('strong');
  line.textContent=(24-none)+' of 24 cited at least one concern in this example.';
  note.replaceChildren(items,line);
 }
 slider.addEventListener('input',draw);
 draw();
})();
