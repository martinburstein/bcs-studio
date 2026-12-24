'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{execFileSync}=require('node:child_process'),{chromium}=require('playwright-core');
process.chdir(__dirname);
require('./checks.cjs');
const docs=['Review.html','Channels.md'],prior=docs.map(f=>fs.readFileSync(f));
execFileSync(process.execPath,['build.cjs'],{stdio:'inherit'});
docs.forEach((f,i)=>assert.deepEqual(fs.readFileSync(f),prior[i]));
const routes=JSON.parse(fs.readFileSync('routes.json','utf8')),all=Object.values(routes).flatMap(g=>g.routes);
const entries=JSON.parse(fs.readFileSync('sources.json','utf8'));
const base=pathToFileURL(path.resolve('Review.html')).href;
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--disable-background-networking','--no-first-run']});
 try{
 const p=await browser.newPage({offline:true,viewport:{width:1190,height:800}});
 p.setDefaultTimeout(4000);
 const errors=[],extra=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.url().split('#')[0]!==base&&!r.url().startsWith('data:'))extra.push(r.url().slice(0,80))});
 const $=s=>p.locator(s);
 await p.goto(base);
 const review=await p.evaluate(()=>{
  const links=[...document.querySelectorAll('a[href]')],ids=[...document.querySelectorAll('[id]')].map(x=>x.id);
  return {links:links.length,ids:ids.length,unique:new Set(ids).size,missing:links.map(a=>a.getAttribute('href')).filter(h=>h.startsWith('#')&&!document.getElementById(h.slice(1)))}
 });
 assert.equal(review.unique,review.ids);
 assert.deepEqual(review.missing,[]);
 assert.equal(await $('#results>li').count(),Object.keys(entries).length);
 for(const [n,r] of Object.entries(entries))assert.equal(await $('#source-'+n+' h3 a').getAttribute('href'),r.url);
 console.log(review.links+' links checked. No missing destinations or duplicate IDs.');
 const report=await p.evaluate(()=>{
  const base=ROUTE_DATA.flatMap(g=>g.routes),errors=[];
  const members=[...document.querySelectorAll('#route-family button')];
  const select=(x)=>{
   const k=ROUTE_DATA.findIndex(g=>g.routes.some(r=>r.id===x.id));members[k].click();document.getElementById('try-'+x.id).click();
  };
  let pairs=0;
  function ok(q,x){if(q.querySelector('h3').textContent!==x.name||!q.textContent.includes(x.change)||!q.textContent.includes(x.check))errors.push(x.id)}
  const pin=byId('pin-route');
  for(const a of base){
   select(a);ok(byId('route-answer'),a);
   pin.click();
   for(const b of base){
    select(b);
    const pair=!byId('compare-routes').hidden;
    if((a.id!==b.id)!==pair)errors.push('comparison visibility');
    if(pair){
     ok(byId('compare-body').firstElementChild,a);ok(byId('compare-body').lastElementChild,b);
    }
    pairs++;
   }
   select(a);pin.click();
  }
  return {pairs,errors:errors.slice(0,8)}
 });
 assert.equal(report.pairs,all.length**2);assert.deepEqual(report.errors,[]);console.log(report.pairs+' ordered route selections matched.');
 for(const [i,g] of Object.values(routes).entries()){
  await $('#route-family button').nth(i).press('Enter');
  for(const r of g.routes){
   await $('#try-'+r.id).press('Enter');
   assert.equal(await $('#route-answer h3').innerText(),r.name);
   assert.deepEqual(await $('#route-answer .route-refs a').evaluateAll(ls=>ls.map(a=>a.hash)),r.source.map(n=>'#source-'+n));
  }
 }
 const toArticle=$('#route-answer .route-refs a').first();await toArticle.press('Enter');
 await $('#results .back-route').press('Enter');assert(await toArticle.evaluate(a=>document.activeElement===a));
 await $('#filter-channel').fill('zqwxnoresult');assert.equal(await $('#found-channel').innerText(),'0 of '+all.length);
 await $('#route-answer button').click();
 await $('#lookup').fill('Pew');assert(await $('#results li:visible').count()>=3);await $('#lookup').fill('');
 const backlink=$('#source-inr [data-go="text"]');
 await backlink.press('Enter');assert.equal(await $('#route-answer h3').innerText(),all.find(r=>r.id==='text').name);
 await $('#route-answer .back-route').press('Enter');assert(await backlink.evaluate(a=>a===document.activeElement));
 for(const [i,total] of [5,2].entries()){
  await $('#choose-log button').nth(i).click();
  for(let j=0;j<total;j++){
   await $('#post-points button').nth(j).click();
   const cards=await $('#seen p').allTextContents();assert.equal(cards[0]===cards[1],j===0||j===total-1);
   assert.equal(await $('#prev-post').isDisabled(),j===0);assert.equal(await $('#next-post').isDisabled(),j===total-1);
   if(!i&&j===2)assert.match(await $('#when-posted').innerText(),/Nov 18.*00:14/);
  }
 }
 for(const [i,nums] of [[45,15,35,5],[10,40,40,10],[71,0,0,29],[51,37,12,0]].entries()){
  await $('#apresets button').nth(i).click();
  for(const [j,n] of nums.entries())assert.equal(await $('#dots .class'+j).count(),n);
 }
 await $('#shared').press('End');assert.equal(await $('#oc').innerText(),'63');
 await $('#apresets button').first().click();
 await $('#orig').press('Home');assert(await $('#shared').isDisabled());await $('#orig').press('End');assert.equal(await $('#oc').innerText(),'80');
 for(const width of [320,375,430,760,900,1024,1280,1720]){
  await p.setViewportSize({width,height:800});
  await $('#starter button').nth(1).click();
  const overflow=await p.evaluate(()=>({w:document.documentElement.scrollWidth,d:innerWidth,off:[...document.querySelectorAll('main>*,.route-card,table,button')].filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+3).map(x=>x.id||x.textContent.slice(0,37)).slice(0,10)}));
  assert.equal(overflow.w,overflow.d,JSON.stringify(overflow));
  await $('#remove-pin').click();
 }
 if(fs.existsSync('test-more.cjs'))await require('./test-more.cjs')({p,$,assert,fs,entries,base});
 assert.deepEqual(errors,[]);assert.deepEqual(extra,[]);
 console.log('Offline browser tested at 8 widths. Keyboard, sources, interaction, notification and audience checks passed.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
