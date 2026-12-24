const fs=require('node:fs'), path=require('node:path');
process.chdir(__dirname);
const resolve=n=>require.resolve(n);
const md=require(resolve('markdown-it'))({html:false,typographer:false});
const read=f=>fs.readFileSync(f,'utf8');
const docs = [
 ['brief','Briefing.md','The brief'],
 ['watch','evidence/watchlist.md','AI developments and upcoming milestones'],
 ['forecast','evidence/forecast-check.md','Comparing expert forecasts'],
 ['timing','evidence/timing-and-coverage.md','Forecasts and coverage'],
 ['readiness','evidence/readiness.md','Audited and reported readiness'],
 ['access','evidence/access.md','Who loses access during a transition?'],
 ['lifetimes','evidence/lifetimes.md','Records and signed archives'],
 ['harm','evidence/harm.md','Harm after disclosure'],
 ['cases','evidence/incidents.md','Six historical cases'],
 ['recovery','evidence/recovery.md','Recovery, backlogs and missing payments'],
 ['approval','evidence/approval.md','Who authorized the payment?'],
 ['confirmation','evidence/confirmation.md','When records are in doubt'],
 ['claims','evidence/claims.md','Five kinds of holder'],
 ['recoveries','evidence/recoveries.md','What does a 100% recovery restore?'],
 ['market','evidence/market-access.md','Trading, transfers and the wait for cash'],
 ['spillover','evidence/contagion.md','How financial stress spreads'],
 ['reserves','evidence/reserves.md','Stablecoin reserves and the timing of payments'],
 ['reporting','evidence/reporting.md','When an incident becomes public'],
 ['decisions','evidence/decisions.md','Response decisions'],
 ['warnings','evidence/warnings.md','Public warnings and corrections'],
 ['sources','evidence/first-pass.md','Evidence register'],
 ['scope','evidence/scope.md','Scope and limits']
];
// Markdown sets explicit alignment on quantitative columns. Preserve their grid.
// Reflow the unaligned, narrative comparisons into labelled rows at phone widths.
function comparison(table) {
 const labels=[...table.matchAll(/<th(?: [^>]*)?>(.*?)<\/th>/g)].map(m=>m[1].replace(/<[^>]*>/g,'').replaceAll('"','&quot;'));
 if(!labels.length)throw Error('Table needs headers');
 const prose=!table.includes('text-align:');
 const label=labels.slice(0,2).join(' · ');
 const grid=table.replace('<table>','<table role="table">')
  .replace(/<(thead|tbody)>/g,'<$1 role="rowgroup">')
  .replaceAll('<tr>','<tr role="row">')
  .replace(/<th(?=[ >])/g,'<th role="columnheader" scope="col"');
 const body=prose?grid.replace(/<tr role="row">[\s\S]*?<\/tr>/g,row=>{
  let n=0;
  const result=row.replace(/<td>/g,()=>'<td role="cell" data-label="'+labels[n++]+'">');
  if(n&&n!==labels.length)throw Error('Expected '+labels.length+' cells in '+label);
  return result;
 }):grid;
 return '<div class="table '+(prose?'narrative':'quantitative')+'" role="region" aria-label="'+label+'"'+(prose?'':' tabindex="0"')+'>'+body+'</div>';
}
const passages=new Map();
let findingId=0, noteLinkId=0;
const sections=docs.map(([id,file,label],i)=>{
 let src=read(file);
 let html=md.render(src).replace(/href="([^"]+)"/g,(s,url)=>{
  if(url.startsWith('https://'))return s+' target="_blank" rel="noopener noreferrer"';
  const [relative,hash]=decodeURIComponent(url).split('#');
  const target=docs.find(d=>d[1]===path.normalize(path.join(path.dirname(file),relative)));
  if(!target)throw Error(url);
  if(hash){
   const ref=id==='sources'?'finding-'+(++findingId):'note-ref-'+(++noteLinkId);
   return 'data-passage="'+target[0]+'#'+hash+'" class="passage-link" id="'+ref+'"';
  }
  return 'href="#'+target[0]+'"';
 }).replace(/<table>[\s\S]*?<\/table>/g,comparison);
 if(id==='readiness')html=html.replace('<p><strong>Try $180,000',()=>'<div id="renewal" role="group" aria-label="Fictional renewal budget"></div><p><strong>Try $180,000');
 if(id==='timing')html=html.replace('<p><strong>Keep the earlier mix.',()=>'<div id="mix" role="group" aria-label="Coverage by transfer volume"></div><p><strong>Keep the earlier mix.');
 if(id==='lifetimes')html=html.replace('<p><strong>What changes the order.',()=>'<div id="rollout" role="group" aria-label="Two rollout orders"></div><p><strong>What changes the order.');
 if(id==='watch')html=html.replace('<p><strong>How the dates work.',()=>'<div id="handover" role="group" aria-label="Payment transition calendar"></div><p><strong>How the dates work.');
 if(id==='market')html=html.replace('<p><strong>An empty queue lasted one day.',()=>'<div id="publication" role="group" aria-label="2023 CFTC publication delays"></div><p><strong>An empty queue lasted one day.');
 if(id==='reporting')html=html.replace('The advice in the last column is our interpretation.</p>',()=> 'The advice in the last column is our interpretation.</p><div id="updates" role="group" aria-label="Read Medibank notices by date"></div>');
 if(id==='reporting')html=html.replace('<p><strong>The comparison reverses.',()=>'<div id="privacy-scale" role="group" aria-label="US health reports for incidents affecting at least 500 people"></div><p><strong>The comparison reverses.');
 if(id==='readiness')html=html.replace('<p><strong>What the counts allow.',()=>read('overlap.html.in')+'<p><strong>What the counts allow.');
 if(id==='spillover')html=html.replace('<p><strong>What the calculation measures.',()=>read('liquidity.html.in')+'<p><strong>What the calculation measures.');
 if(id==='recovery')html=html.replace('<p><strong>How to read the result.',()=>read('recovery.html.in')+'<p><strong>How to read the result.');
 if(id==='cases')html=html.replace('<h2>3. A billing outage', '<h2 id="health" tabindex="-1">3. A billing outage');
 if(id==='claims')html=html.replace('<h2>A shared dependency', '<h2 id="insurance" tabindex="-1">A shared dependency');
 let n=0;
 html=html.replace(/<h2>/g,()=>'<h2 id="part-'+id+'-'+(++n)+'" tabindex="-1">');
 let minor=0;
 html=html.replace(/<h3>/g,()=>'<h3 id="sub-'+id+'-'+(++minor)+'" tabindex="-1">');
 const heads=[...html.matchAll(/<h([23]) id="([^"]+)" tabindex="-1">(.+?)<\/h[23]>/g)];
 for(const [,,key,title] of heads){
  const slug=title.toLowerCase().replace(/[^a-z0-9 _-]/g,'').replaceAll(' ','-');
  const ref=id+'#'+slug;
  if(passages.has(ref))throw Error('Ambiguous section '+ref);
  passages.set(ref,key);
 }
 // A table can be reached independently of its surrounding scroll region.
 // Name it before runtime navigation adds return links to the headings.
 let tableTopic='';
 html=html.replace(/<h([123])(?: [^>]*)?>(.*?)<\/h\1>|<div class="table (?:narrative|quantitative)" role="region" aria-label="[^"]*"(?: tabindex="0")?><table role="table">/g,(part,level,title)=>{
   if(level){
     tableTopic=title.replace(/<[^>]+>/g,'').replaceAll('"','&quot;');
     return part;
   }
   if(!tableTopic)throw Error('No heading for table in '+id);
   const area=id==='sources'?part.replace(/aria-label="[^"]*"/,()=> 'aria-label="Evidence · '+tableTopic+'"'):part;
   return area.replace('<table role="table">',()=>'<table role="table" aria-label="'+tableTopic+'">');
 });
 if(heads.length>=4) {
   const parts=heads.map(([,level,key,title])=>'<a class="level-'+level+'" href="#'+key+'">'+title.replace(/<[^>]*>/g,'')+'</a>').join('');
   const menu='<div class="chapter-menu"><button type="button" aria-expanded="false" aria-controls="topics-'+id+'">In this chapter <span>'+heads.length+'</span></button><nav aria-label="Sections of '+label+'" id="topics-'+id+'" hidden>'+parts+'</nav></div>';
   let display=menu;
   if(id==='sources'){
    const choices=[
     [['forecast','Compare expert forecasts'],['watch','Upcoming milestones']],
     [['timing','What is in use?'],['readiness','Budgets and readiness']],
     [['cases','Six historical cases'],['spillover','Financial contagion']],
     [['claims','Customer rights'],['market','Market access']],
     [['health','Health care disruptions'],['harm','Harm after disclosure']],
     [['insurance','Shared insurance limits'],['approval','Disputed approvals']],
     [['warnings','Public warnings'],['access','Account access']]
    ];
    if(heads.length!==choices.length+1)throw Error('Check the seven diagram topics');
    choices.forEach((routes,i)=>{
     const full=heads[i][0];
     if(heads[i][2]!=='part-sources-'+(i+1))throw Error('Missing diagram destination');
     const links=routes.map(([key,label])=>'<a href="#'+key+'">'+label+' →</a>').join('');
     html=html.replace(full,()=>full+'<div class="topic-paths"><a href="#direction-'+(i+1)+'">← Back to diagram</a>'+links+'</div>');
    });
    display=menu.replace('aria-expanded="false"','aria-expanded="true"').replace(' hidden>','>').replace('In this chapter <span>'+heads.length+'</span>','Seven topics and a source list');
    html=html.replaceAll('</table></div>','</table></div><a class="topic-return" href="#sources">↑ Back to evidence topics</a>');
   }
   html=html.replace('</h1>',()=>'</h1>'+display);
 }
 return '<details id="'+id+'"><summary><span>'+String(i+1).padStart(2,'0')+'</span>'+label+'</summary><article>'+html+'<a href="#overview" class="backtop">↑ Return to the overview</a><a href="#research-search" class="backtop">Search the notes</a></article></details>';
}).join('\n').replace(/data-passage="([^"]+)"/g,(_,ref)=>{
 const key=passages.get(ref);
 if(!key)throw Error('Missing section '+ref);
 return 'href="#'+key+'"';
});
const catalogue=JSON.parse(read('evidence/sources.json'));
const links=new Set([...sections.matchAll(/href="(https:[^"]+)"/g)].map(m=>m[1].replaceAll('&amp;','&')));
const indexUrls=new Set(catalogue.map(r=>r.url));
const mismatch=[...links].filter(x=>!indexUrls.has(x)).concat([...indexUrls].filter(x=>!links.has(x)));
if(mismatch.length || catalogue.length!==indexUrls.size)throw Error('Source index mismatch '+mismatch.join(', '));
for(const row of catalogue)if(!['publisher','kind','family','scope','url'].every(k=>row[k]?.trim())||!row.url.startsWith('https:'))throw Error('Invalid source');
const categories=JSON.parse(read('evidence/categories.json'));
const topics=new Set(catalogue.map(x=>x.family));
for(const row of catalogue){
 const matches=Object.keys(categories).filter(name=>categories[name].includes(row.kind));
 if(matches.length!==1)throw Error('Expected one group for '+row.kind);
 row.category=matches[0];
 if(row.also&&(!row.also.every(x=>topics.has(x))||new Set([row.family,...row.also]).size!==1+row.also.length))throw Error('Invalid related group for '+row.url);
}
const data=JSON.stringify(catalogue).replaceAll('<','\\u003c');
// Keep the four print guides in the offline HTML even if the user saves it alone.
const paperSources=JSON.parse(read('evidence/guide-index.json'));
const guides=[
 ['Decision-sheet.pdf','Decision brief'],
 ['Household-guide.pdf','US household guide'],
 ['Custody-worksheet.pdf','Custody worksheet'],
 ['Verification-calendar.pdf','2027 verification calendar']
 ];
if(Object.keys(paperSources).length!==guides.length)throw Error('Unexpected print guide');
const downloads=guides.map(([file,title])=>{
 if(!paperSources[file]?.length||paperSources[file].some(x=>!indexUrls.has(x.url)||!x.label))throw Error('Check references in '+file);
 const pdf=fs.readFileSync(file);
 if(pdf.subarray(0,5).toString()!=='%PDF-')throw Error(file+' is not a PDF');
 return '<a download="'+file+'" href="data:application/pdf;base64,'+pdf.toString('base64')+'">'+title+'<span aria-hidden="true">↓</span></a>';
}).join('\n ');
const html=read('layout.html.in').replace('/*PAIRCASES*/',()=>read('comparison.js')).replace('<!--GUIDES-->',()=>downloads).replace('/*RESEARCHCSS*/',()=>read('comparison.css')+'\n'+read('research-search.css')+'\n'+read('privacy-scale.css')+'\n'+read('publication.css')+'\n'+read('order.css')+'\n'+read('mix.css')+'\n'+read('renewal.css')+'\n'+read('transition.css')+'\n'+read('updates.css')).replace('/*RESEARCHCODE*/',()=>read('research-search.js')+'\n'+read('privacy-scale.js')+'\n'+read('publication.js')+'\n'+read('order.js')+'\n'+read('mix.js')+'\n'+read('renewal.js')+'\n'+read('transition-days.js')+'\n'+read('transition-ui.js')+'\n'+read('updates.js')).replace('<!--index-->',()=>read('catalogue.html.in')).replace('/*INDEXCSS*/',()=>read('catalogue.css')).replace('/*INDEXCODE*/',()=>read('catalogue.js').replace('/*SOURCES*/[]',()=>data).replace('/*PRINTREFS*/{}',()=>JSON.stringify(paperSources).replaceAll('<','\\u003c'))).replace('<!--chapters-->',()=>sections).replace('/*DATA*/',()=>read('scenarios.js')).replace('<!--time-->',()=>read('timeline.html.in').replace('ORDERANCHOR',passages.get('lifetimes#which-service-should-move-first'))).replace('/*STYLETIME*/',()=>read('timing.css')+'\n'+read('recovery.css')+'\n'+read('forecast.css')+'\n'+read('liquidity.css')+'\n'+read('overlap.css')).replace('/*TIMECODE*/',()=>read('timing.js')+'\n'+read('timing-ui.js')+'\n'+read('recovery.js')+'\n'+read('recovery-ui.js')+'\n'+read('forecast.js')+'\n'+read('liquidity.js')+'\n'+read('liquidity-ui.js')+'\n'+read('overlap.js'));
fs.writeFileSync('Review.html',html,{mode:0o600});
console.log(docs.length+' sections, '+new Set(Array.from(html.matchAll(/href="(https:[^"]+)"/g),m=>m[1])).size+' source URLs');
