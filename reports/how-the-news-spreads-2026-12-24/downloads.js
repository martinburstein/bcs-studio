(()=>{
 const d=byId('jump-window');
 byId('jump-open').onclick=()=>d.showModal();
 byId('jump-close').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target.closest('a'))d.close()});
 const searchField=byId('find-reading'),count=byId('find-count');
 const parts=[...document.querySelectorAll('.index a')].map(a=>{
  const article=byId(a.hash.slice(1)),body=[...article.querySelectorAll('h2,h3,h4,p,li,tr')].map(p=>p.innerText.replace(/\s+/g,' ').trim());
  const title=document.createElement('em');title.append(a.lastChild);a.append(title);
  const snippet=document.createElement('span');title.append(snippet);
  return {a,article,body,snippet,searchable:body.map(fold)}
 });
 function find(){
   const terms=fold(searchField.value).trim().split(/\s+/).filter(Boolean);
   let n=0;
   for(const {a,snippet,searchable,body} of parts){
    a.hidden=!terms.every(t=>searchable.some(s=>s.includes(t)));if(!a.hidden)n++;
    snippet.textContent='';
    if(a.hidden||!terms.length)continue;
    const hits=searchable.map(s=>terms.filter(t=>s.includes(t)).length);
    const pick=hits.indexOf(Math.max(...hits));
    const start=Math.max(0,Math.min(...terms.map(t=>searchable[pick].indexOf(t)).filter(k=>k>=0))-42);
    const end=start+172;snippet.textContent=(start?'…':'')+body[pick].slice(start,end)+(body[pick].length>end?'…':'');
   }
   count.textContent=!terms.length?'':n===0?'No readings found. Try one word or check All sources in Explore.':n+' of '+parts.length+' readings';
 }
 searchField.addEventListener('input',find);
 find()
})();
