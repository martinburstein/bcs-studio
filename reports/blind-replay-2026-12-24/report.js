const sections={study:'Findings',signals:'Warning rules',matched:'Same evidence',dispatch:'Delivery',banks:'Bank dates',cave:'The monitor',library:'Case files'};
function report(name){
 paint(`<div class="toolbar"><button class="link" id="home">← Start</button><span class="small">Study results · Contains answer keys</span>${previous?'<button id="saved">Your score</button>':''}</div>
 <nav class="spaced" aria-label="Study">${Object.entries(sections).map(([k,v])=>`<button data-page="${k}" ${k===name?'aria-current="page"':''}>${v}</button>`).join('')}</nav>
 <div id="reading"></div><div class="actions"><button id="top">Back to top ↑</button><button id="play">Choose a set →</button></div>`);
 $('#home').onclick=home;$('#top').onclick=()=>{main.focus();scrollTo(0,0)};$('#play').onclick=choose;
 if(previous)$('#saved').onclick=()=>finish(previous);
 const page={study:findings,signals:signals,matched:matched,dispatch:dispatch,banks:banks,cave:cave,library:library}[name];
 page();$$('[data-page]').forEach(btn=>btn.onclick=()=>report(btn.dataset.page))
}
const head=(k,title,desc)=>`<div class="reporthead"><div class="eyebrow">${h(k)}</div><h1>${h(title)}</h1><p class="lead">${h(desc)}</p></div>`;
const read=html=>$('#reading').innerHTML=html;
function findings(){
 read(head('01 / The central result','A real loss can follow a false report.',
 'Ask three questions separately. Who issued the message? Which firm actually acted? Whose payment is still missing? Each question needs its own evidence.')+`
 <div class="stats">${badge('16','Cases · 8 historical and 8 invented')}${badge('5','Decisions per case, from 15 minutes to day 30')}${badge('4','Identical first hours in the bulletin exercise')}</div>
 <section class="article"><h2>What would have changed the call?</h2>
 <p>In the four invented AI bulletin cases, the first hour contains one screenshot, two stories drawing on it, an 8% index drop and a custody pause. The bulletin is genuine in two. Two financial firms face acute stress in two. Every pairing occurs once.</p>
 <div class="callout"><h3>Minute 89 changes the source judgment.</h3>
 <p>The institute confirms or denies authorship. Both versions still have a quiet and a severe continuation. In this constructed set, even perfect knowledge of authorship leaves the funding question evenly split.</p>
 <h3>Minute 220 changes the funding judgment.</h3>
 <p>The custodian either resumes transfers or reports a lost credit line and too little available cash. A second firm enters receivership at hour 13 on the latter paths. The first adverse action justifies closer review. The second establishes the breadth threshold.</p></div>
 <p>The false-bulletin path with real stress leaves 80 recipients short by $13,000 at day 30. The authentic-bulletin path with the same two distressed groups ends with all 80 paid. These are designed counterexamples. They give no estimate of how often either outcome occurs.</p>
 <div class="actions"><button data-page="matched">Compare matched paths →</button></div></section>
 <section class="article"><h2>How the historical check changed the conclusion</h2>
 <p>At 15 minutes, flagging the first qualifying firm caught all three broader episodes and produced no false flags in eight selected histories. Applied to the eight authored paths, it missed three of four and produced one false flag. The histories start at different points in their stories. Several already include formal action.</p>
 <p>A narrower check uses 570 bank failures over 25 years. Among 265 distinct closing dates, 125 had no further closing within seven days. The raw association shrinks substantially after accounting for the calendar and the mix of years. The selected examples cannot justify a general alert threshold.</p>
 <div class="actions"><button data-page="signals">Inspect every error →</button><button data-page="banks">Check the calendar →</button></div></section>
 <section class="article"><h2>What to write at the desk</h2>
 <div class="twos"><div class="box"><div class="eyebrow">At the first interruption</div><p>“A provider paused outgoing transfers. The bulletin’s origin remains open. One service interruption is documented. The provider has given no funding reason.”</p></div>
 <div class="box"><div class="eyebrow">When a second firm appears</div><p>“A second financial group has entered receivership. The week’s breadth test is met. Whether the headline caused either decision and which customers will lose money remain open.”</p></div></div>
 <p class="spaced">Reassess when a source retracts, a firm explains its action, a new group is named or a recipient confirms a payment. A fixed checkpoint can hide hours or days of delay. Keep the time of the evidence and the time of the next review in separate fields.</p></section>
 <section class="article"><h2>Limits of this test</h2><p>These are authored cases and transparent rules. No participant or live model was tested on the deck. The historical record is selective. Familiar names, amounts and events may reveal the case. Earlier messages reconstructed from later descriptions are explicitly identified in the key. A missing disclosure only tells us about this packet.</p>
 <p>The exercise makes no technical judgment on cryptography. It examines public communication, organizational decisions and payment outcomes. The monitor audit checks separate price forecasts. No trading or account action was taken.</p>
 <div class="actions"><button data-page="cave">Audit the monitor →</button><button data-page="library">Open evidence register →</button></div></section>`)
}
function signals(){
 read(head('02 / Forward calls','The cost of waiting',
 'Use the evidence available at each gate to anticipate whether the file will name two distressed groups by day seven. A price move or interruption can sound the alarm long before funding evidence arrives.')+`
 <section class="article"><div class="tabline">
 <label>Cases <select id="kind"><option>History</option><option>Fiction</option></select></label>
 <label>Forecast time <select id="gate">${names.slice(0,4).map((s,i)=>`<option value="${gates[i]}">${s}</option>`).join('')}</select></label>
 <label>Error costs <select id="cost"><option value="equal">Equal weights</option><option value="costlyMiss">Miss costs 3×</option><option value="costlyFalse">False flag costs 3×</option></select></label></div>
 <div id="scoretable" aria-live="polite"></div>
 <p class="small">“Price or service” fires on a reported sharp move or specific service disruption. “One firm” and “Two firms” count documented groups. “Either signal” fires on price, service or one firm. Each flag stays on. Error units are illustrative. A miss and a false flag each cost one unless you set a different weight.</p>
 ${glossary}</section>
 <section class="article"><h2>When the desk first sees a change</h2>
 <p>Delay every follow-up by the same amount while keeping the opening packet fixed. Compare the result with the original file. A delayed copy can fall across a review boundary.</p>
 <div class="tabline"><label>Added delivery delay <select id="lag">${[0,1,15,60,360,1440].map(m=>`<option value="${m}">${m?clock(m):'None'}</option>`).join('')}</select></label></div>
 <div id="lagtable" aria-live="polite"></div>
 <p class="small">“Evidence” is the original minute the second group qualified. “Desk” is the first sampled assessment showing two, through day seven. “Wait” includes delivery and the gap between reviews. A dash means no qualifying time in the window. “Claim settled” uses the first gate that resolves the exact assertion.</p>
 <p class="spaced">For the timing test, the early reader assumes each proposition is true until contradicted. A wrong call starts only if it is still wrong at minute 15. Time to correction ends at the first sampled contradiction. A cautious reader leaves the same proposition open until evidence arrives. That avoids unsupported commitment and can postpone a correct judgment.</p>
 <p>In the SEC case the chair’s message falls exactly at minute 15. One additional minute pushes it to the one-hour review. The next agency post also arrives within the hour. In the payroll pair, five minutes separate the late receivership from the day-seven cutoff.</p></section>${alternate()}`);
 function draw(){
  drawAlt();
  const kind=$('#kind').value,g=Number($('#gate').value),cost=$('#cost').value,lag=Number($('#lag').value);
  const rows=study.metrics.filter(r=>r.kind===kind&&r.gate===g);
  const min=Math.min(...rows.map(x=>x[cost]));
  const sample=study.timing.filter(t=>t.kind===kind&&t.lag===lag);
  $('#scoretable').innerHTML=grid(['Rule','Caught','False flags','Missed','Correct negatives','Cost'],rows.map(r=>[study.rules[r.rule],r.tp,r.fp,r.fn,r.tn,r[cost]]))+
    '<p><strong>'+h(g===10080?'Definition check only':('Lowest cost · '+rows.filter(r=>r[cost]===min).map(r=>study.rules[r.rule]).join(' / ')))+'</strong></p>'+
    '<p class="small">'+(g===10080?'By day seven the two-firm rule reads the definition itself. No forecast credit is due.':'Each row uses the same eight cases. The lowest cost describes this set only.')+'</p>'+
    '<details class="spaced"><summary>See which cases each rule flagged</summary>'+grid(['Case','Day 7','Price or service','One firm','Two firms','Either'],sample.map(t=>{
     let z=keys[t.case].states[gates.indexOf(g)],p=z.price||z.access;
     return [t.case,t.weekKey?'Two or more':'Below two',...[p,z.n>=1,z.n>=2,p||z.n>=1].map(v=>v?'Flag':'—')]
    }))+'</details>';
  $('#lagtable').innerHTML=grid(['Case','Evidence','Desk','Wait','Claim settled','Wrong at 15m','Correction time'],sample.map(t=>[t.case,clock(t.evidenceMinute),clock(t.firstTwo),clock(t.waitAfterEvidence),clock(t.firstClaim),t.wrong15?'Yes':'No',clock(t.correctionDelay)]))+
    '<p><strong>'+sample.filter(t=>t.premature15).length+' / '+sample.length+'</strong> claims still open at 15 minutes. Accepting each would leave <strong>'+sample.filter(t=>t.wrong15).length+'</strong> wrong. The desk would miss <strong>'+sample.filter(t=>t.weekKey&&t.firstTwo==null).length+'</strong> original breadth thresholds by day seven.</p>'
 }
 $$('select').forEach(s=>s.onchange=draw);draw()
}
function matched(){
 read(head('03 / Paired paths','When identical evidence leads both ways',
 'The four fictional bulletin files cross two different questions. The institute can confirm or deny authorship. Independently, the financial shock can stay narrow or reach a second firm.')+`
 <section class="article"><div class="tabline"><label>Reveal through <select id="until">${[15,60,89,220,780,1440,10080,43200].map(m=>`<option value="${m}" ${m===60?'selected':''}>${clock(m)}</option>`).join('')}</select></label></div>
 <div id="paths" aria-live="polite"></div>
 <p class="small">“Not yet” means fewer than two qualifying firms in the visible packet. Day 30 cannot revise the weekly target. The counts are built into the exercise, so they provide no real-world probabilities.</p></section>
 <section class="article"><h2>How many errors are unavoidable?</h2>
 <p>A reader who responds consistently to exactly the same evidence must give the same answer each time. In a group of four identical openings split two against two, either yes or no loses twice. A probability of 50% minimizes average squared error for this deliberately balanced set.</p>
 ${grid(['Checkpoint','Bulletin · 4','Payroll · 2','Credit · 2','Minimum errors · 8'],gates.slice(0,3).map((m,i)=>{
 const cols=['Bulletin','Payroll','Credit'].map(f=>study.matched.filter(r=>r.gate===m&&r.family===f).reduce((s,r)=>s+r.minimumErrors,0));return [names[i],...cols,cols.reduce((a,b)=>a+b,0)]}))}
 <p>This lower bound groups identical visible text and times. It assumes an isolated case with no clues from ordering, memory or answer keys. Different wording can shrink the bound even when the differences have little predictive value. Zero means only that the texts differ.</p>
 <p>One payroll path and its twin remain indistinguishable for an entire day. The credit files diverge after minute 15. A second failure five minutes beyond the seventh day is excluded, even though a reader sees it during follow-up.</p></section>`);
 function draw(){
  const m=Number($('#until').value);
  const ids=['F1','F2','F3','F4'];
  $('#paths').innerHTML=grid(['File','Authorship','Service hit','Firms','Breadth','Customer record'],ids.map(id=>{
   const g=keys[id],snapshot=DATA.snapshots[id][m],n=snapshot.n;
   return [id,claimOptions[snapshot.claim],snapshot.access?'Yes':'No',n,n===2?'Met':m<10080?'Not yet':'Below two',m===43200?lossOptions[g.loss]:'Await day 30']
  }))+`<div class="twos">${ids.map(id=>`<div class="box"><div class="subhead">${id} · Latest item</div>${cardHTML(deck[id].cards.filter(e=>e.at<=m).at(-1))}</div>`).join('')}</div>`
 }
 $('#until').onchange=draw;draw()
}
function banks(){
 read(head('05 / External control','The next Friday matters',
 'A warning that looks accurate over seven days can look very different over six. In the FDIC file, 245 of 265 distinct closing dates fell on a Friday.')+`
 <div class="stats">${badge('570','Bank certificates in 2001–2025')}${badge('15 / 265','Another closing in days 1–6')}${badge('140 / 265','Another closing in days 1–7')}</div>
 <section class="article"><h2>Change the clock</h2>
 <p>Start after all bank closings on each date. Count any new certificate on a strictly later date. Including the seventh day adds 125 dates with a hit. Counting another closing on the same day as well raises the seven-day total to 169.</p>
 ${grid(['Closing dates','Origins','Day 1–6','Day 1–7','Day 0–7','Friday starts'],control.summary.filter(x=>x.rule==='Every date').map(x=>[x.group,x.n,x.six,x.seven,x.inclusive,x.friday]))}
 <p class="small">Day 0–7 requires an additional certificate. “Spaced dates” keeps the earliest closing then the next origin strictly after its seven-day interval and repeats. Independent observations are still not assured.</p>
 <div class="spaced"><h3>What if every closing triggered an alert?</h3></div>
 <p>There would be 125 dates with no later closing inside the week. A rule requiring a closing in the prior 28 calendar days reduces those false flags to 84 but misses 14 dates followed by a closing. The comparison is conditional on a closing today.</p>
 <div class="tabline"><label>Period <select id="period">${control.summary.filter(x=>x.rule==='Every date').map(r=>`<option>${h(r.group)}</option>`).join('')}</select></label></div><div id="banktable" aria-live="polite"></div></section>
 <section class="article"><h2>Compare like Fridays</h2>
 <p>In the raw data, 135 of 245 Fridays with a closing were followed by another within a week. The equivalent count for Fridays without a closing was 125 of 1,058. Closings were concentrated in years that already had many of them.</p>
 <div class="tabline"><label>Friday set <select id="era">${fridays.map((r,i)=>`<option value="${i}">${h(r.group)}</option>`).join('')}</select></label></div>
 <div id="fridayplot" aria-live="polite"></div>
 <p class="small">For each closing Friday, use the share of that year’s no-closing Fridays followed by a closing. Average these comparison rates over closing Fridays. This is a retrospective adjustment with no causal interpretation. In a busy year only a few comparison dates may be available.</p>
 <p class="spaced">The comparison does not say that a failed bank caused a later closing. The registry records certificates, which may share an owner. It gives dates, not minute-by-minute public notice. Bank failure is a narrower outcome than the desk’s multi-sector distress test.</p></section>
 ${rolling()}<section class="article"><h2>Check the record</h2><p>The ${link(control.source,'FDIC closing list')} and its ${link(control.url,'CSV download')} contain ${control.total} records in the captured file. The complete years 2001–2025 supply ${control.inPeriod}. The seven-day follow-up cutoff leaves ${control.eligible}. A second calculation using the ${link(audit.source,'BankFind API extract')} excluded ${audit.excluded} assistance entries. All ${audit.matched} certificate and date pairs matched. Separate SQL queries reproduced ${audit.dates} date windows and ${audit.fridays.toLocaleString('en-US')} Friday comparisons.</p>
 <p class="small">The first comparison was specified after reviewing the eight histories. The Friday analysis was added after the six-day and seven-day counts diverged. Both distributions come from the same agency. Neither is independent confirmation of the broader thesis.</p></section>`);
 function draw(){
  const rs=control.summary.filter(r=>r.group===$('#period').value);
  $('#banktable').innerHTML=grid(['Rule','Caught','False flags','Missed','Correct negatives'],rs.map(r=>[r.rule,r.tp,r.fp,r.fn,r.tn]));
  const f=fridays[Number($('#era').value)];
  const drawbar=(label,v)=>`<div class="row"><span>${h(label)}</span><strong>${pct(v)}</strong></div><div class="bar" aria-hidden="true"><span style="width:${100*v}%"></span></div>`;
  $('#fridayplot').innerHTML=`<div class="box spaced">${drawbar('Closing Friday · '+f.hitThen+' of '+f.hit,f.hitThen/f.hit)}<br>${drawbar('No closing · '+f.zeroThen+' of '+f.zero,f.zeroThen/f.zero)}<br>${drawbar('No closing · reweighted to the same years',f.weightedZero)}<p class="spaced"><b>${f.gapPoints.toFixed(1)} percentage points</b> separate the two year-matched rates across ${f.matchedYears} years with both types of Friday.</p></div>`
 }
 $('#rollingEra').onchange=drawRolling;$('#reportDelay').onchange=drawRolling;drawRolling();
 $('#era').onchange=draw;$('#period').onchange=draw;draw()
}
function cave(){
 const last=monitor.stages.at(-1),wins=monitor.shifts.filter(x=>x.model<x.reference).length;
 read(head('06 / Independent arithmetic check','What the monitor can tell us',
 'Man in the Cave recorded price forecasts. A claim about who issued a notice, a bank’s funding condition and a price decline are three different targets.')+`
 <section class="article"><h2>One-hour challenge</h2>
 <p>Will the first eligible Coinbase BTC/USD observation 60 to 70 minutes later be at least 1% lower? The original audit recomputed outcomes from start and end prices and compared forecasts on the same rows.</p>
 ${grid(['Sample','Scored','Drops','Model error','Benchmark error'],monitor.hours.map(r=>[r.group,r.scored,r.events,dec(r.model),dec(r.reference)]))}
 <p>Lower is better. The fixed benchmark had slightly lower mean Brier error. Only 11 calls survive a first-available non-overlap check. Starting instead at each available origin in the first hour, the model has lower error in ${wins} of ${monitor.shifts.length} versions. These versions reuse observations.</p>
 <details class="spaced"><summary>Inspect the starting-time sensitivity</summary>
 ${grid(['First row offset','Scored','Drops','Model','Reference'],monitor.shifts.map(r=>[r.group,r.scored,r.events,dec(r.model),dec(r.reference)]))}
 <p>For each offset, keep its first settled forecast and then the next whose start is at or after the previous retained settlement. The benchmark uses ${monitor.bench.drops} drops among ${monitor.bench.n} adjacent one-hour changes in ${monitor.bench.bars} bars. One gap is skipped. Adding one to the drop count and two to the total yields 65/720, or 9.03%.</p></details></section>
 <section class="article"><h2>Frozen 24-hour forecasts</h2>
 <p>The opening copy held 11 pending forecasts made the previous day from 22:45 through 23:45 UTC. The event is a price at least 5% lower at the first eligible observation 24 hours through 24 hours and 10 minutes later. The cohort was defined before these labels arrived, after most of the price window had elapsed.</p>
 ${grid(['Observation','Scored','Drops','Pending','Missed','Model','10% guess','0% guess'],monitor.stages.map(r=>[r.group,r.scored,r.scored?r.events:'—',r.pending,r.missed,dec(r.model),dec(r.reference),dec(r.zero)]))}
 <p class="small">All copies are from December 24. Each row is a cumulative view of the same cohort. The two reference guesses were chosen for illustration. They are not estimated rates.</p>
 <div class="callout"><h3>${monitor.closed?'Closing check':'Interim check'} · ${last.scored} of 11 scored</h3>
 <p>Allowing for the full settlement window and minute rounding leaves ${monitor.spaced.scored} non-overlapping observation${monitor.spaced.scored===1?'':'s'}. ${last.scored&&!last.events?'With no declines meeting the threshold, a zero forecast mechanically wins this slice.':''} This cannot establish forecasting skill.</p></div>
 <p>For the 24-hour target, the export contains an event label and score but no settlement price or exact settlement second. The audit checks the unchanged inputs, binary labels and arithmetic. Only the one-hour export supports an independent price-to-event calculation.</p></section>
 <section class="article"><h2>What remains untested</h2>
 <p>The live model was never given these packets. A valid recognition trial would freeze each packet, record a claim, service judgment and forecast before releasing the next packet, keep the same evidence for comparators, and score untouched cases by family. A price score cannot substitute for that exercise.</p>
 <p class="small">The public files reproduce the arithmetic from aggregate sums. Individual observations and settlement records are excluded. The audit used no live model or trading connection.</p></section>`)
}
function library(){
 read(head('07 / Answer keys','The evidence register',
 'Open a case for the statement under review, admission clock, full sequence, sources and limits of the outcome. Names and dates are intentionally visible here.')+`
 ${glossary}
 ${['History','Fiction'].map(kind=>`<section class="article"><h2>${kind==='History'?'Historical reconstructions':'Invented comparisons'}</h2>
 ${Object.entries(keys).filter(([id,k])=>k.kind===kind).map(([id,k])=>`<details><summary>${id} &nbsp; ${h(k.title)}</summary>
 <p class="lead">${h(deck[id].claim)}</p>
 ${grid(['Checkpoint','Claim','Service ever','Groups to date'],k.states.map((s,j)=>[names[j],claimOptions[s.claim],s.access?'Yes':'No',s.n]))}
 ${caseNotes(id)}</details>`).join('')}</section>`).join('')}
 <section class="article"><h2>How the clock works</h2>
 <p>Each case starts at a chosen desk intake. A checkpoint includes its final displayed minute. The original public message may be reconstructed from a later dated account, but the later author’s interpretation is held back. A dated item without a time normally waits until the end of the stated day. Read each case’s clock note before comparing delays.</p>
 <p>The disclosure times are not proven arrival times for any person. Reports can be incomplete and edited. The packet key is a reasoned reading of selected public documents. It can be challenged without changing the original text.</p></section>`)
}
function dispatch(){
 const x=DATA.delivery;
 read(head('04 / Delivery experiment','Two desks, one incident',
 'The news editor learns the bulletin was false. The operations team sees two financial firms in trouble. Both observations can be accurate at once.')+`
 <section class="article"><h2>Which message got through?</h2>
 <p>Replay the same invented event through five different feeds. Each starts with the same alert. The times below are assumptions for the exercise. They are not measured response times for a newsroom or an operations team.</p>
 <div class="tabline"><label>Ending <select id="branch">${['F1','F2','F3','F4'].map(k=>`<option value="${k}" ${k==='F2'?'selected':''}>${k} · ${h(keys[k].title)}</option>`).join('')}</select></label>
 <label>Read items <select id="frequency"><option value="instant">Upon arrival</option><option value="gates">At five checkpoints</option></select></label></div>
 <div id="channels" aria-live="polite"></div>
 <p class="small">A dash means no evidence of that condition arrived in the window. “Groups” counts qualifying firms through day seven. An omitted message cannot be recovered by reading the same feed more often.</p>
 <details class="spaced"><summary>What each feed includes</summary><ul>
 <li>The complete file receives each item immediately.</li>
 <li>The news summary gets the broadcast and market move on time. The institute response comes 30 minutes later and the supervisor’s notice 15 minutes later than in the complete file. The custodian’s own records are absent.</li>
 <li>Operations receives provider and supervisor messages immediately. The institute response is delayed 12 hours. There is no broadcast or index feed.</li>
 <li>The digest sends every follow-up in batches every 24 hours. The final profile stops at the initial alert, broadcast and price move.</li>
 </ul></details>
 <div class="callout"><h3>A correction does not settle the funding question.</h3>
 <p>In F2, the news feed receives the denial at 1 hour 59 minutes, yet sees only the second firm’s distress. Operations sees both by hour 13 and receives the denial 29 minutes later. At the fixed reviews, both desks first see the denial at 24 hours. The information gap about funding persists.</p></div></section>
 <section class="article"><h2>How much delay comes from the review schedule?</h2>
 <p>Now keep every source available on time. Measure the additional wait between the first qualifying evidence and the next review. Regular schedules include an intake check, then repeat from that point. The five exercise checkpoints start at minute 15.</p>
 <div class="tabline"><label>Cases <select id="waitKind"><option>History</option><option>Fiction</option></select></label><label>Evidence <select id="fact"><option value="both">Second firm</option><option value="claim">Claim resolves</option><option value="service">First interruption</option></select></label></div><div id="intervals" aria-live="polite"></div>
 <p class="small">Only episodes containing that evidence enter the delay calculation. Time starts at packet admission, which can be later than the event itself. This comparison assumes immediate interpretation and ignores staff constraints.</p></section>`);
 function draw(){
  const id=$('#branch').value,k=$('#frequency').value==='instant'?'':'Gate';
  $('#channels').innerHTML=grid(['Feed','Claim settles','Service seen','Two groups','Groups'],x.delivery.filter(y=>y.case===id).map(y=>[y.profile,clock(y['claim'+k]),clock(y['service'+k]),clock(y['both'+k]),y.visibleGroups]));
  const fmt=m=>m===0?'0 min':m%1?m.toFixed(1)+' min':clock(m);
  $('#intervals').innerHTML=grid(['Review','Cases','Median wait','Longest wait'],x.intervals.filter(y=>y.kind===$('#waitKind').value&&y.field===$('#fact').value).map(y=>[y.review,y.n,fmt(y.medianMinutes),fmt(y.maxMinutes)]))
 }
 $$('select').forEach(s=>s.onchange=draw);draw()
}
function alternate(){
 const data=DATA.sensitivity;
 return `<section class="article"><h2>Challenge the historical key</h2>
 <p>Several judgments rely on source timing or the definition of distress. Change one assumption at a time and score against the original day-seven file. These checks were chosen after seeing the first results.</p>
 <div class="tabline"><label>Gate <select id="altGate">${[15,60,1440].map((g,i)=>`<option value="${g}">${names[i]}</option>`).join('')}</select></label>
 <label>Warning <select id="altRule"><option value="one">One firm</option><option value="two">Two firms</option><option value="price">Price or service</option><option value="union">Either signal</option></select></label></div>
 <div id="alternative" aria-live="polite"></div>
 <p class="small">An empty packet yields no flag. The “Key changes” column counts how many original weekly outcomes would change if we also revised the target definition. The error counts always use the unchanged weekly key.</p>
 <details class="spaced"><summary>How the alternatives work</summary><ul>
 <li><b>Document clock.</b> Withhold the reconstructed posts or notices in H1, H2 and H8 until the available reports. For H5, wait until the end of the announcement day instead of assuming release at the embargo time. Hold the original clock fixed.</li>
 <li><b>Narrow service.</b> Treat the unprocessed reserve wires in H3 as insufficient to establish an interruption.</li>
 <li><b>Formal actions.</b> In H6, require court action for the two groups instead of counting their liquidity-related withdrawal stops. The second filing comes after the week ends.</li>
 <li><b>Include loan intent.</b> Count the announced borrowing intention in H4. By 24 hours this creates a false breadth warning under the one-firm rule.</li>
 </ul></details></section>`
}
function drawAlt(){
 const rows=DATA.sensitivity.rows.filter(r=>r.gate===Number($('#altGate').value)&&r.rule===$('#altRule').value);
 $('#alternative').innerHTML=grid(['Assumption','Empty files','Caught','False flags','Missed','Key changes'],rows.map(r=>[r.mode,r.empty,r.tp,r.fp,r.fn,r.targetFlips]))
}
function rolling(){
 return `<section class="article"><h2>Could the desk have used that comparison in real time?</h2>
 <p>The year-matched Friday comparison uses hindsight. For a separate forecast exercise, move through the calendar in order. Each Friday, ask whether any bank will close from Saturday through the following Friday. Include quiet weeks. The 53 initial weeks provide history for both reporting schedules.</p>
 <div class="tabline"><label>Period <select id="rollingEra"><option>All</option><option>2008–12</option><option>Other years</option></select></label>
 <label>Available information <select id="reportDelay"><option value="0">Through this Friday</option><option value="1">Through last Friday</option></select></label></div>
 <div id="weekly" aria-live="polite"></div>
 <p>The 52-week reference has lower average squared error than looking only at similar Fridays. Yet with a 50% threshold and current data, it misses 85 of 88 event weeks outside 2008–2012. The recent four-week version catches more events and generates more false flags.</p>
 <details class="spaced"><summary>How to read the forecast exercise</summary>
 <p>Use the preceding 52 completed weeks, the last four, or just the prior-year weeks whose opening Friday had the same closing indicator as the latest available Friday. Use the full 52 if there is no matching week. Add one event and one non-event to each estimate. The zero reference always gives 0%. A flag starts at 50% inclusive.</p>
 <p>All forecasts use data through the named cutoffs. Scoring covers 1,250 origins from ${DATA.rolling.first} to ${DATA.rolling.last}. The information delay is an assumption. The comparison was added after examining the broader record. It demonstrates timing discipline without providing an unseen validation set.</p></details></section>`
}
function drawRolling(){
 const x=DATA.rolling.stats.filter(r=>r.era===$('#rollingEra').value&&r.lag===Number($('#reportDelay').value));
 $('#weekly').innerHTML=grid(['Reference','Fridays','Events','Brier','False flags','Missed'],x.map(r=>[r.rule,r.n,r.events,dec(r.score),r.fp,r.fn]))
}
