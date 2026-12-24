const catalogue=/*SOURCES*/[];
const citedIn=new Map();
document.querySelectorAll('article a[href^="https:"]').forEach((citation,i)=>{
 const key=citation.getAttribute('href');
 const chapter=citation.closest('details');
 citation.id='cite-'+(i+1);
 if(!citedIn.has(key))citedIn.set(key,new Map());
 const places=citedIn.get(key);
 if(!places.has(chapter))places.set(chapter,[]);
 places.get(chapter).push(citation);
});
const printLists=/*PRINTREFS*/{};
const guidePick=$('#print-source');
for(const pdf of document.querySelectorAll('#print-guides [download]')){
 const file=pdf.download;
 const title=pdf.firstChild.textContent.trim();
 guidePick.add(new Option(title,file));
}
const filters={search:'',kind:'',family:'',guide:''};
const evidenceTypes=Array.from(new Set(catalogue.map(x=>x.category))).sort();
const freq=new Map();
const groups=x=>[x.family,...(x.also||[])];
for(const x of catalogue)for(const family of groups(x))freq.set(family,1+(freq.get(family)||0));
const normalize=text=>text.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const sourceText=new Map(catalogue.map(x=>{
 const citations=[...citedIn.get(x.url).values()].flat().map(a=>a.textContent);
 return [x.url,normalize([...Object.values(x),...citations].join(' '))];
}));
function sourceResults(){
 document.querySelector('.case-return.to-sources')?.remove();
 const terms=normalize(filters.search.trim()).split(/\s+/).filter(Boolean);
 const printed=new Map();
 if(filters.guide)printLists[filters.guide].forEach(({label,url},i)=>{
  if(!printed.has(url))printed.set(url,{order:i,labels:[]});
  printed.get(url).labels.push(label);
 });
 const entries=catalogue.filter(x=>{
   if(filters.guide&&!printed.has(x.url))return false;
   if((filters.kind&&filters.kind!==x.category)||(filters.family&&!groups(x).includes(filters.family)))return false;
   const field=sourceText.get(x.url)+(filters.guide?' '+normalize(printed.get(x.url).labels.join(' ')):'');
   return terms.every(t=>field.includes(t));
 });
 if(filters.guide)entries.sort((a,b)=>printed.get(a.url).order-printed.get(b.url).order);
 const head=$('#matches');
 head.textContent=entries.length+' of '+catalogue.length+' links'+(filters.family?' · '+filters.family:'');
 if(filters.guide)head.textContent=entries.length+' of '+printed.size+' sources in '+guidePick.selectedOptions[0].textContent+' · listed in print order';
 const container=$('#entries');container.replaceChildren();
 container.scrollTop=0;
 for(const x of entries){
  const item=document.createElement('div');item.className='entry';
  const title=document.createElement('a');title.href=x.url;title.target='_blank';title.rel='noopener noreferrer';title.textContent=x.publisher+'\u00A0↗';
  const details=document.createElement('div');
  const context=document.createElement('small');context.textContent=x.kind+' · '+x.family;
  const info=document.createElement('p');info.textContent=x.scope;
  const jump=document.createElement('div');
  jump.className='references';
  for(const [chapter,places] of citedIn.get(x.url)){
   const number=chapter.querySelector('summary span').textContent;
   const section=chapter.querySelector('summary').lastChild.textContent;
   places.forEach((place,i)=>{
    const a=document.createElement('a');
    const text=place.textContent.trim();
    const count=places.length>1?' · '+(i+1)+' of '+places.length:'';
    a.textContent='§ '+number+(places.length>1?' · '+text:'');
    a.title='Read '+section+' · '+text+count;
    a.setAttribute('aria-label','Section '+number+' · '+section+' · '+text+count);
    a.href='#'+place.id;a.id='source-'+place.id;jump.append(a);
   });
  }
  if(filters.guide){
   const note=document.createElement('span');
   note.className='printed-citation';note.textContent=printed.get(x.url).labels.join('  /  ');
   details.append(note);
  }
  details.append(context,info,jump);
  const related=document.createElement('div');
  if(!filters.family)for(const topic of groups(x)){
   if(freq.get(topic)<2)continue;
   const btn=document.createElement('button');
   btn.textContent=(x.also?topic:'Related')+' ('+freq.get(topic)+')';
   btn.title='Show all links for '+topic;
   btn.setAttribute('aria-label',btn.title);
   btn.onclick=()=>{resetCatalog(topic);$('#catalogue').scrollIntoView();$('#clear').focus({preventScroll:true})};
   related.append(btn);
  }
  item.append(title,details,related);container.append(item);
 }
 if(!entries.length)container.textContent='No matching sources. Clear filters or try another word.';
}
function resetCatalog(family=''){filters.search='';filters.kind='';filters.family=family;filters.guide='';guidePick.value='';$('#find').value='';$('#kind').value='';sourceResults()}
evidenceTypes.forEach(k=>$('#kind').add(new Option(k==='Filing'?'Regulatory filings':k,k)));
guidePick.onchange=()=>{filters.guide=guidePick.value;filters.family='';sourceResults()};
$('#kind').onchange=e=>{filters.kind=e.target.value;sourceResults()};
$('#find').oninput=e=>{filters.search=e.target.value;sourceResults()};
$('#clear').onclick=()=>{resetCatalog();$('#find').focus()};
sourceResults();
