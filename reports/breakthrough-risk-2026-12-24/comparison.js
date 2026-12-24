// Keep one fictional combination in memory. The current assessment always uses the current controls.
const pairCases=(()=>{
 const hold=$('#hold-case'),restore=$('#restore-case'),clear=$('#clear-case');
 const board=$('#held-view'),hint=$('#hold-note'),title=$('#held-heading'),body=$('#held-differences');
 const same=$('#held-same'),sameList=$('#held-same-list'),fold=$('#show-same');
 let held=null;
 const currentLabel=values=>examples.find(([,xs])=>xs.every((v,i)=>v===values[i]))?.[0]||'Custom observations';
 function expand(visible){
  sameList.hidden=!visible;
  fold.setAttribute('aria-expanded',String(visible));
 }
 function show(values){
  restore.hidden=clear.hidden=board.hidden=!held;
  hint.hidden=!!held;
  if(!held){
   hold.textContent='Keep this case for comparison';
   body.replaceChildren();sameList.replaceChildren();title.textContent='';
   $('#held-name').textContent=$('#current-name').textContent=$('#held-warning').textContent=fold.textContent='';return;
  }
  const original=interpret(held.values),now=interpret(values);
  const changed=values.flatMap((v,i)=>v===held.values[i]?[]:[i]);
  const unchanged=values.map((_,i)=>i).filter(i=>!changed.includes(i));
  const diff=changed.length;
  hold.textContent=diff?'Keep current case instead':'Case kept';
  hold.setAttribute('aria-disabled',String(!diff));
  restore.setAttribute('aria-disabled',String(!diff));
  title.textContent=diff===1?'Only the '+now[changed[0]].name.toLowerCase()+' observation differs':diff?diff+' of 6 observations differ':'All six facts match. Choose another case or change a field below.';
  $('#held-name').textContent=held.label;
  $('#current-name').textContent=currentLabel(values);
  const cell=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node};
  const row=(i,changed)=>{
   const div=document.createElement('div');
   div.className='held-row';
   div.append(cell('strong',now[i].name));
   if(changed)div.append(cell('span',original[i].fact));
   div.append(cell('span',now[i].fact));
   return div;
  };
  body.replaceChildren(...changed.map(i=>row(i,true)));
  same.hidden=!unchanged.length;
  fold.textContent='Unchanged observations ('+unchanged.length+')';
  sameList.replaceChildren(...unchanged.map(i=>row(i,false)));
  if(!unchanged.length)expand(false);
  $('#held-warning').textContent=changed.includes(4)&&[held.values[4],values[4]].includes(2)?
   'One case has confirmed disclosure. A different assumption cannot undo disclosure. Keep the evidence for each copy and period.':
   'These are alternative assumptions. The assessment and review question below use the current case only.';
 }
 hold.onclick=()=>{
  if(hold.getAttribute('aria-disabled')==='true')return;
  held={label:currentLabel(state.values),values:[...state.values],focus:state.focus};
  expand(false);show(state.values);
 };
 clear.onclick=()=>{
  held=null;hold.removeAttribute('aria-disabled');restore.removeAttribute('aria-disabled');expand(false);
  show(state.values);hold.focus();
 };
 restore.onclick=()=>{
  if(!held||restore.getAttribute('aria-disabled')==='true')return;
  state.values=[...held.values];state.focus=held.focus;render();
 };
 fold.onclick=()=>expand(sameList.hidden);
 return show;
})();
