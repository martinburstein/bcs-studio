// Build the index in memory from the static chapter text. No query is sent or stored.
(()=>{
 const input=$('#research-query'), matches=$('#research-count'), results=$('#research-results');
 const clear=$('#research-clear'), only=$('#findings-only'), passages=[];
 let decisions=0,entries=0;
 const fold=x=>x.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/[‑–—−]/g,'-').toLowerCase();
 for (const button of document.querySelectorAll('.chapter-menu button')) {
  const nav=document.getElementById(button.getAttribute('aria-controls'));
  const setOpen=open=>{button.setAttribute('aria-expanded',String(open));nav.hidden=!open};
  button.onclick=()=>setOpen(nav.hidden);
  nav.addEventListener('keydown',e=>{if(e.key==='Escape'){setOpen(false);button.focus()}});
 }
 for(const chapter of document.querySelectorAll('#library>details')){
  let part;
  const number=chapter.querySelector('summary span').textContent;
  for(const item of chapter.querySelectorAll('article>h1,article>h2,article>h3,article>p,article>ul>li,article>ol>li,article>.table tr')){
   if(item.matches('h1,h2,h3')){
    part={id:item.id||chapter.id,heading:item.textContent,number,body:[]};
    passages.push(part);
   }else if(chapter.id==='sources'&&item.matches('tr')){
    // Never combine words from two findings in the same topic to manufacture a match.
    if(!item.closest('tbody'))continue;
    const decision=item.closest('table').querySelector('th').textContent.trim()==='Judgment';
    item.id='register-row-'+(++entries);item.tabIndex=-1;
    const [heading,evidence,question]=Array.from(item.cells,c=>c.textContent.trim());
    const label=decision?'Finding '+(++decisions):'Starting source';
    passages.push({id:item.id,heading,number:label,body:[evidence,question],entry:true,topic:part.heading});
    item.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&input.value){e.preventDefault();input.focus();input.scrollIntoView({block:'center'})}
    });
   }else if(part){
    const content=item.matches('tr')?[...item.cells].map(t=>t.textContent).join(' · '):item.textContent;
    if(!content.startsWith('Return to briefing'))part.body.push(content.replace(/\s+/g,' ').trim());
   }
  }
 }
 $('#register-size').textContent='('+decisions+' findings, '+(entries-decisions)+' starting sources)';
 function run(){
  document.querySelector('.case-return.to-results')?.remove();
  results.replaceChildren();
  const terms=fold(input.value.trim()).split(/\s+/).filter(Boolean);
  clear.disabled=!terms.length;matches.hidden=results.hidden=!terms.length;
  if(!terms.length){matches.textContent='';return}
  const found=[];
  for(const {id,heading,number,body,entry,topic} of passages){
   if(only.checked&&!entry)continue;
   const title=fold(heading);
   const combined=title+' '+fold(body.join(' '));
   if(!terms.every(term=>combined.includes(term)))continue;
   const score=t=>terms.filter(term=>fold(t).includes(term)).length;
   const excerpt=body.reduce((best,t)=>score(t)>score(best)?t:best,'');
   const start=Math.max(0,Math.min(...terms.map(term=>fold(excerpt).indexOf(term)).filter(i=>i!==-1),excerpt.length)-55);
   const snip=excerpt?(start?'…':'')+excerpt.slice(start,start+165)+(start+165<excerpt.length?'…':''):'';
   found.push({id,heading,number,snip,topic,rank:2*score(title)+score(excerpt)});
  }
  found.sort((a,b)=>b.rank-a.rank);
  const noun=only.checked?(found.length===1?'entry':'entries'):(found.length===1?'result':'results');
  matches.textContent=found.length?found.length+' matching '+noun:only.checked?'No single register entry contains all those words. Try the full review.':'No matching results. Try fewer words.';
  for(const {id,heading,number,snip,topic} of found){
   const row=document.createElement('div'),link=document.createElement('a');
   if(topic){
    const origin=document.createElement('small');origin.textContent=number+' · '+topic;row.append(origin);
   }
   link.textContent=topic?heading:number+' · '+heading;link.href='#'+id;link.id='result-'+id;row.append(link);
   if(snip){const p=document.createElement('p');p.textContent=snip;row.append(p)}
   results.append(row);
  }
  results.hidden=!found.length;
  results.scrollTop=0;
 }
 input.oninput=run;only.onchange=run;
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();results.querySelector('a')?.click()}};
 clear.onclick=()=>{input.value='';run();input.focus()};
 run();
})();
