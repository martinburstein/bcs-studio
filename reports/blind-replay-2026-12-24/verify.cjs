const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright-core');
process.chdir(__dirname);
const url=pathToFileURL(path.resolve('Review.html')).href;
const packets=JSON.parse(fs.readFileSync('results/packets.json','utf8')),answers=JSON.parse(fs.readFileSync('results/key.json','utf8'));
(async()=>{
 const b=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--no-first-run','--disable-background-networking']});
 try{
 const p=await b.newPage({offline:true,acceptDownloads:true,viewport:{width:1240,height:900}});
 p.setDefaultTimeout(4500);
 const errors=[],requests=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.url()!==url&&!r.url().startsWith('blob:'))requests.push(r.url())});
 p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
 const $=s=>p.locator(s);
 await p.goto(url);
 const widthOK=async label=>assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth+1),label);
 await widthOK('home');
 await $('#more').click();await $('[data-set=first]').click();
 assert.equal(await p.evaluate(()=>new Set(run.ids.map(id=>keys[id].family)).size),3);
 await p.click('button[type=submit]');assert.equal(await p.evaluate(()=>run.answers.length),0);
 await p.check('[value=open]');await p.check('[name=access][value=yes]');await $('#prob').fill('101');await p.click('button[type=submit]');
 assert.equal(await p.evaluate(()=>run.answers.length),0);
 await $('#prob').fill('50');await p.click('button[type=submit]');assert.equal(await p.evaluate(()=>run.answers.length),1);
 p.once('dialog',d=>d.dismiss());await $('#exit').click();assert.equal(await p.evaluate(()=>run.answers.length),1);
 p.once('dialog',d=>d.accept());await $('#exit').click();
 await $('#more').click();await $('[data-set=all]').click();
 const order=await p.evaluate(()=>run.ids.slice());
 assert.deepEqual([...order].sort(),Object.keys(packets).sort());
 const gates=[15,60,1440,10080,43200];
 let count=0;
 for(const id of order){
  for(const [j,gate] of gates.entries()){
    const key=answers[id],state=key.states[j],expected=packets[id].cards;
    const before=await p.evaluate(()=>{
      const root=document.querySelector('main');
      return {cards:[...root.querySelectorAll('article.packet p')].map(x=>x.textContent),visible:root.textContent,
              links:root.querySelectorAll('a').length,locked:run.answers.length,blank:!root.querySelector('input:checked')&&!root.querySelector('input[type=number]')?.value,
              current:root.querySelector('.steps .active').textContent}
    });
    assert.equal(before.locked,count);assert.equal(before.links,0);assert.ok(before.blank);
    assert.deepEqual(before.cards.sort(),expected.filter(e=>e.at<=gate).map(e=>e.body).sort());
    for(const e of expected.filter(e=>e.at>gate))assert(!before.visible.includes(e.body));
    assert(!before.visible.includes(key.title)&&!before.visible.includes(key.lossnote));
    assert.equal(before.current,['15 min','1 hour','24 hours','7 days','30 days'][j]);
    const answer={claim:state.claim,access:state.access?'yes':'no',...(j<3?{prob:key.week?'100':'0'}:j===3?{groups:String(Math.min(2,state.n))}:{loss:key.loss})};
    if(j===1)answer.source=await p.evaluate(id=>String(DATA.provenance[id].correct),id);
    if(j===2)answer.today=String(Math.min(2,state.n));
    await p.evaluate(o=>{
      const form=document.querySelector('form');
      for(const [k,v] of Object.entries(o))form.elements[k].value=v;
      if(!form.checkValidity())throw Error('Answer rejected');
      form.requestSubmit();form.requestSubmit()
    },answer);
    count++;
  }
 }
 assert.equal(await p.evaluate(()=>previous.answers.length),80);
 assert.deepEqual(await p.locator('.stat').allTextContents(),['80 / 80','80 / 80','0.00000']);
 assert.equal(await $('main .article > details').count(),16);
 assert.equal(await p.evaluate(()=>previous.answers.filter(x=>grade(x).sourceOK).length),8+8);
 assert.equal(await p.evaluate(()=>previous.answers.filter(x=>grade(x).todayOK).length),16);
 const [d]=await Promise.all([p.waitForEvent('download'),$('#save').click()]);
 const csv=fs.readFileSync(await d.path(),'utf8').trim().split(/\r?\n/);
 assert.equal(csv.length,81);
 for(let n=0;n<80;n++){const [id,gate,claim,target,access,service,response,key,error]=csv[n+1].split(',');assert.equal(id,order[Math.floor(n/5)]);assert.equal(claim,target);assert.equal(access,service);assert.equal(error,n%5<3?'0':'')}
 await $('#report').click();
 const tabs=await p.evaluate(()=>Object.keys(sections));
 for(const width of [1240,768,375,320]){
  await p.setViewportSize({width,height:820});
  for(const tab of tabs){
   await p.locator('nav [data-page='+tab+']').click();
   assert(await $('#reading').innerText().then(v=>v.length>360&&!/NaN|undefined|\[object Object\]/.test(v)),tab);
   await p.evaluate(()=>document.querySelectorAll('details').forEach(e=>e.open=true));
   await widthOK(tab+' '+width);
   if(tab==='library'){
     const links=await p.locator('main a').evaluateAll(as=>[...new Set(as.map(a=>a.href))].sort());
     assert.deepEqual(links,Object.values(JSON.parse(fs.readFileSync('sources.json','utf8'))).map(s=>s.url).sort())
   }
   if(tab==='signals'){
     await $('#kind').selectOption('Fiction');await $('#gate').selectOption('10080');await $('#lag').selectOption('15');await $('#cost').selectOption('costlyMiss');
     assert.match(await $('#scoretable').innerText(),/Definition check/);assert.match(await $('#lagtable').innerText(),/miss 1 original/);
   }
   if(tab==='matched'){await $('#until').selectOption('43200');assert.match(await $('#paths').innerText(),/Fully reconciled/)}
   if(tab==='dispatch'){await $('#frequency').selectOption('gates');assert.match(await $('#channels').innerText(),/1d/)}
   if(tab==='banks'){await $('#rollingEra').selectOption('Other years');await $('#reportDelay').selectOption('1');assert.match(await $('#weekly').innerText(),/989/);await $('#era').selectOption('1');assert.match(await $('#fridayplot').innerText(),/0.7 percentage points/)}
  }
  await $('#home').click();await widthOK('home');await $('#quick').click();await widthOK('practice');
  await p.evaluate(()=>report('study'))
 }
 await p.evaluate(()=>home());await $('#last').click();
 assert.equal(await p.locator('.stat').first().textContent(),'80 / 80');
 const bad=await p.evaluate(()=>({fp:grade({id:'F1',j:0,prob:'50'}).fp,fn:grade({id:'F2',j:1,prob:'49'}).fn}));
 assert.deepEqual(bad,{fp:true,fn:true});
 // A deliberately inconsistent F2 submission checks corrections, a wrong source and a miss.
 await p.evaluate(()=>{
  run={ids:['F2'],i:0,j:0,answers:[]};turn();
  for(let j=0;j<5;j++){
    const f=document.querySelector('form');
    const input={claim:['yes','yes','no','no','no'][j],access:j?'yes':'no',prob:[60,25,81][j],source:'2',today:'2',groups:'2',loss:'gap'};
    for(const k of Object.keys(input))if(f.elements[k])f.elements[k].value=input[k];
    f.requestSubmit()
  }
 });
 assert.deepEqual(await p.locator('.stat').allTextContents(),['3 / 5','5 / 5','0.25287']);
 const mixed=await p.locator('main').innerText();
 assert.match(mixed,/corrected after 23h 45m/);
 assert.match(mixed,/The supported answer is “None”/);
 assert.equal(await p.evaluate(()=>previous.answers.filter(x=>grade(x).fn).length),1);
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
 console.log('Passed 80 gate renders and submissions, score export, all source links, 4 viewport widths, and offline isolation.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
