let run=null, previous=null;
const glossary=`<details><summary>What counts as evidence?</summary>
<p><strong>Claim.</strong> Judge the exact words at the top. Use “Open” until a scoped statement or clearly attributed record supports or contradicts them. A repeated message adds no new origin. A statement about who issued a bulletin leaves its technical merits unanswered.</p>
<p><strong>Service.</strong> Count a reported access, payment or withdrawal interruption at a specific organization, even if it subsequently recovers. A rumor alone is insufficient. A price move alone does not qualify.</p>
<p><strong>Funding.</strong> Count distinct financial groups in this episode in receivership, conservatorship or bankruptcy, with a signed emergency capital agreement, an approved emergency rescue, or a withdrawal stop explicitly linked to liquidity or counterparty risk. Count the distressed party once. Exclude a buyer, an intention to borrow, a general facility and an ordinary outage.</p>
<p><strong>Loss.</strong> Use the review population in the latest evidence. Look for an itemized unpaid amount or complete reconciliation. A promise, proposed write-down, missing receipt or available website leaves recovery open. “Unpaid” means at this cutoff, with later recovery still possible.</p></details>`;
const badge=(num,desc)=>`<div><div class="stat">${h(num)}</div><div class="small">${h(desc)}</div></div>`;
function home(){
 run=null;
 paint(`<section class="hero"><div><div class="eyebrow">Financial judgment · AI-assisted working paper</div><h1>The Blind<br><i>Replay</i></h1>
 <p class="lead">A report breaks. Markets move. What can you responsibly conclude before the next update?</p>
 <div class="actions"><button class="primary" id="quick">Play one case →</button><button id="more">Choose a set</button></div>
 <small>Five checkpoints · About 3 minutes per case · No sign-in</small></div>
 <div class="hero-side"><div class="subhead">One opening &nbsp; / &nbsp; Four possible endings</div>
 <svg viewBox="0 0 425 278" role="img" aria-label="A single shared path branches into four possibilities after the one-hour mark. This is a diagram, not a price chart.">
 <g stroke="#70918d" stroke-width="1" stroke-dasharray="2 6"><path d="M23 28V233 M120 28V233 M213 28V233 M307 28V233 M400 28V233"/></g>
 <g fill="none" stroke-width="3" stroke-linecap="round"><path stroke="#e2ff8c" d="M23 131H120"/>
 <path stroke="#e2ff8c" d="M120 131C161 131 158 81 213 81S258 39 307 39H400"/>
 <path stroke="#bcd9d2" d="M120 131C161 131 158 81 213 81S258 103 307 103H400"/>
 <path stroke="#bcd9d2" d="M120 131C161 131 158 177 213 177S258 158 307 158H400"/>
 <path stroke="#ffac85" d="M120 131C161 131 158 177 213 177S258 222 307 222H400"/></g>
 <g fill="#10363b" stroke="#e2ff8c" stroke-width="3"><circle cx="23" cy="131" r="6"/><circle cx="120" cy="131" r="7"/><circle cx="400" cy="39" r="6"/></g>
 <g fill="#10363b" stroke="#bcd9d2" stroke-width="3"><circle cx="213" cy="81" r="5"/><circle cx="213" cy="177" r="5"/><circle cx="400" cy="103" r="6"/><circle cx="400" cy="158" r="6"/><circle cx="400" cy="222" r="6" stroke="#ffac85"/></g>
 <g fill="#e7f1eb" font-family="monospace" font-size="14" text-anchor="middle"><text x="23" y="263">15m</text><text x="120" y="263">1h</text><text x="213" y="263">24h</text><text x="307" y="263">7d</text><text x="400" y="263">30d</text></g></svg>
 <p>Follow the evidence as it arrives. An early call stays on the record even if you change your mind.</p></div></section>
 <section class="lanes"><div><div class="eyebrow">01 &nbsp; / &nbsp; Claim</div><h3>Who said it?</h3><p>Test the exact assertion. Several reports can lead back to one witness.</p></div>
 <div><div class="eyebrow">02 &nbsp; / &nbsp; Reach</div><h3>Who is under stress?</h3><p>Separate service interruptions from the number of financial firms facing acute distress.</p></div>
 <div><div class="eyebrow">03 &nbsp; / &nbsp; Recovery</div><h3>Who is still owed?</h3><p>Follow a payment to its recipient. A return to normal trading leaves some questions open.</p></div></section>
 <section class="shelf"><div><div class="subhead">After the exercise · Contains answers</div><h3>Read the study</h3><p class="small">Eight histories, eight fictional paths, a check against 25 years of bank closings and an offline audit of Man in the Cave.</p></div><div class="actions">${previous?'<button id="last">Last score</button>':''}<button id="findings">Results &amp; evidence ↗</button></div></section>${glossary}
 <p class="small">This working paper has no external peer review. The exercise mixes historical evidence with invented events. No bulletin here is live news. Answers stay in this tab until you reload or close it. The reader makes no network requests. Opening a source after play uses your browser.</p>`);
 $('#quick').onclick=()=>start('quick');$('#more').onclick=choose;$('#findings').onclick=()=>report('study');if(previous)$('#last').onclick=()=>finish(previous);
}
function choose(){
 paint(`<div class="toolbar"><button class="link" id="back">← Start</button><span class="subhead">Practice settings</span></div>
 <section class="center"><h2>Choose a set</h2><p class="lead spaced">Results stay hidden until the last case in your set.</p>
 ${[['first','Three fictional cases','One from each family. Best for a first run without repeated openings.'],['history','Eight historical cases','Public records with source titles and dates withheld until scoring. Familiar events may be recognizable.'],['fiction','Eight fictional cases','Includes matched openings. Repetition is intentional.'],['all','All 16 cases','Random order. Allow about 45 minutes. Keep this tab open.']].map(([k,t,d])=>`<div class="shelf"><p>${h(d)}</p><div class="actions"><button data-set="${k}">${h(t)} →</button></div></div>`).join('')}${glossary}</section>`);
 $('#back').onclick=home;$$('[data-set]').forEach(b=>b.onclick=()=>start(b.dataset.set));
}
function shuffle(v){v=[...v];for(let i=v.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]]}return v}
function start(mode){
 let ids=shuffle(Object.keys(deck));
 if(mode==='quick')ids=ids.slice(0,1);
 if(mode==='first')ids=shuffle(['Credit','Payroll','Bulletin'].map(k=>ids.find(id=>keys[id].family===k)));
 if(mode==='history'||mode==='fiction')ids=ids.filter(id=>keys[id].kind.toLowerCase()===mode);
 run={ids,i:0,j:0,answers:[]};turn()
}
const claimOptions={yes:'Supported',open:'Open',no:'Contradicted'},accessOptions={yes:'Yes',no:'No'},countOptions={0:'None',1:'One',2:'Two or more'},lossOptions={gap:'Still unpaid',clear:'Fully reconciled',open:'Unresolved'};
const ask=(id,title,options)=>`<fieldset><legend>${h(title)}</legend><div class="options">${Object.entries(options).map(([k,text])=>`<label class="choice"><input required type="radio" name="${id}" value="${h(k)}">${h(text)}</label>`).join('')}</div></fieldset>`;
const cardHTML=e=>`<article class="packet"><div class="row"><strong>${h(e.by)}</strong><span class="when">${clock(e.at)}</span></div><p>${h(e.body)}</p></article>`;
function turn(){
 const {i,j,ids}=run,id=ids[i],c=deck[id],latest=gates[j],last=gates[j-1]??-1;
 const now=c.cards.filter(e=>e.at>last&&e.at<=latest),old=c.cards.filter(e=>e.at<=last);
 const source=DATA.provenance[id];
 const final=i===ids.length-1&&j===4;
 paint(`<div class="toolbar"><span class="subhead">Case ${i+1} of ${ids.length} &nbsp; / &nbsp; Checkpoint ${j+1} of 5</span><button class="link" id="exit">Leave exercise</button></div>
 <div class="casehead"><div><div class="eyebrow">Claim under review</div><p class="claim">${h(c.claim)}</p></div></div>
 <ol class="steps">${names.map((t,k)=>`<li class="${k===j?'active':k<j?'past':''}" ${k===j?'aria-current="step"':''}>${h(t)}</li>`).join('')}</ol>
 <div class="work"><section><div class="subhead">New evidence through ${names[j]}</div>
 <div id="new">${now.length?now.map(cardHTML).join(''):'<p class="quiet">No new item in the packet. Silence does not establish a recovery or a loss.</p>'}</div>
 ${old.length?`<details class="older" ${!now.length?'open':''}><summary>Earlier evidence · ${old.length}</summary>${old.map(cardHTML).join('')}</details>`:''}
 ${glossary}</section>
 <form class="question"><div class="eyebrow">Your assessment &nbsp; / &nbsp; ${names[j]}</div>
 ${ask('claim','What does the record say about the claim?',claimOptions)}
 ${ask('access','Has any specific financial service been disrupted so far?',accessOptions)}
 ${j===1?ask('source',source.question,source.options):''}
 ${j===2?ask('today','How many groups meet the distress test so far?',countOptions):''}
 ${j<3?`<fieldset><legend><label for="prob">What chance will the file document acute distress at two or more financial groups by day seven?</label></legend>
 <div class="numeric"><input id="prob" name="prob" type="number" min="0" max="100" step="1" inputmode="numeric" required aria-describedby="bounds"><strong>%</strong></div>
 <p class="small" id="bounds">Enter 0 to 100. A service delay alone does not count. See the evidence rules for eligible actions.</p></fieldset>`:j===3?
 ask('groups','How many distinct financial groups meet the distress test by day seven?',countOptions):
 ask('loss','What do the records show about customer payments or fees at day 30?',lossOptions)}
 <button class="primary" type="submit">${final?'Lock & see results':j===4?'Lock & start next case →':'Lock & reveal '+names[j+1]+' →'}</button>
 <p class="small" style="margin-top:10px">This locks your answer in this tab. Reloading ends the exercise.</p></form></div>`);
 $('#exit').onclick=()=>{if(confirm('Discard this unfinished exercise?'))home()};
 const form=$('form');form.onsubmit=e=>{
   e.preventDefault();if(!run||run.i!==i||run.j!==j)return;
   const d=Object.fromEntries(new FormData(form));
   run.answers.push({id,j,...d});
   if(final){finish(run);return}
   run.j=(j+1)%5;if(!run.j)run.i++;
   turn()
 };
}
function grade(a){
 const key=keys[a.id],s=key.states[a.j],truth=Number(key.week),isEarly=a.j<3,p=isEarly?Number(a.prob)/100:null;
 const service=s.access?'yes':'no',groups=String(Math.min(2,s.n));
 const match=a.claim===s.claim,accessOK=a.access===service;
 const actual=a.j===3?countOptions[groups]:a.j===4?lossOptions[key.loss]:key.week?'Two or more':'Below two';
 const chosen=isEarly?a.prob+'%':a.j===3?countOptions[a.groups]:lossOptions[a.loss];
 return {sourceOK:a.j===1&&Number(a.source)===DATA.provenance[a.id].correct,todayOK:a.j===2&&a.today===groups,match,accessOK,service,groups,truth,actual,chosen,brier:isEarly?(p-truth)**2:null,
   fp:isEarly&&p>=.5&&!truth,fn:isEarly&&p<.5&&truth===1,
   groupOK:a.j===3&&a.groups===groups,lossOK:a.j===4&&a.loss===key.loss};
}
function finish(session){
 previous=session;run=null;
 const {ids,answers}=session,graded=answers.map(grade),total=answers.length,
       n=ids.length,tally=field=>graded.filter(x=>x[field]).length;
 const byTime=[0,1,2].map(j=>{
  const a=answers.filter(x=>x.j===j).map(grade);
  return [names[j],dec(avg(a.map(x=>x.brier))),a.filter(x=>x.fp).length,a.filter(x=>x.fn).length,a.length]
 });
 const cases=ids.map((id,i)=>{
  const check=DATA.provenance[id],k=keys[id],list=answers.filter(x=>x.id===id),g=list.map(grade);
  const first=list.find(a=>a.j<3&&Number(a.prob)>=50);
  const initialWrong=list.find(a=>a.claim!=='open'&&a.claim!==k.states[4].claim);
  const fixed=initialWrong&&list.find(a=>a.j>initialWrong.j&&a.claim===k.states[4].claim);
  const msg=initialWrong?(fixed?'First wrong claim corrected after '+clock(gates[fixed.j]-gates[initialWrong.j])+'.':'First wrong claim still uncorrected at the last checkpoint.'):'No definite claim opposed the final record.';
  return `<details ${n===1?'open':''}><summary>${i+1}. ${h(k.title)} · ${k.kind}</summary>
   <p>${h(deck[id].claim)}</p>
   ${grid(['Gate','Your claim','Key','Your service','Key','Your call','Outcome'],list.map((a,j)=>[names[j],claimOptions[a.claim],claimOptions[k.states[j].claim],accessOptions[a.access],accessOptions[g[j].service],g[j].chosen,g[j].actual]))}
   <p class="small">First breadth call at 50% or above · ${first?names[first.j]:'none'}. ${h(msg)}</p>
   <p class="spaced"><b>One-hour source check</b> · ${g[1].sourceOK?'Matched':'Review'}. You chose “${h(check.options[Number(list[1].source)])}”. ${g[1].sourceOK?'':'The supported answer is “'+h(check.options[check.correct])+'”. '}${h(check.why)}</p>
   <p><b>At 24 hours</b> · You counted ${h(countOptions[list[2].today].toLowerCase())}. The record supports ${h(countOptions[g[2].groups].toLowerCase())}.</p>
   ${caseNotes(id)}</details>`
 }).join('');
 paint(`<div class="toolbar"><button class="link" id="home">← Start</button><button id="save">Save answers as CSV</button></div>
 <section class="reporthead"><div class="eyebrow">Your results &nbsp; / &nbsp; ${n} ${n===1?'case':'cases'}</div>
 <h1>How your calls held up</h1><p class="lead">Evidence judgments and forecasts are scored separately. A good guess can still outrun the evidence.</p></section>
 <div class="stats">${badge(tally('match')+' / '+total,'Claim judgments matched')}${badge(tally('accessOK')+' / '+total,'Service judgments matched')}${badge(dec(avg(graded.filter(x=>x.brier!=null).map(x=>x.brier))),'Mean forecast error · lower is better')}</div>
 <p>One-hour source checks matched in <b>${tally('sourceOK')} of ${n}</b>. The 24-hour firm count matched in <b>${tally('todayOK')} of ${n}</b>.</p><p>Day-seven firm counts matched in <b>${tally('groupOK')} of ${n}</b>. Day-30 customer outcomes matched in <b>${tally('lossOK')} of ${n}</b>.</p>
 ${grid(['Forecast at','Brier','False flags','Misses','Cases'],byTime)}
 <p class="small">A forecast of 50% or above counts as a flag. Brier error is the squared distance from a probability to the outcome, 0 or 1. Three forecasts on one case share an outcome. This exercise cannot establish predictive skill.</p>
 <section class="article spaced"><h2>Inspect the evidence</h2><p class="small">The final two columns compare your response with the outcome. The first three rows concern the week ahead, the fourth counts firms and the fifth checks customer recovery.</p><br>${cases}</section>
 <div class="actions"><button id="again" class="primary">Play another case</button><button id="report">Study results →</button></div>`);
 $('#home').onclick=home;$('#again').onclick=()=>start('quick');$('#report').onclick=()=>report('study');
 $('#save').onclick=()=>{
   const rows=[['case','checkpoint','claim','claimKey','service','serviceKey','response','key','brier','falseFlag','miss','sourceChoice','sourceKey','groups24h','groups24hKey'],...answers.map((a,i)=>{
      const z=graded[i];return [a.id,names[a.j],a.claim,keys[a.id].states[a.j].claim,a.access,z.service,z.chosen,z.actual,z.brier??'',a.j<3?Number(z.fp):'',a.j<3?Number(z.fn):'',a.source??'',a.j===1?DATA.provenance[a.id].correct:'',a.today??'',a.j===2?z.groups:'']
   })];
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.join(',')).join('\r\n')+'\r\n'],{type:'text/csv'}));a.download='Blind-Replay-answers.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
 };
}
function caseNotes(id){
 const k=keys[id],s=k.states[3];
 return `<div class="callout"><h3>What the file supports</h3><p>${h(k.note)}</p>
 <p><strong>Day seven</strong> · ${s.n} qualifying ${s.n===1?'group':'groups'}${s.n?' ('+h(s.firms.join(', '))+')':''}.</p>
 <p><strong>Day 30</strong> · ${h(k.lossnote)}</p></div>
 <p class="small">${k.clock?'Desk intake at '+h(k.clock)+' UTC. ':''}${h(k.anchor)}</p>
 <details><summary>All messages and source links</summary>${deck[id].cards.map((e,i)=>cardHTML(e)+(k.refs[i].length?'<ul class="linkset">'+k.refs[i].map(r=>'<li>'+link(sources[r].url,sources[r].title)+'</li>').join('')+'</ul>':'')).join('')}</details>`;
}
