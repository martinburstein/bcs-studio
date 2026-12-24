'use strict';
const byId=id=>document.getElementById(id);
const lookup=byId('lookup'),rows=[...document.querySelectorAll('#results>li')];
const fold=t=>t.toLocaleLowerCase('en').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function search(){
 const terms=fold(lookup.value).split(/\s+/).filter(Boolean);
 let n=0;
 for (const row of rows){
  const s=fold(row.textContent);
  row.hidden=!terms.every(t=>s.includes(t));if(!row.hidden)n++;
 }
 byId('matched').textContent=n+' of '+rows.length+' publications';
}
lookup.addEventListener('input',search);search();

document.addEventListener('click',async e=>{
 const t=e.target.closest('[data-copy]');if(!t)return;
 const node=byId(t.dataset.copy),label=t.dataset.label||t.textContent;t.dataset.label=label;
 try{await navigator.clipboard.writeText(node.innerText);t.textContent='Copied'}catch{
   const r=document.createRange();r.selectNodeContents(node);const s=window.getSelection();s.removeAllRanges();s.addRange(r);
   t.textContent='Selected for copying';
 }
 clearTimeout(t.resetTimer);t.resetTimer=setTimeout(()=>{t.textContent=label},1600);
});
