(()=>{
 const rs=ROUTE_DATA, all=rs.flatMap((g,i)=>g.routes.map(o=>({...o,i})));
 const by=new Map(all.map(o=>[o.id,o]));
 const F=byId('route-family'),T=byId('route-type'),D=byId('route-answer'),filter=byId('filter-channel');
 const presets=[
  ['News wire & social post','journalism','post'],
  ['Release & summary','release','summary'],
  ['Email & text','email','text'],
  ['Supervision & price','supervisor','quote'],
  ['Clip & conversation','short','local'],
  ['Tracker & trustee','movement','trustee'],
  ['Early report & correction','rumour','correction']
 ];
 let id='post',pin=null;
 const code=s=>String(s).padStart(2,'0');
 const elt=(tag,text,cl)=>{const el=document.createElement(tag);el.textContent=text;if(cl)el.className=cl;return el};
 const b=(text,fn)=>{const el=elt('button',text);el.type='button';el.onclick=fn;return el};
 const tag=(btn,on)=>btn.setAttribute('aria-pressed',String(on));
 const matches=()=>{const terms=fold(filter.value).trim().split(/\s+/);return all.filter(o=>{
  const text=fold([rs[o.i].group,o.name,o.who,o.change,o.effect,o.check].join(' '));
  return terms.every(t=>text.includes(t));
 })};
 const line=(label,txt)=>{const block=elt('div','', 'rrow');block.append(elt('h4',label),elt('p',txt));return block};
 const card=(o,short=false)=>{
  const node=elt('div','','route-card');
  node.append(elt('small',rs[o.i].group),elt('h3',o.name),elt('p',o.who,'recipient'));
  node.append(line('What changes',o.change),line('What could follow',o.effect),line('How to check',o.check));
  const links=elt('div','','route-refs');links.append(elt('span','Read more'));
  for(const datum of o.links){const repeat=o.links.filter(x=>x.by===datum.by).length>1;const l=elt('a',repeat?datum.label:datum.by);l.href='#source-'+datum.k;l.title=datum.by+' · '+datum.label;l.onclick=()=>{lookup.value='';search();returnFromRoute=l;updater(datum.k)};links.append(l)}
  node.append(links);
  return node;
 };
 let returnFromRoute;
 function updater(k){
  document.querySelector('.back-route')?.remove();const row=byId('source-'+k);
  const link=b('↑ Return to the route',()=>{if(returnFromRoute?.isConnected){returnFromRoute.focus({preventScroll:true});returnFromRoute.scrollIntoView({block:'center'})}else byId('atlas').scrollIntoView();link.remove()});link.className='pin back-route';row.append(link);
 }
 const stacked=()=>matchMedia('(max-width:900px)').matches;
 function visit(el){el.focus({preventScroll:true});el.scrollIntoView({block:'start'})}
 function choose(dest,focus){id=dest;render();if(!focus)return;
  if(stacked()){visit(pin&&id!==pin?byId('compare-title'):D)}
  else document.getElementById('try-'+id)?.focus({preventScroll:true})
 }
 const empty=()=>{T.replaceChildren();D.replaceChildren(elt('h3','No matching route'),b('Show all routes',()=>{filter.value='';choose('post',true)}));byId('pin-route').hidden=true;byId('compare-routes').hidden=true;byId('ask-route').textContent='Which original source is this account based on, and what remains unconfirmed?'};
 const family=rs.map((r,i)=>{
  const el=b('',()=>{const o=matches().find(o=>o.i===i);if(o){choose(o.id,false);if(stacked())visit(byId('available-routes'))}});
  el.append(elt('span',code(i+1)),elt('span',r.group),elt('b',''));F.append(el);return el;
 });
 const keep=byId('pin-route');
 const examples=presets.map(([title,p,a])=>{const el=b(title,()=>{pin=p;id=a;filter.value='';render();byId('compare-title').focus({preventScroll:true});byId('compare-routes').scrollIntoView({block:'start'})});byId('starter').append(el);return el});
 byId('route-total').textContent=all.length+' routes';
 function render(){
  const list=matches();
  byId('found-channel').textContent=list.length+' of '+all.length;
  if(!list.some(o=>o.id===id))id=list[0]?.id||'';
  const o=by.get(id);
  family.forEach((el,i)=>{let n=list.filter(o=>o.i===i).length;el.lastChild.textContent=n;el.disabled=!n;tag(el,i===o?.i)});
  examples.forEach((el,j)=>tag(el,presets[j][1]===pin&&presets[j][2]===id));
  if(!o)return empty();
  keep.hidden=false;
  T.replaceChildren(...list.filter(v=>v.i===o.i).map(v=>{
   const el=b(v.name,()=>choose(v.id,true));tag(el,v.id===id);el.id='try-'+v.id;return el;
  }));
  T.append(elt('p',rs[o.i].theme,'hint'));
  D.replaceChildren(card(o));
  const pair=pin&&id!==pin;
  keep.textContent=pin===id?'Release this route':pair?'Keep this one instead':'Keep for comparison';
  byId('compare-routes').hidden=!pair;
  const stored=by.get(pin);
  const comparison=byId('compare-body');comparison.replaceChildren();
  if(pair)comparison.append(card(stored,true),card(o,true));
  byId('ask-route').textContent=pair?'Compare '+stored.name+' with '+o.name+' as routes for a hypothetical report about AI and encryption. What could each source establish independently? How would a correction reach the first audience?':pin?'Keep '+o.name+' in view. Choose a different route to compare who it reaches and what could go missing.':'For a hypothetical AI and encryption warning reaching people through this route ('+o.name+'), what can be verified from the message alone? Which people might miss a subsequent correction?';
 }
 keep.onclick=()=>{pin=pin===id?null:id;render();if(pin&&stacked())visit(byId('settings'))};
 byId('remove-pin').onclick=()=>{pin=null;render();if(stacked())visit(byId('settings'));else keep.focus()};
 document.querySelectorAll('[data-go],#open-route').forEach(link=>link.addEventListener('click',()=>{
    pin=null;filter.value='';choose(link.dataset.go,false);
    document.querySelector('.back-route')?.remove();
    const back=b('← Back to this reference',()=>{link.focus({preventScroll:true});link.scrollIntoView({block:'center'});back.remove()});
    back.className='pin back-route';D.append(back);
 }));
 filter.oninput=render;render();
})();
