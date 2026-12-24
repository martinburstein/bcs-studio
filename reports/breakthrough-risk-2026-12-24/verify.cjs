const {chromium}=require(require.resolve('playwright-core'));
const {lenses,examples,interpret,together}=require('./scenarios');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'), path=require('node:path');
const {execFileSync}=require('node:child_process'), fs=require('node:fs');
process.chdir(__dirname);
const sheetPython=process.env.SHEET_PYTHON;
if(sheetPython && fs.existsSync(sheetPython))execFileSync(sheetPython,['-B','decision-sheet.py','--check'],{stdio:'inherit'});
else console.warn('PDF rebuild verification skipped. Set SHEET_PYTHON to a matching Python runtime for this check.');
require('./check-timing.cjs');
require('./check-transition.cjs');
require('./check-evidence.cjs');
require('./check-recovery.cjs');
require('./check-liquidity.cjs');
const prior=fs.readFileSync('Review.html');
execFileSync(process.execPath,['build.cjs']);
assert.deepEqual(fs.readFileSync('Review.html'),prior,'stale output');
const all=lenses.reduce((acc,x)=>acc.flatMap(a=>x[2].map((_,i)=>[...a,i])),[[]]);
assert.equal(all.length,6000);
assert.equal(examples.length,14);
assert.equal(new Set(examples.map(x=>x[1].join(','))).size,examples.length);
for(const [,v] of examples) assert.equal(v.length,lenses.length);
const namedFacts=name=>examples.find(ex=>ex[0]===name)[1];
const outage=namedFacts('A wider outage'), linked=namedFacts('Cause confirmed'), onTime=namedFacts('Payee received funds');
assert.deepEqual(outage,[0,2,0,2,0,0]);
assert.deepEqual(linked,[3,...outage.slice(1)]);
assert.deepEqual(onTime,linked.map((v,i)=>i===3?1:v));
assert(together(linked).some(n=>n.key==='deadline')&&!together(onTime).some(n=>n.key==='deadline'));
for(const v of all){
 const r=interpret(v);
 const combined=together(v),checks=new Set(combined.map(x=>x.key));
 const [report,service,assets,pay,privacy,authority]=v;
 assert(combined.length>=1&&combined.length<=4&&checks.size===combined.length);
 for(const entry of combined){
  assert(entry.label&&entry.body.length>40&&!entry.body.includes('undefined'));
  assert(!/breach confirmed|guarantee|definitely|money is safe|no loss|forged/i.test(entry.body));
 }
 const urgent=pay===2||pay===3;
 assert.equal(checks.has('deadline'),urgent);
 assert.equal(checks.has('authority'),!urgent&&authority>=2);
 assert.equal(checks.has('late'),pay===4&&authority<2);
 assert.equal(checks.has('records'),privacy>=2);
 assert.equal(checks.has('gap'),assets===2);
 assert.equal(checks.has('pool'),assets===1&&[2,4].includes(authority));
 assert.equal(checks.has('several'),service===2);
 assert.equal(checks.has('bounded'),service===3&&assets===1&&pay===1&&privacy===1&&authority===1);
 if(urgent)assert.equal(combined[0].key,'deadline');
 const lines=combined.map(n=>n.body).join(' ');
 if(privacy===3||privacy===4)assert.match(lines,/remains unknown/);
 if(privacy===2)assert.match(lines,/confirmed disclosure/);
 if(authority===3)assert.match(lines,/deception|fraud team/);
 if(authority===4)assert.match(lines,/anyone else approved|second approval/);
 if(authority===2)assert.match(lines,/dispute/);
 if(assets===2&&[1,4].includes(pay))assert.match(lines,/affected pool/);
 if(report===0&&service===2)assert.match(lines,/shared provider/);
 assert.equal(r[0].headline,['Cause unknown','Local cause identified','Defined scope','Shared cause confirmed'][v[0]]);
 assert.equal(checks.has('scopeMatch'),report===3 && service!==2);
 assert.equal(r[0].flag,report===3);
 if(report===3){
   const unknown=[0,...v.slice(1)];
   assert.deepEqual(r.slice(1),interpret(unknown).slice(1));
   if(service===2)assert.match(lines,/named operators/);
   if(service===0)assert.match(lines,/availability open/);
   if(service===3)assert.match(lines,/wider response open/);
 }
 assert.equal(r[1].flag,v[1]===1||v[1]===2);
 assert.equal(r[2].flag,v[2]===2);assert.equal(r[3].flag,[2,3,4].includes(v[3]));assert.equal(r[4].flag,[2,3,4].includes(v[4]));
 assert.equal(r[4].headline,['Exposure unknown','Review bounded','Disclosure observed','Missing copy','Reassess earlier loss'][v[4]]);
 assert.equal(r[3].headline,['Delivery unknown','Deadline met','Deadline missed','Deadline at risk','Paid late'][v[3]]);
 assert.equal(r[5].flag,v[5]>=2);
 assert.equal(r[5].headline,['Authority unresolved','Approval supported','Approval disputed','Deception reported','Additional approval needed'][v[5]]);
 for(let i=0;i<lenses.length;i++){
  const w=Array(lenses.length).fill(0);w[i]=v[i];
  assert.deepEqual(r[i],interpret(w)[i]);
  assert(r[i].reason.length>45);
 }
}
(async()=>{
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--disable-background-networking','--no-first-run','--disable-crashpad-for-testing']});
try{
 const page=await browser.newPage({viewport:{width:1380,height:940},offline:true});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())});
 await page.goto(pathToFileURL(path.resolve('Review.html')).href);
 const out=process.argv[2];
 if(out)await page.screenshot({path:path.join(out,'wide.png')});
 const localSheets=['Decision-sheet.pdf','Household-guide.pdf','Custody-worksheet.pdf','Verification-calendar.pdf'];
 assert.equal(await page.locator('a[download]').count(),localSheets.length);
 for(const [position,filename] of localSheets.entries()){
  const fileLink=page.locator('#print-guides a').nth(position);
  assert.equal(await fileLink.getAttribute('download'),filename);
  const data=await fileLink.getAttribute('href');
  const expected=fs.readFileSync(filename);
  assert(data.startsWith('data:application/pdf;base64,'));
  assert.deepEqual(Buffer.from(data.split(',')[1],'base64'),expected);
  const pending=page.waitForEvent('download',{timeout:5000});
  if(position===1)await fileLink.press('Enter');else await fileLink.click();
  const download=await pending;
  assert.equal(download.suggestedFilename(),filename);
  assert.equal(await download.failure(),null);
  assert.deepEqual(fs.readFileSync(await download.path()),expected);
  await download.delete();
 }
 await page.evaluate(()=>scrollTo(0,0));
 console.log('Four PDF downloads matched the original files byte for byte offline.');
 const links=await page.locator('a:not([download])').evaluateAll(as=>as.map(a=>a.getAttribute('href')));
 for(const link of links)if(link.startsWith('#')&&link.length>1)assert.equal(await page.locator(link).count(),1,link);else assert(link==='#'||link.startsWith('https:'));
 for(const width of [390,1380]){
  await page.setViewportSize({width,height:900});
  for(const [i,expected] of ['What should I do when an alert arrives?','Provider milestones in 2027'].entries()){
   const jump=page.locator('.shortcuts a').nth(i);
   if(width===390)await jump.click();else await jump.press('Enter');
   assert.equal(await page.locator('details[open] article h2:focus').textContent({timeout:2600}),expected);
  }
  const milestones=page.locator('#part-watch-4 + .table tbody tr');
  assert.deepEqual(await milestones.locator('td:first-child').allTextContents(),
    ['15 January','19 January','31 January','February','10 February','23 February','End of February',
     '1 March','15 March','During March','31 March','First quarter','By the end of June','First half of 2027']);
  assert.equal(await milestones.locator('td:nth-child(2) a').count(),16);
  await page.locator('#library>p a[href="#sources"]').press('Enter');
  const menu=page.locator('#topics-sources a');
  assert.equal(await menu.count(),8);
  const seen=new Set();
  for(let i=0;i<8;i++){
   const a=menu.nth(i);
   assert(await a.isVisible());
   const h=await a.getAttribute('href');
   if(width===390)await a.click();else await a.press('Enter');
   assert(await page.locator(h+':focus').count());
   const adjacent=i<7?' + .topic-paths + .table':' + .table';
   const rows=page.locator(h+adjacent+' tbody tr');
   assert(await rows.count()>=4);
   if(i<7){
    for(const row of await rows.all()){
     const name=await row.locator('td').first().textContent();
     assert(!seen.has(name));seen.add(name);
     assert((await row.locator('.passage-link').count())>0,name);
    }
   }else assert.equal(await rows.count(),6);
   if(i===1)await page.locator('#sources .chapter-menu button').press('Enter');
   await page.locator(h+adjacent+' + .topic-return').press('Enter');
   assert(await page.locator('#sources summary:focus').count());
   assert(await a.isVisible());
  }
  assert(seen.size>=51);
  if(out)await page.screenshot({path:path.join(out,'register'+width+'.png')});
 }
 console.log('Seven evidence topics and source list reachable by pointer and keyboard, including return from a collapsed menu.');
 {
  const toggle=page.locator('#show-exercises'),menu=page.locator('#exercises');
  for(const width of [390,1380]){
   await page.setViewportSize({width,height:830});
   const go=async el=>width===390?el.click({timeout:2200}):el.press('Enter',{timeout:2200});
   await go(toggle);
   assert.equal(await toggle.getAttribute('aria-expanded'),'true');
   assert.equal(await menu.locator('a').count(),13);
   const ids=['exercise','time','rollout','renewal','handover','liquidity','backlog','compare','mix','overlap','privacy-scale','updates','publication'];
   for(const key of ids){
    const a=page.locator('#open-'+key);
    const panel=page.locator('#'+key);
    await panel.evaluate(el=>{const chapter=el.closest('details');if(chapter)chapter.open=false});
    await go(a);
    const back=page.locator('.exercise-intro .case-return');
    assert(await panel.isVisible(),key);
    assert(await back.evaluate(el=>el===document.activeElement&&el.getBoundingClientRect().top>=0&&el.getBoundingClientRect().bottom<innerHeight));
    assert.equal(await back.getAttribute('href'),'#open-'+key);
    assert(await panel.evaluate(el=>el.previousElementSibling.matches('.exercise-intro')&&el.previousElementSibling.scrollWidth<=el.previousElementSibling.clientWidth+1));
    if(key==='handover')await go(panel.getByRole('button',{name:'Separate gaps'}));
    if(key==='renewal')await go(panel.getByRole('button',{name:'Refund later'}));
    await go(back);
    assert(await a.evaluate(el=>el===document.activeElement&&el.getBoundingClientRect().top>=0&&el.getBoundingClientRect().bottom<innerHeight));
    if(key==='handover'){
     await go(a);
     const total=panel.locator('.hd-summary strong');
     assert.match(await total.textContent(),/^11 of 30/);
     for(const [name,n] of [['11-day gap',19],['Same-day switch',30],['Early start',30],['Gaps overlap',16]]){
      await go(panel.getByRole('button',{name,exact:true}));
      assert.equal(await panel.locator('.hd-lane').nth(2).locator('i.hd-on').count(),n);
      assert((await total.textContent()).startsWith(n+' of 30 days'));
      if(name==='Early start')assert.equal(await panel.locator('.hd-dual').count(),9);
     }
     const text=panel.locator('.hd-summary');
     assert.match(await text.textContent(),/Apr 12–14/);
     await panel.locator('#hd-0').selectOption('9');
     assert.match(await text.textContent(),/Apr 7–8 and Apr 12–14/);
     assert.equal(await panel.locator('button[aria-pressed="true"]').count(),0);
     await panel.locator('#hd-0').selectOption('1');
     await panel.locator('#hd-1').selectOption('31');
     assert.match(await text.textContent(),/^0 of 30.*No instruction/);
     await go(panel.getByRole('button',{name:'Gaps overlap'}));
     await go(back);
    }
    if(key==='renewal'){
     assert(await panel.locator('#rn-late').isChecked());
     await go(a);
     assert(await panel.locator('#rn-late').isChecked());
     await go(panel.getByRole('button',{name:'Original terms'}));
     await go(back);
    }
   }
   await page.keyboard.press('Escape');
   assert(await menu.isHidden());
   assert(await toggle.evaluate(el=>el===document.activeElement));
  }
  console.log('All thirteen exercise routes and return links worked at both widths, retaining edited terms.');
 }
 await page.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 const findings=page.locator('article a.passage-link');
 assert(await page.locator('#sources .passage-link').count()>=60);
 assert(await page.locator('#brief .passage-link').count()>=3);
 const count=await findings.count();
 assert(count>=63);
 for(let i=0;i<count;i++){
  const a=findings.nth(i);
  const id=await a.getAttribute('id');
  const hash=await a.getAttribute('href');
  await a.press('Enter');
  assert(await page.evaluate(h=>location.hash===h&&document.activeElement.id===h.slice(1)&&document.activeElement.matches('h2,h3'),hash),hash);
  const back=page.locator('.case-return');
  assert.equal(await back.getAttribute('href'),'#'+id);
  if(await a.evaluate(x=>!!x.closest('#brief')))assert((await back.textContent()).includes('the briefing'));
  await back.press('Enter');
  assert(await page.evaluate(k=>location.hash==='#'+k&&document.activeElement.id===k,id),id);
 }
 console.log(count+' evidence links reached a specific passage and returned to the original entry by keyboard.');
 await page.goto(pathToFileURL(path.resolve('Review.html')).href);
 const routes=Array.from({length:7},(_,i)=>'part-sources-'+(i+1));
 const topics=['Forecasts and public signals','Technology and the cost of transition','Payments and market stress','Custody, trading and recovery','Health, privacy and sensitive records','Law, insurance and claims','Public trust and access'];
 assert.equal(await page.locator('figure a').count(),routes.length);
 for(const [i,id] of routes.entries()){
  const target=page.locator('#'+id);
  const link=page.locator('figure a').nth(i);
  assert.equal(await link.getAttribute('href'),'#'+id);
  await link.press('Enter');
  await page.waitForFunction(key=>{
   const t=document.getElementById(key);
   return location.hash==='#'+key&&t.closest('details').open&&document.activeElement===(t.tagName==='DETAILS'?t.querySelector('summary'):t);
  },id,{timeout:3000}).catch(async error=>{
   console.error('Expected keyboard route',id,'observed',await page.evaluate(()=>[location.hash,document.activeElement.tagName,document.activeElement.id]));
   throw error;
  });
  assert.equal(await target.textContent(),topics[i]);
  const further=page.locator('#'+id+' + .topic-paths a');
  assert.equal(await further.count(),3);
  await further.first().press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'direction-'+(i+1));
  for(const j of [1,2]){
    await link.press('Enter');
    const destination=await further.nth(j).getAttribute('href');
    await further.nth(j).press('Enter');
    assert(await page.evaluate(h=>location.hash===h&&document.querySelector(h).closest('details').open&&document.querySelector(h).contains(document.activeElement),destination));
  }
  await target.evaluate(t=>t.closest('details').open=false);
 }
 // Rapid keyboard navigation must not send focus back to the preceding section.
 for(let round=0;round<4;round++){
  for(const id of routes.slice(4)){
   await page.locator('figure a[href="#'+id+'"]').focus();
   await page.keyboard.press('Enter');
   await page.waitForFunction(key=>{
    const t=document.getElementById(key);
    return location.hash==='#'+key&&t.matches('[data-current]')&&t.contains(document.activeElement);
   },id,{timeout:3000});
   await page.locator('#'+id).evaluate(t=>t.closest('details').open=false);
  }
 }
 await page.goBack();await page.waitForSelector('#part-sources-6[data-current]:focus',{timeout:3000});
 await page.goForward();await page.waitForSelector('#part-sources-7[data-current]:focus',{timeout:3000});
 await page.evaluate(()=>{location.hash='overview'});
 // The gap between a label and its arrow must not swallow a tap at the centre of a link.
 for(const width of [320,375,390,768,970,1400]){
  await page.setViewportSize({width,height:844});
  const missed=await page.locator('figure a').evaluateAll(links=>{
   links[0].closest('svg').scrollIntoView({block:'center'});
   return links.filter(link=>{
    const {x,y,width,height}=link.getBoundingClientRect();
    return document.elementFromPoint(x+width/2,y+height/2)?.closest('a')!==link;
   }).map(link=>link.id);
  });
  assert.deepEqual(missed,[],'Missed centres at '+width+' pixels');
 }
 await page.setViewportSize({width:390,height:844});
 for(const [i,id] of routes.entries()){
  await page.locator('figure a path').nth(i).click({timeout:2000});
  await page.waitForFunction(key=>location.hash==='#'+key&&document.getElementById(key).closest('details').open,id,{timeout:3000});
  await page.locator('#'+id).evaluate(t=>t.closest('details').open=false);
 }
 await page.setViewportSize({width:1380,height:940});
 await page.locator('#direction-1').click();
 await page.locator('#part-sources-1 + .topic-paths a[href="#forecast"]').click();
 await page.waitForSelector('#forecast[open]');
 assert.deepEqual(await page.locator('.fpair strong').allTextContents(),['13–29%','5–15%','32–54%','28–49%','59–81%','51–70%']);
 assert.match(await page.locator('.fread').textContent(),/2035.*15 years.*10 years.*fell/);
 await page.locator('#fixed-span').click();
 assert.match(await page.locator('.fread').textContent(),/10 years.*2030.*2035.*rose/);
 assert.deepEqual(await page.locator('.fpair strong').allTextContents(),['3–9%','5–15%','13–29%','28–49%','32–54%','51–70%','59–81%','69–86%']);
 await page.locator('#fixed-date').click();
 assert.deepEqual(await page.locator('.fpair h4').allTextContents(),['Around 2030','Around 2035','Around 2040']);
 const rawTable=page.locator('#forecast details.original-table');
 const rawSummary=rawTable.locator('summary');
 for(const [i,active] of [false,true,false].entries()){
  assert.equal(await rawTable.locator('table').isVisible(),active);
  assert.equal(await rawSummary.evaluate(el=>getComputedStyle(el,'::after').content),JSON.stringify(active?'−':'+'));
  if(i<2)await rawSummary.press('Enter');
 }
 // Enumerate every possible overlap from the 24-agency margins.
 const feasible=[];
 for(let b=0;b<=24;b++)for(let p=0;p<=24;p++)for(let t=0;t<=24;t++){
  if(b+p===11&&b+t===16&&b+p+t<=24)feasible.push([b,p,t,24-b-p-t]);
 }
 const slider=page.locator('#over-slider');
 // The technology arrow can already have expanded this chapter.
 if(!await page.locator('#readiness').evaluate(chapter=>chapter.open))
  await page.locator('#readiness>summary').click();
 assert(await slider.isVisible(),'The overlap control must be visible to accept keyboard input');
 assert.equal(await slider.getAttribute('min'),String(feasible[0][0]));
 assert.equal(await slider.getAttribute('max'),String(feasible.at(-1)[0]));
 await slider.press('Home');
 for(const [i,counts] of feasible.entries()){
  if(i)await slider.press('ArrowRight');
  const letters=await page.locator('#over-tiles b').allTextContents();
  assert.equal(letters.length,24);
  assert.deepEqual(['B','P','T','–'].map(l=>letters.filter(x=>x===l).length),counts);
  assert.equal(await page.locator('#over-count').textContent(),String(counts[0]));
  assert((await page.locator('#over-text strong').textContent()).startsWith(String(24-counts[3])+' of 24'));
 }
 await slider.press('Home');
 console.log('All nine feasible agency overlaps preserved both GAO counts.');
 const search=page.locator('#research-query');
 for(const query of ['insuranCE','same calendar','2035','health','budget','backlog','Faster Payments']){
  await search.fill(query);
  const found=await page.locator('#research-results a').evaluateAll(as=>as.map(a=>a.hash));
  assert(found.length>0,query);
  for(const id of found)assert.equal(await page.locator(id).count(),1,id);
 }
 if(out){
  await page.setViewportSize({width:390,height:850});
  await search.fill('insurance');
  await page.locator('#research-search').screenshot({path:path.join(out,'query.png')});
  await page.setViewportSize({width:1380,height:940});
 }
 for(const [query,phrase] of [['change just the replacement price','change just the replacement price'],['how long did insurance','how long did insurance'],['single remaining','same headline limit'],['12-hour promise','12-hour promise'],['$29 million difference','$29 million difference'],['1414960000','same date'],['conditional funding comparison','conditional funding comparison'],['exercise actually produce','exercise actually produce']]){
  await search.fill(query);
  const first=page.locator('#research-results a').first();
  assert((await first.textContent({timeout:1500})).toLowerCase().includes(phrase),query);
  const dest=await first.getAttribute('href');
  await search.press('Enter');await page.waitForSelector(dest+'[data-current]:focus',{timeout:3000});
  assert.equal(await page.evaluate(()=>location.hash),dest);
 }
 for(const width of [390,1380]){
   await page.setViewportSize({width,height:850});
   const menu=page.locator('#claims .chapter-menu'),toggle=menu.locator('button');
   await toggle.click();
   assert.equal(await menu.locator('nav a').count(),await page.locator('#claims article>h2,#claims article>h3').count());
   await menu.locator('nav a').first().press('Escape');
   assert.equal(await toggle.getAttribute('aria-expanded'),'false');
   assert(await toggle.evaluate(x=>x===document.activeElement));
   await toggle.press('Enter');
   if(out)await menu.screenshot({path:path.join(out,'sections'+width+'.png')});
   await menu.locator('a[href="#insurance"]').click();
   await page.waitForSelector('#insurance[data-current]:focus',{timeout:3000});
   await toggle.click();
 }
 {
  const toggle=page.locator('#findings-only');
  await toggle.check();
  const register=page.locator('#sources tbody tr');
  const expected=await register.count();
  const count=await page.locator('#sources tbody tr').evaluateAll(rows=>rows.filter(r=>r.closest('table').querySelector('th').textContent==='Judgment').length);
  assert(count>=100&&expected-count===6);
  assert.equal(await page.locator('#register-size').textContent(),'('+count+' findings, 6 starting sources)');
  const failures=await register.evaluateAll(rows=>{
   const field=document.querySelector('#research-query'),errors=[];
   for(const row of rows){
    const query=row.cells[0].textContent.trim().slice(0,95);
    field.value=query;field.dispatchEvent(new Event('input',{bubbles:true}));
    const link=document.querySelector('#research-results a[href="#'+row.id+'"]');
    if(!row.id||!link||link.textContent!==row.cells[0].textContent.trim()){errors.push(query);continue}
    link.click();
    if(document.activeElement!==row||!row.hasAttribute('data-current')||!row.getClientRects().length)errors.push(query);
   }
   return errors;
  });
  assert.deepEqual(failures,[]);
  for(const width of [390,1380]){
   await page.setViewportSize({width,height:825});
   for (const [query,match] of [['Medibank','A later announcement'],['Georgia paper','Two reviews'],['99000','Two banks'],['2035','The rolling ten-year forecast']]){
    await search.fill(query);
    const item=page.locator('#research-results a').first();
    assert((await item.textContent()).includes(match));
    const dest=await item.getAttribute('href');
    if(width<500)await item.click();else await search.press('Enter');
    await page.waitForSelector(dest+'[data-current]:focus',{timeout:2200});
    assert(await page.locator(dest).evaluate(r=>r.scrollWidth<=r.clientWidth+1));
    await page.keyboard.press('Escape');
    assert(await search.evaluate(el=>el===document.activeElement));
   }
   await search.fill('Medibank deletion');
   assert.equal(await page.locator('#research-results a').count(),0);
   assert((await page.locator('#research-count').textContent()).includes('No single register'));
  }
  await toggle.uncheck();
  console.log(expected+' register entries searched, opened and focused. No match spanning unrelated rows.');
 }
 await search.fill('<no such phrase>');
 assert((await page.locator('#research-count').textContent()).includes('No matching'));
 await page.locator('#research-clear').click();assert.equal(await search.inputValue(),'');
 const list=JSON.parse(fs.readFileSync('evidence/sources.json'));
 assert.equal(await page.locator('#entries .entry>a').count(),list.length);
 assert.deepEqual(new Set(await page.locator('#entries .entry>a').evaluateAll(as=>as.map(a=>a.getAttribute('href')))),new Set(await page.locator('article a[href^="https:"]').evaluateAll(as=>as.map(a=>a.getAttribute('href')))));
 assert(await page.locator('.entry').evaluateAll(rows=>rows.every(row=>{
  const refs=[...row.querySelectorAll('.references a')];
  const url=row.querySelector('a').getAttribute('href');
  return refs.length>0&&refs.every(ref=>document.querySelector(ref.hash)?.getAttribute('href')===url);
 })));
 const crossRefs=await page.evaluate(()=>{
  const refs=[...document.querySelectorAll('#entries .references a')];
  const citations=[...document.querySelectorAll('article a[href^="https:"]')];
  return {links:refs.length,cites:citations.length,correct:citations.every(a=>{
   const ref=document.getElementById('source-'+a.id);
   return ref?.hash==='#'+a.id&&ref.getAttribute('aria-label').includes(a.textContent.trim());
  })};
 });
 assert.equal(crossRefs.links,crossRefs.cites);
 assert(crossRefs.correct);
 console.log(crossRefs.cites+' citation links, including repeated references to the same publication, point to the exact passage.');
 await page.locator('.references a').first().click();
 await page.waitForSelector('article a[id][data-current]:focus',{timeout:3000});
 assert(await page.evaluate(()=>location.hash==='#'+document.activeElement.id));
 await page.locator('#find').fill('GRI 2025 panel');assert.equal(await page.locator('.entry').count(),3);
 await page.locator('#entries button').first().click();assert.equal(await page.locator('.entry').count(),3);
 await page.locator('#clear').click();
 for(const width of [390,1380]){
  await page.setViewportSize({width,height:825});
  const followAndReturn=async (link,label)=>{
   const [id,dest]=await link.evaluate(a=>[a.id,a.hash]);
   const activate=async el=>width===390?el.click():el.press('Enter');
   await activate(link);
   await page.waitForSelector(dest+'[data-current]',{timeout:2000});
   const back=page.locator('.case-return.'+label);
   assert.equal(await back.getAttribute('href',{timeout:2000}),'#'+id);
   await activate(back);
   assert(await link.evaluate(a=>a===document.activeElement&&a.matches('[data-current]')&&a.getBoundingClientRect().top>=0&&a.getBoundingClientRect().bottom<=innerHeight));
   assert.equal(await page.locator('.case-return').count(),0);
  };
  const byGuide=JSON.parse(fs.readFileSync('evidence/guide-index.json','utf-8'));
  const guides=page.locator('#print-source');
  assert.equal(await guides.locator('option').count(),5);
  for(const [file,refs] of Object.entries(byGuide)){
   await guides.selectOption(file);
   const urls=[...new Set(refs.map(r=>r.url))];
   assert.deepEqual(await page.locator('.entry>a').evaluateAll(ls=>ls.map(a=>a.getAttribute('href'))),urls);
   assert.deepEqual(await page.locator('.printed-citation').allTextContents(),urls.map(url=>refs.filter(r=>r.url===url).map(x=>x.label).join('  /  ')));
  }
  await guides.selectOption('Verification-calendar.pdf');
  await page.locator('#find').fill('19 January Coinbase');
  assert.equal(await page.locator('.entry').count(),1);
  await followAndReturn(page.locator('.entry .references a').first(),'to-sources');
  assert.equal(await guides.inputValue(),'Verification-calendar.pdf');
  await page.locator('#clear').click();
  assert.equal(await guides.inputValue(),'');
  await search.fill('insurance');
  await followAndReturn(page.locator('#research-results a').last(),'to-results');
  assert.equal(await search.inputValue(),'insurance');
  await page.locator('#findings-only').check();
  await search.fill('Marriott');
  await followAndReturn(page.locator('#research-results a').first(),'to-results');
  assert(await page.locator('#findings-only').isChecked());
  await page.locator('#findings-only').uncheck();
  await page.locator('#research-clear').click();
  const provision='§1005.11(c)–(d)';
  await page.locator('#find').fill(provision);
  assert.equal(await page.locator('.entry').count(),1);
  const repeat=page.locator('.references a').filter({hasText:provision});
  assert.equal(await repeat.count(),1);
  await followAndReturn(repeat,'to-sources');
  assert.equal(await page.locator('#find').inputValue(),provision);
  await page.locator('#find').fill('Starwood');
  await page.locator('#entries button').first().click();
  const shown=await page.locator('#matches').textContent();
  assert(shown.includes('Starwood'));
  await followAndReturn(page.locator('.references a').last(),'to-sources');
  assert.equal(await page.locator('#matches').textContent(),shown);
  await page.locator('#clear').click();
  await page.locator('#find').fill('insurance');
  await followAndReturn(page.locator('.references a').last(),'to-sources');
  assert.equal(await page.locator('#find').inputValue(),'insurance');
  await page.locator('#clear').click();
 }
 const types=JSON.parse(fs.readFileSync('evidence/categories.json'));
 assert.equal(await page.locator('#kind option').count(),1+Object.keys(types).length);
 for (const [name,kinds] of Object.entries(types)){
   await page.locator('#kind').selectOption(name);
   assert.deepEqual(await page.locator('.entry>a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),list.filter(x=>kinds.includes(x.kind)).map(x=>x.url));
 }
 await page.locator('#clear').click();
 for(const topic of ['IBIT','SVB and USDC 2023','USDT redemption','Audit evidence']){
   await page.getByRole('button',{name:'Show all links for '+topic,exact:true}).first().click({timeout:2000});
   const tagged=list.filter(x=>x.family===topic||x.also?.includes(topic));
   assert.deepEqual(await page.locator('.entry>a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),tagged.map(x=>x.url));
   await page.locator('#clear').click();
 }
 await page.locator('#find').fill('USDT Tether minimum');
 assert((await page.locator('.entry').count())>=2);
 await page.locator('#clear').click();
 await page.locator('#kind').selectOption('Filing');
 assert.equal(await page.locator('.entry').count(),list.filter(r=>r.kind==='Filing').length);
 await page.locator('#find').fill('thisshouldnotbeintheindex');assert.equal(await page.locator('.entry').count(),0);
 await page.locator('#clear').click();assert.equal(await page.locator('.entry').count(),list.length);
 // Every option must reach the intended passage and return to its own field.
 const chapters=[
  ['decisions','decisions','scope','decisions'],['recovery','recovery','cases','cases'],
  ['confirmation','recoveries','recoveries'],['recovery','approval','cases','recovery','recovery'],
  ['lifetimes','harm','harm','harm','reporting'],['lifetimes','approval','confirmation','approval','approval']
 ];
 for(const [i,expected] of chapters.entries()){
  assert.equal(expected.length,lenses[i][2].length);
  for(const [j,id] of expected.entries()){
   const dropdown=page.locator('#s'+i), jump=page.locator('.case-reading').nth(i);
   await dropdown.selectOption(String(j));
   const question=await page.locator('#question').textContent();
   const target=await jump.getAttribute('href');
   assert.equal(await page.locator('#'+id+' h2'+target).count(),1,target);
   await jump.press('Enter');
   await page.waitForSelector(target+'[data-current]:focus',{timeout:1600});
   const back=page.locator('.case-return');
   assert.equal(await back.getAttribute('href',{timeout:1200}),'#s'+i);
   await back.press('Enter');
   await page.waitForSelector('#s'+i+':focus',{timeout:1600});
   assert.equal(await dropdown.inputValue(),String(j));
   assert.equal(await page.locator('#question').textContent(),question);
   assert.equal(await back.count(),0);
  }
 }
 console.log('26 scenario links reached the relevant chapter and returned with unchanged observations.');
 for(const [name,values] of examples){
  await page.getByRole('button',{name,exact:true}).click();
  assert.deepEqual(await page.locator('.finding h3').allTextContents(),interpret(values).map(x=>x.headline));
  assert.equal(await page.locator('#presets [aria-pressed=true]').count(),1);
 }
 {
  const failures=await page.evaluate(data=>{
   const errors=[],one=s=>document.querySelector(s),many=s=>Array.from(document.querySelectorAll(s));
   const hit=i=>many('#presets button')[i].click();
   const allFacts=many('#rows select').map(s=>Array.from(s.options,o=>o.textContent));
   const facts=vs=>vs.map((v,i)=>allFacts[i][v]);
   for(const [i,[old,v]] of data.entries()){
    hit(i);one('#hold-case').click();
    for(const [j,[now,w]] of data.entries()){
     hit(j);
     const changed=w.flatMap((k,z)=>v[z]===k?[]:[z]);
     const original=facts(v),current=facts(w);
     const rows=many('#held-differences .held-row').map(x=>Array.from(x.querySelectorAll('span'),a=>a.textContent));
     if(JSON.stringify(rows)!==JSON.stringify(changed.map(z=>[original[z],current[z]])))errors.push([i,j,'diff']);
     const kept=many('#held-same-list span').map(x=>x.textContent);
     if(JSON.stringify(kept)!==JSON.stringify(current.filter((_,z)=>v[z]===w[z])))errors.push([i,j,'kept']);
     if(one('#held-name').textContent!==old||one('#current-name').textContent!==now)errors.push([i,j,'labels']);
     if(!one('#question').textContent.includes(current.join('. ')))errors.push([i,j,'question']);
     const confirmed=w[4]!==v[4]&&[v[4],w[4]].includes(2);
     if(one('#held-warning').textContent.includes('cannot undo disclosure')!==confirmed)errors.push([i,j,'scope']);
     if(one('#held-same').hidden!==(kept.length===0))errors.push([i,j,'visibility']);
    }
    one('#clear-case').click();
    if(one('#held-name').textContent||!one('#held-view').hidden)errors.push([i,'cleared']);
   }
   return errors;
  },examples);
  assert.deepEqual(failures,[]);
  for(const width of [320,720,1380]){
   await page.setViewportSize({width,height:800});
   const select=i=>width>720?page.locator('#presets button').nth(i).press('Enter'):page.locator('#case-list').selectOption(String(i));
   const use=key=>width<720?page.locator(key).click():page.locator(key).press('Enter');
   await select(6);await use('#hold-case');await select(8);
   await use('#show-same');
   assert.equal(await page.locator('#held-same-list .held-row:visible').count(),5);
   assert((await page.locator('#held-heading').textContent()).includes('privacy'));
   assert(await page.locator('#held-view').evaluate(el=>el.clientWidth>=el.scrollWidth));
   await use('#restore-case');
   assert.equal(await page.locator('#case-list').inputValue(),'6');
   await page.locator('#s3').selectOption('2');
   await use('#hold-case');
   assert.equal(await page.locator('#held-name').textContent(),'Custom observations');
   await select(10);await use('#restore-case');
   assert.equal(await page.locator('#s3').inputValue(),'2');
   assert.equal(await page.locator('#case-jump').getAttribute('href'),'#s3');
   await use('#clear-case');
   assert(await page.locator('#hold-case:focus').count());
  }
  console.log('196 case pairs, custom observations, disclosure limits, reset and keyboard restore passed.');
 }
 for(const width of [320,366,390,411,721,791,800,901,1220]){
  await page.setViewportSize({width,height:800});
  const cut=await page.evaluate(()=>{
   const ctx=document.createElement('canvas').getContext('2d'),cut=[];
   for(const field of document.querySelectorAll('select')){
    if(!field.clientWidth)continue;
    const style=getComputedStyle(field);
    ctx.font=style.font;
    const usable=field.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)-21;
    const options=Array.from(field.options);
    if(new Set(options.map(o=>o.label)).size!==options.length)cut.push('identical labels '+field.id);
    for(const option of options){
     if(ctx.measureText(option.label).width>usable)cut.push([field.id,option.label]);
    }
   }
   return cut;
  });
  assert.deepEqual(cut,[],'Option labels at '+width+'px '+JSON.stringify(cut));
 }
 console.log('Distinct visible option labels fit nine window widths in Chrome.');
 const caseFields=[0,3,3,1,1,2,4,4,4,5,5,5,0,3];
 for(const width of [1380,720,320]){
  await page.setViewportSize({width,height:768});
  const picker=page.locator('#case-list');
  const jump=page.locator('#case-jump');
  assert.equal(await picker.isVisible(),width<=720);
  assert.equal(await page.locator('#presets').isVisible(),width>720);
  for(const [i,[label,values]] of examples.entries()){
   if(width<=720)await picker.selectOption({label});
   else await page.getByRole('button',{name:label,exact:true}).click();
   const field=caseFields[i];
   const headline=interpret(values)[field].headline;
   assert.equal(await picker.inputValue(),String(i));
   assert.equal(await jump.getAttribute('href'),'#s'+field);
   assert((await jump.textContent()).includes(headline));
   const synthesis=page.locator('#joint');
   assert.deepEqual(await synthesis.locator('p').allTextContents(),together(values).map(t=>t.label+' '+t.body));
   assert(await synthesis.evaluate(el=>el.clientWidth>=el.scrollWidth));
   const qBefore=await page.locator('#question').textContent();
   await jump.press('Enter');
   assert.equal(await page.evaluate(()=>document.activeElement.id),'s'+field);
   await page.locator('.review-together:visible').press('Enter');
   assert.equal(await page.evaluate(()=>document.activeElement.id),'joint');
   await page.keyboard.press('Tab');
   assert.equal(await page.evaluate(()=>document.activeElement.id),'case-jump');
   await jump.press('Enter');
   assert.equal(await page.evaluate(()=>document.activeElement.id),'s'+field);
   const returnLink=page.locator('.case-choices:visible');
   assert.equal(await returnLink.count(),1);
   await returnLink.press('Enter');
   assert.equal(await page.evaluate(()=>document.activeElement===document.querySelector('#case-list')||document.activeElement.matches('#presets [aria-pressed=true]')),true);
   assert.equal(await page.locator('#question').textContent(),qBefore);
  }
 }
 await page.locator('#s2').selectOption('2');
 assert.equal(await page.locator('#case-list').inputValue(),'');
 assert.equal(await page.locator('#case-jump').getAttribute('href'),'#s2');
 await page.locator('#case-list').selectOption('7');
 await page.locator('#case-jump').press('Enter');
 await page.locator('#rows .case-reading').nth(4).press('Enter');
 await page.locator('.case-return').press('Enter');
 assert.equal(await page.evaluate(()=>document.activeElement.id),'s4');
 await page.locator('.case-choices:visible').press('Enter');
 assert.equal(await page.evaluate(()=>document.activeElement.id),'case-list');
 await page.setViewportSize({width:1380,height:940});
 assert.equal(await page.locator('#presets [aria-pressed=true]').textContent(),'Archive warning');
 console.log('All fourteen scenario shortcuts and keyboard return paths matched on desktop, tablet and phone.');
 let archiveControl;
 for(const [name,value,expected] of [['Missing archive','3','Missing copy'],['Archive warning','4','Reassess earlier loss'],['Records exposed','2','Disclosure observed']]){
  await page.getByRole('button',{name,exact:true}).click();
  assert.equal(await page.locator('#s4').inputValue(),value);
  assert.equal(await page.locator('.finding h3').nth(4).textContent(),expected);
  const others=(await page.locator('.finding').allTextContents()).filter((x,i)=>i!==4);
  if(archiveControl)assert.deepEqual(others,archiveControl);
  archiveControl=others;
  if(value==='4'){
    assert.match(await page.locator('.finding').nth(4).textContent(),/remains unconfirmed/);
    assert.match(await page.locator('#question').textContent(),/Earlier safeguard now in doubt/);
  }
 }
 await page.getByRole('button',{name:'Deadline approaching',exact:true}).click();
 const unpaid=await page.locator('.finding').allTextContents();
 assert.match(unpaid[3],/Deadline at risk.*No deadline has passed/);
 assert.match(await page.locator('#question').textContent(),/Upcoming deadline at risk/);
 await page.getByRole('button',{name:'Paid after the cutoff',exact:true}).click();
 const paid=await page.locator('.finding').allTextContents();
 assert.match(paid[3],/Paid late.*duplicate payments/);
 assert.match(await page.locator('#question').textContent(),/Payee confirms full late receipt/);
 for(const i of [0,1,2,4,5])assert.equal(unpaid[i],paid[i]);
 assert.equal(await page.locator('#s3').inputValue(),'4');
 await page.getByRole('button',{name:'Disputed signature',exact:true}).click();
 const before=await page.locator('.finding').allTextContents();
 await page.getByRole('button',{name:'Approval limit',exact:true}).click();
 assert.deepEqual((await page.locator('.finding').allTextContents()).slice(0,5),before.slice(0,5));
 assert.equal(await page.locator('.finding h3').last().textContent(),'Additional approval needed');
 assert.match(await page.locator('#question').textContent(),/Signer exceeded individual limit/);
 await page.locator('#s5').selectOption('1');
 assert.deepEqual((await page.locator('.finding').allTextContents()).slice(0,5),before.slice(0,5));
 assert.equal(await page.locator('.finding h3').last().textContent(),'Approval supported');
 assert((await page.locator('#question').textContent()).includes('Independent records support approval'));
 await page.locator('#s3').selectOption('2');assert.equal(await page.locator('.finding h3').nth(3).textContent(),'Deadline missed');
 assert.equal(await page.locator('#presets [aria-pressed=true]').count(),0);
 await page.locator('#s1').selectOption('2');
 await page.locator('#s2').selectOption('2');
 await page.locator('#s4').selectOption('4');
 await page.locator('#s5').selectOption('2');
 assert.deepEqual(await page.locator('#joint p').evaluateAll(ps=>ps.map(p=>p.dataset.check)),['deadline','gap','records','several']);
 assert.match(await page.locator('#joint').textContent(),/contested payment/);
 await page.locator('#s2').selectOption('1');
 assert.equal(await page.locator('#joint [data-check=gap]').count(),0);
 assert.equal(await page.locator('#joint [data-check=pool]').count(),1);
 console.log('Paired observations, combined warnings and return to last edit matched across presets and manual changes.');
 for(const [label,groups,bridge] of [['Long-lived records',24,0],['Short-lived records',0,0],['Event during rollout',12,18],['Late start',36,12]]){
  await page.getByRole('button',{name:label,exact:true}).click();
  const view=await page.locator('#result').textContent();
  assert(view.includes(groups+' monthly group'));
  assert(view.includes(bridge?'for '+bridge+' months':'ready by the assumed event'));
  assert.equal(await page.locator('#timepresets [aria-pressed=true]').count(),1);
  assert.equal(await page.locator('#presets [aria-pressed=true]').count(),0);
 }
 await page.locator('#time0').press('Home');assert((await page.locator('#result').textContent()).includes('for 48 months'));
 await page.locator('#time0').press('End');assert((await page.locator('#result').textContent()).includes('0 monthly groups'));
 await page.getByRole('button',{name:'Existing archive',exact:true}).click();
 const timingResult=()=>page.locator('#result').textContent();
 assert.match(await timingResult(),/95 monthly groups.*59 of the 120.*falls from 95 to 83/);
 await page.locator('#time2').press('Home');
 assert.match(await timingResult(),/83 monthly groups.*59 of the 120/);
 await page.locator('#time0').press('Home');
 assert.match(await timingResult(),/119 monthly groups.*includes 0 created.*119 of the 120.*for 24 months/);
 await page.locator('#time4').press('Home');
 assert.match(await timingResult(),/0 monthly groups/);
 assert.doesNotMatch(await timingResult(),/Past copies/);
 await page.getByRole('button',{name:'Late start',exact:true}).click();
 await page.locator('#exercise a[href="#recovery"]').click();
 await page.waitForSelector('#recovery[open]');
 assert((await page.locator('#qnotes').textContent()).includes('0 to 100'));
 const waitCounts=async()=>page.locator('.backup tbody td').allTextContents();
 assert.deepEqual(await waitCounts(),['200','200','100','100']);
 await page.locator('#q-use').press('Enter');
 assert.deepEqual(await waitCounts(),['200','100','100','0']);
 assert.equal(await page.locator('#q-continuity').inputValue(),'50');
 const qout=()=>page.locator('#review-outcome').textContent();
 assert.match(await qout(),/Short by 50 units.*138 units per hour.*at least 100 per hour/);
 assert.match(await page.locator('#review-counts').textContent(),/500 regular .*50 for checks.*550 units/);
 await page.locator('#q-meet').press('Enter');
 assert.equal(await page.locator('#q-continuity').inputValue(),'100');
 assert.match(await qout(),/Enough time.*125 units per hour/);
 await page.locator('#q-review').press('ArrowRight');
 assert.match(await qout(),/Short by 50 units.*cannot meet/);
 assert(await page.locator('#q-meet').isHidden());
 await page.locator('#q-review').press('End');
 assert.match(await qout(),/Short by 100 units.*150 units per hour/);
 await page.locator('#q-review').press('Home');
 assert.match(await qout(),/Enough time.*100 units per hour.*at least 50 per hour/);
 await page.locator('#q-review').press('ArrowRight');
 await page.locator('#q-meet').click();
 assert.equal(await page.locator('#q-continuity').inputValue(),'67');
 assert.match(await page.locator('#review-counts').textContent(),/33.5 for checks.*499.5 units/);
 await page.locator('#q-less').click();
 assert.deepEqual(await waitCounts(),['200','102','100','2']);
 assert.equal(await page.locator('#q-continuity').inputValue(),'49');
 await page.locator('#q-capacity').press('Home');
 assert((await page.locator('#q-min').textContent()).includes('cannot clear'));
 assert(await page.locator('#q-use').isHidden());
 await page.locator('#qreset').click();
 assert.equal(await page.locator('#q-review').inputValue(),'50');
 await page.locator('#q-hours').press('Home');
 assert.match(await qout(),/Enough time.*No backup is required/);
 assert((await page.locator('#qnotes').textContent()).includes('no pause'));
 assert.deepEqual(await waitCounts(),['0','0','0','0']);
 assert(await page.locator('#q-less').isHidden());
 await page.locator('#qreset').click();
 await page.locator('#q-capacity').press('End');
 assert((await page.locator('#qnotes').textContent()).includes('600 completed'));
 await page.locator('#q-hours').press('End');
 await page.locator('#q-windowHours').press('Home');
 assert((await page.locator('#qnotes').textContent()).includes('800 to 900'));
 await page.locator('#q-continuity').press('End');
 assert((await page.locator('#qnotes').textContent()).includes('alternative handles'));
 await page.locator('#qreset').click();
 assert((await page.locator('#qnotes').textContent()).includes('150 per hour'));
 await page.locator('#exercise a[href="#spillover"]').click({timeout:2500});
 await page.waitForSelector('#liquidity',{timeout:1500});
 const cash=page.locator('#cash-summary');
 assert((await cash.textContent()).includes('12:00 · $45m'));
 assert.deepEqual(await page.locator('.cash-row b').allTextContents(),['+$5m','−$45m','$0m']);
 await page.locator('#cash-line').selectOption('30');
 for(const [extra,gap,noon,last] of [['','12:00 · $15m','−$15m','+$30m'],['0','Enough funding','+$5m','+$50m'],['720','Enough funding','+$5m','+$50m'],['840','12:00 · $15m','−$15m','+$50m']]){
  await page.locator('#cash-more').selectOption(extra);
  assert((await cash.textContent()).includes(gap));
  assert((await cash.textContent()).includes('repayment $20m'));
  assert.deepEqual((await page.locator('.cash-row b').allTextContents()).slice(1),[noon,last]);
 }
 await page.locator('#cash-reset').click();
 assert.equal(await page.locator('#cash-more').inputValue(),'');
 await page.locator('#cash-time').selectOption('570');
 await page.locator('#cash-start').selectOption('60');
 await page.locator('#cash-line').selectOption('75');
 await page.locator('#cash-more').selectOption('0');
 assert.equal(await page.locator('.cash-row b').first().textContent(),'+$205m');
 assert(await page.locator('.cash-track>div').first().evaluate(el=>el.getBoundingClientRect().right<=el.parentElement.getBoundingClientRect().right));
 await page.locator('#cash-reset').click();
 await page.locator('#cash-line').selectOption('45');
 assert((await cash.textContent()).includes('Enough funding'));
 await page.locator('#cash-time').selectOption('960');
 assert((await cash.textContent()).includes('15:00 · $30m'));
 await page.locator('#cash-start').selectOption('15');
 assert((await cash.textContent()).includes('12:00 · $45m'));
 await page.locator('#cash-reset').click();
 await page.locator('#cash-time').selectOption('570');
 assert((await cash.textContent()).includes('Peak need before credit $0m'));
 assert((await cash.textContent()).includes('repayment $20m'));
 await page.locator('#cash-reset').click();
 await page.locator('nav a').first().click();await page.waitForSelector('#brief[open]');
 await page.locator('#brief a[href="#cases"]').click();await page.waitForSelector('#cases[open]');
 await page.evaluate(()=>{document.querySelectorAll('details').forEach(d=>d.open=true)});
 {
  const example=page.locator('#renewal');
  const outcomes=await example.evaluate(panel=>{
   const b=panel.querySelector('#rn-budget'),r=panel.querySelector('#rn-refund'),d=panel.querySelector('#rn-late');
   const results=[];
   for(let budget=90;budget<=210;budget+=5)for(let refund=0;refund<=30;refund+=5)for(const delay of refund?[false,true]:[false]){
    b.value=budget;r.value=refund;d.checked=delay;
    r.dispatchEvent(new Event('input'));
    const peak=Array.from(panel.querySelectorAll('.rn-choice b'),el=>el.textContent);
    const lines=Array.from(panel.querySelectorAll('.rn-choice .rn-note'),el=>el.textContent);
    results.push({budget,refund,delay,peak,lines,result:panel.querySelector('.rn-result').textContent,disabled:d.disabled});
   }
   return results;
  });
  assert.equal(outcomes.length,325);
  const money=n=>'$'+(n*1000).toLocaleString('en-US');
  for(const {budget,refund,delay,peak,lines,result,disabled} of outcomes){
   assert.equal(disabled,!refund);
   const reserve=180+(delay?30:30-refund);
   assert.deepEqual(peak,[180,reserve,100].map(money));
   const canReserve=budget>=reserve;
   const loss=canReserve?[120,110-refund,100]:[80,null,100];
   assert.deepEqual(lines,[180,reserve,100].map((cost,i)=>cost>budget?'Short by '+money(cost-budget):budget<180?'Only affordable plan':'Largest avoidable cost '+money(loss[i])));
   const first=budget<100?'No plan':budget<180?'Only early':!canReserve?'Keep the regular slot':refund<10?'Finish early':refund===10?'Reserve capacity or finish early':'Reserve capacity.';
   assert(result.startsWith(first),[budget,refund,delay,result].join(' '));
   assert.equal(result.includes('before the refund'),delay);
   if(delay)assert(result.includes(money(210-refund)));
  }
  await example.getByRole('button',{name:'Original terms'}).click();
  console.log('Renewal cash limits, eligibility, ties and timing checked for all 325 settings.');
 }
 {
  const mix=page.locator('#mix-app');
  assert.equal(await mix.inputValue(),'2400');
  const grid=await mix.evaluate(el=>Array.from({length:117},(_,i)=>{
   el.value=String(100+25*i);el.dispatchEvent(new Event('input',{bubbles:true}));
   return [el.getAttribute('aria-valuetext'),Array.from(document.querySelectorAll('.mx-row b'),e=>e.textContent),
    document.querySelectorAll('.mx-count')[1].textContent,document.querySelector('.mx-result').textContent];
  }));
  const us=n=>n.toLocaleString('en-US');
  for (let i=0;i<grid.length;i++){
   const count=100+i*25,all=count+600,gaps=count/25*3+312;
   const [aria,bars,label,result]=grid[i];
   assert.equal(aria,us(count)+' app transfers');
   assert.deepEqual(bars,['66.0%',(100*(all-gaps)/all).toFixed(1)+'%','64.0%']);
   assert.equal(label,us(all-gaps)+' of '+us(all)+' confirmed');
   assert(result.includes(gaps+' transfers lack confirmation'));
   assert(result.includes(Math.abs(gaps-340)+(gaps>340?' more':' fewer')));
   assert(result.includes(count>=500?'rises above':'falls below'));
  }
  console.log('All 117 app volumes checked against missing counts and constant weights.');
 }
 {
  const life=page.locator('#ro-life');
  assert.equal(await life.inputValue(),'36');
  const observed=await life.evaluate(el=>Array.from({length:60},(_,i)=>{
   el.value=String(i+1);el.dispatchEvent(new Event('input',{bubbles:true}));
   return [el.getAttribute('aria-valuetext'),Array.from(document.querySelectorAll('.ro-heading span'),s=>s.textContent),Array.from(document.querySelectorAll('.ro-details span'),s=>s.textContent),document.querySelector('.ro-outcome').textContent];
  }));
  const fmt=n=>n.toLocaleString('en-US');
  for(let i=1;i<=60;i++){
   const rows=[[6,18],[18,6]].map(([a,b])=>{
    let large=0,small=0;
    for(let m=0;m<24;m++){
     if(m<a && m+i>24)large+=900;
     if(m<b && m+60>24)small+=100;
    }
    return [large,small];
   });
   const totals=rows.map(([a,b])=>a+b);
   assert.deepEqual(observed[i-1],[i+(i===1?' month':' months'),totals.map(fmt),rows.flatMap(([a,b])=>['A · '+fmt(a),'B · '+fmt(b)]),'Moving '+(i<=8?'B':'A')+' first leaves '+fmt(Math.abs(totals[0]-totals[1]))+' fewer records in this count.']);
  }
  console.log('Both rollout orders checked across all 60 record lifetimes.');
 }
 {
  const slider=page.locator('#co-date');
  assert.equal(await slider.inputValue(),'41');
  const stub=page.locator('#publication');
  const seen=stub.locator('.co-state');
  const rows=await page.locator('#publication').evaluate(el=>Array.from(el.previousElementSibling.querySelectorAll('tbody tr'),row=>Array.from(row.cells,c=>c.textContent)));
  assert.deepEqual(rows,[['3 Feb','24 Feb','21'],['10 Feb','3 Mar','21'],['17 Feb','8 Mar','19'],['24 Feb','10 Mar','14'],['3 Mar','14 Mar','11'],['10 Mar','16 Mar','6'],['17 Mar','21 Mar','4']]);
  const daily=await slider.evaluate(el=>Array.from({length:47},(_,i)=>{
   el.value=String(i);el.dispatchEvent(new Event('input',{bubbles:true}));
   return [el.getAttribute('aria-valuetext'),Array.from(document.querySelectorAll('.co-grid span'),s=>s.textContent),document.querySelector('.co-state').textContent];
  }));
  const released=[21,28,33,35,39,41,46];
  const backlogs=[];
  for(const [d,[stamp,tiles,message]] of daily.entries()){
   const name=d<26?(3+d)+' Feb':(d-25)+' Mar';
   assert.equal(stamp,name+' 2023');
   const issued=released.filter(n=>n<=d).length,due=1+Math.floor(d/7);
   backlogs.push(due-issued);
   assert.deepEqual(tiles,[...Array(issued).fill('Issued'),...Array(due-issued).fill('Late'),...Array(7-due).fill('Later')]);
   assert(message.startsWith(name+' · '+(due===issued?'All '+due:issued+' of '+due)));
   for(const [i,r] of rows.slice(0,due).entries())if(i>=issued)assert(message.includes(r[0]));
  }
  assert.deepEqual([Math.max(...backlogs),backlogs[21],backlogs[41],backlogs[42],backlogs[46]],[3,3,0,1,0]);
  assert(await stub.locator('.co-controls button').last().isDisabled());
  await slider.press('Home');assert(await stub.locator('.co-controls button').first().isDisabled());
  for(const [label,index] of [['24 Feb',21],['21 Mar',46],['17 Mar',42],['16 Mar',41]]){
   await stub.getByRole('button',{name:label}).press('Enter');assert.equal(await slider.inputValue(),String(index));
  }
  await stub.locator('.co-controls button').last().click();assert.match(await seen.textContent(),/missing report was due on 17 Mar/);
  await slider.press('ArrowLeft');assert.match(await seen.textContent(),/All 6 reports due had appeared/);
  console.log('Seven CFTC editions and 47 daily publication histories matched, including renewed delay on March 17.');
 }
 for (const width of [1380,800,390,320]){
  await page.setViewportSize({width,height:870});
  await page.evaluate(()=>window.scrollTo(0,0));
  assert(await page.locator('#handover').evaluate(el=>el.clientWidth>0&&el.scrollWidth<=el.clientWidth+1));
  {
   const panel=page.locator('#updates'),all=panel.locator('.nt-all');
   const dates=['13 Oct','17 Oct','20 Oct','26 Oct','7 Nov','16 Nov'];
   const codes=['1013','1017','1020','1026','1107','1116'];
   const marks=['precaution','October 14','100 policies','three customer groups','9.7 million','further publication'];
   const visible=page.locator('.nt-table tbody tr:visible');
   for(const i of [0,1,2,3,4,5,2]){
    const button=panel.getByRole('button',{name:dates[i],exact:true});
    if(width<=390)await button.click();else await button.press('Enter');
    assert.equal(await button.getAttribute('aria-pressed'),'true');
    assert.equal(await visible.count(),1);
    assert((await visible.textContent()).includes(marks[i]));
    assert((await visible.locator('a').getAttribute('href')).includes('/2022'+codes[i]+'/'));
    assert.equal(await page.locator('.nt-table + p').isVisible(),i===5);
    assert.equal(await page.locator('.nt-table + p + p').isVisible(),i===5);
    assert(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth));
   }
   const aid=await page.locator('.nt-table tbody tr').nth(4).locator('a').getAttribute('id');
   await page.locator('#entries a[href="#'+aid+'"]').press('Enter');
   assert((await visible.textContent()).includes(marks[4]));
   assert(await page.evaluate(key=>document.activeElement.id===key,aid));
   if(width===1380){
    await page.emulateMedia({media:'print'});
    assert.equal(await visible.count(),6);
    assert(await page.locator('.nt-table + p').isVisible());
    await page.emulateMedia({media:'screen'});
    assert.equal(await visible.count(),1);
   }
   assert.equal(await visible.locator('a').count(),1);
   const back=page.locator('.case-return.to-sources');
   assert.equal(await back.getAttribute('href'),'#source-'+aid);
   await back.press('Enter');
   assert(await page.evaluate(key=>document.activeElement.id==='source-'+key,aid));
   assert((await visible.textContent()).includes(marks[4]));
   await all.press('Enter');assert.equal(await visible.count(),6);
  }
  const renewal=page.locator('#renewal');
  for(const [choice,answer] of [['Refund first','Reserve capacity.'],['Refund later','Keep the regular slot.'],['Original terms','Finish early.']]){
   const b=renewal.getByRole('button',{name:choice,exact:true});
   if(width<=390)await b.click();else await b.press('Enter');
   assert.equal(await b.getAttribute('aria-pressed'),'true');
   assert((await renewal.locator('.rn-result').textContent()).startsWith(answer));
   assert(await renewal.evaluate(el=>el.clientWidth>=el.scrollWidth));
  }
  await renewal.locator('#rn-refund').press('ArrowRight');
  assert(await renewal.locator('#rn-late').isEnabled());
  await renewal.locator('#rn-refund').press('ArrowRight');
  assert((await renewal.locator('.rn-result').textContent()).includes('tied'));
  await renewal.locator('#rn-budget').press('Home');
  assert((await renewal.locator('.rn-result').textContent()).startsWith('No plan'));
  await renewal.getByRole('button',{name:'Original terms'}).press('Enter');
  const mx=page.locator('#mix');
  for(const [value,n] of [[400,.64],[500,728/1100],[2400,.80]]){
   await mx.locator('[data-value="'+value+'"]').press('Enter');
   assert.equal(await mx.locator('[aria-pressed=true]').getAttribute('data-value'),String(value));
   const displayed=await mx.locator('.mx-bar i').evaluateAll(els=>els.map(b=>b.getBoundingClientRect().width/b.parentElement.getBoundingClientRect().width));
   assert.equal(displayed.length,3);
   displayed.forEach((rate,i)=>assert(Math.abs(rate-[.66,n,.64][i])<.0002));
   assert(await mx.evaluate(el=>el.clientWidth>=el.scrollWidth));
  }
  const ro=page.locator('#rollout');
  for(const [months,expected] of [[8,[0,1800,900,600]],[9,[0,1800,1800,600]],[36,[5400,1800,16200,600]]]){
   await ro.getByRole('button',{name:months+' months',exact:true}).press('Enter');
   const sizes=await ro.locator('.ro-line').evaluateAll(els=>els.flatMap(el=>Array.from(el.children,c=>c.getBoundingClientRect().width/el.getBoundingClientRect().width)));
   const largest=Math.max(expected[0]+expected[1],expected[2]+expected[3]);
   assert.equal(sizes.length,4);
   sizes.forEach((n,i)=>assert(Math.abs(n-expected[i]/largest)<0.0002));
   assert.equal(await ro.locator('[aria-pressed=true]').textContent(),months+' months');
   assert(await ro.evaluate(el=>el.clientWidth>=el.scrollWidth));
  }
  const scale=page.locator('#privacy-scale');
  for(const [label,amounts,expected] of [['Exclude largest',[101903613,50908056],'50.0% decrease'],['Include largest',[113173613,242908056],'114.6% increase']]){
   await scale.getByRole('button',{name:label}).press('Enter');
   assert.equal(await scale.locator('[aria-pressed=true]').textContent(),label);
   assert((await scale.locator('.pv-result').textContent()).startsWith(expected));
   assert.deepEqual(await scale.locator('.pv-year span').allTextContents(),amounts.map(n=>(n/1e6).toFixed(1)+' million'));
   const observed=await scale.locator('.pv-track').evaluateAll(ts=>ts.map(el=>Array.from(el.children,b=>b.getBoundingClientRect().width/el.getBoundingClientRect().width)));
   for(const [i,[base,extra]] of observed.entries()){
    assert(Math.abs(base-[101903613,50908056][i]/250e6)<0.0002);
    assert(Math.abs(base+extra-amounts[i]/250e6)<0.0002);
   }
   assert(await scale.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  }
  await page.evaluate(()=>window.scrollTo(0,0));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width);
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const tableProblems=await page.evaluate(()=>{
   const issues=[];
   for(const selector of ['table','#sources .table']){
    const names=new Set();
    for(const el of document.querySelectorAll(selector)){
     const name=el.getAttribute('aria-label')?.trim();
     if(!name||names.has(name))issues.push('missing or repeated name '+selector+' '+name);
     names.add(name);
    }
   }
   for(const box of document.querySelectorAll('.table.narrative, .table.quantitative')){
    const label=box.getAttribute('aria-label');
    const overflow=box.scrollWidth>box.clientWidth+1;
    if(box.matches('.quantitative')){
     if((box.tabIndex===0)!==overflow || box.previousElementSibling.hidden===overflow)issues.push('scroll cue '+label);
    }else{
     if(overflow)issues.push('hidden text '+label);
     const row=box.querySelector('tbody tr');
     const titles=[...box.querySelectorAll('thead th')].map(th=>th.textContent);
     const phone=innerWidth<=720;
     if((getComputedStyle(row).display==='block')!==phone)issues.push('row '+label);
     for(const cell of box.querySelectorAll('td')){
      if(cell.dataset.label!==titles[cell.cellIndex])issues.push('missing label '+label);
      if(phone && (cell.scrollWidth>cell.clientWidth+1||getComputedStyle(cell,'::before').content==='none'))issues.push('mobile cell '+label);
     }
    }
   }
   return issues;
  });
  assert.deepEqual(tableProblems,[],'Table layout at '+width+': '+tableProblems.join(', '));
  if(out&&[1380,390].includes(width))await page.locator('#catalogue').screenshot({path:path.join(out,'index'+width+'.png')});
  if(out&&[1380,390].includes(width)){await page.locator('#time').screenshot({path:path.join(out,'time'+width+'.png')});await page.evaluate(()=>window.scrollTo(0,0))}
  if(out&&[1380,390].includes(width))await page.locator('.queuebox').screenshot({path:path.join(out,'queues'+width+'.png')});
  if(out&&[1380,390].includes(width))await page.locator('#liquidity').screenshot({path:path.join(out,'cash'+width+'.png')});
  if(out&&[1380,390].includes(width))await page.locator('#compare').screenshot({path:path.join(out,'forecast'+width+'.png')});
  if(out&&width===390){await page.screenshot({path:path.join(out,'mobile.png')})}
  if(out&&width===1380){await page.locator('#exercise').screenshot({path:path.join(out,'exercise.png')})}
 }
 assert.deepEqual(errors,[]);
 console.log('6,000 observation combinations, 14 scenario and 5 timing presets, manual edits, 4 widths, chapter search, source citations and filters, seven diagram links by keyboard and touch-width pointer, local links, offline rendering and deterministic rebuild passed.');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
