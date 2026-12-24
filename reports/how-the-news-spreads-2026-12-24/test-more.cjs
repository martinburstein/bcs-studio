'use strict';
module.exports=async({p,$,assert,fs,entries,base})=>{
 const checks=[];
 const routes=Object.values(JSON.parse(fs.readFileSync('routes.json','utf8'))).flatMap(a=>a.routes);
 await p.setViewportSize({width:375,height:842});
 for(let m=0;m<3;m++){
   await $('#cases button').nth(m).press('Enter');
   const story=await $('#record').innerText();
   for(let k=0;k<8;k++){
    await $('#wheel button').nth(k).click();
    assert.equal(await $('#wheel button[aria-pressed=true]').count(),1);assert.equal(story,await $('#record').innerText());
    const where=await $('#relevant').getAttribute('href');assert.equal(await $(where).count(),1);
    const aim=await $('#open-route').getAttribute('data-go');
    const q=await $('#ask-fixed').innerText();assert(q.includes(story)&&q.includes(await $('#recover').innerText()));checks.push(q);
    await $('#open-route').press('Enter');
    assert.equal(await $('#route-answer h3').innerText(),routes.find(r=>r.id===aim).name);
    await $('#route-answer .back-route').click();assert(await $('#open-route').evaluate(el=>el===document.activeElement));
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),375);
   }
 }
 assert.equal(new Set(checks).size,24);
 console.log('24 paths reviewed. Each original stays fixed and all related notes, returns and channel matches work.');

 for(const [i,[first,total]] of [[46.1,11.6],[13.5,5.5],[21.9,6.9],[44.1,13.3]].entries()){
   await $('#metrics button').nth(i).press('Enter');
   for(const [id,n] of [['new',first],['all',total]]){
     assert.equal(await $('#pct-'+id).innerText(),n+'%');assert.equal(await $('#bar-'+id).evaluate(el=>el.style.width),n+'%');
     assert(fs.readFileSync('evidence/11-retraction.md','utf8').includes(n+'%'))
   }
 }

 for(let i=0;i<5;i++){
  await $('#trace-steps button').nth(i).press('Enter');
  assert.equal(await $('.traceview section:visible').count(),1);
  assert(await $('.traceview section').nth(i).isVisible())
 }
 const day=fs.readFileSync('evidence/15-december.md','utf8');
 for(const [i,series] of [[-.6,-.4,-.9],[-.5,-.4,-.6],[.2,.1,-.3],[.1,.3,-.2]].entries()){
   const src=['ap935','ap1015','ap142','apend'][i];
   await $('#source-'+src+' a[href^="#ref-'+src+'-"]').last().click();
   await $('#read-edition a').nth(i).waitFor({state:'visible'});
   assert.equal(await $('#read-edition a:visible').getAttribute('href'),entries[src].url);
   const vals=series.map(v=>(v<0?'−':'+')+Math.abs(v).toFixed(1)+'%');
   const totals=await $('#day-totals').innerText();for(const x of vals) assert(totals.includes(x));
   assert(day.includes(vals.join(' | ')));
   assert.equal(await $('#daychart svg rect').count(),13)
 }
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),375);
 console.log('Company pages, market snapshots, visible links and source returns checked.');

 const states=await p.evaluate(()=>{
  let rows=[];const xs=[...document.querySelectorAll('.signal-input select')];const fire=()=>xs[0].dispatchEvent(new Event('change'));
  for(let i=0;i<108;i++){
    let v=i;for(let x of xs){x.selectedIndex=v%x.length;v=Math.floor(v/x.length)}fire();
    rows.push(['known','experienced','priority','challenge','sask'].map(id=>byId(id).textContent));
  }
  document.querySelectorAll('#signal-presets button')[4].click();return rows
 });
 assert.equal(new Set(states.map(x=>x[4])).size,108);
 for(let i=0;i<108;i++){
  const [a,b,c,d,q]=states[i];assert(a&&b&&c&&d&&q.includes(a)&&q.includes(b)&&!q.includes('undefined'));
  assert.equal(a,states[i%9][0]);assert.equal(b,states[Math.floor(i/9)*9][1]);
  if(i>=54&&i<81)assert(c.startsWith('Help the person'));
  if(i>=27&&i<54)assert(c.startsWith('Check the deadline'));
 }
 assert.match(await $('#challenge').innerText(),/reopen before/);
 console.log('108 evidence combinations checked independently for provenance, finding, service, outcome and response.');

 await $('#find-reading').fill('coxbazarzzz');assert.equal(await $('.index a:visible').count(),0);
 await $('#find-reading').fill('Synnovis');assert(await $('.index a[href="#privacy"]').isVisible());assert((await $('#find-count').innerText()).endsWith('readings'));
 await $('#find-reading').fill('Cox');assert(await $('.index a[href="#language"]').isVisible());
 await $('#find-reading').fill('');
 for(const w of [320,760,1180]){
  await p.setViewportSize({width:w,height:780});
  await $('#jump-open').press('Enter');assert(await $('#jump-window').isVisible());
  await p.keyboard.press('Escape');assert(!(await $('#jump-window').isVisible()));
  await $('#jump-open').click();await $('#jump-window a[href="#brief"]').click();
  assert(!(await $('#jump-window').isVisible()));assert(p.url().endsWith('#brief'));
  const rect=await $('#brief').boundingBox();assert(rect.y>=55&&rect.y<115,JSON.stringify(rect));
  await $('header .logo').click();
  assert((await p.evaluate(()=>scrollY))<5);
 }
 const [dl]=await Promise.all([p.waitForEvent('download'),$('#pdf').click()]);
 assert.deepEqual(fs.readFileSync(await dl.path()),fs.readFileSync('Decision-sheet.pdf'));
 await dl.delete();console.log('Navigation, reading search, return to top and offline PDF download passed.');

 await p.setViewportSize({width:375,height:800});
 await p.goto(base+'#atlas');
 await $('#route-family button').first().click();
 await $('#try-paper').click();
 assert(await $('#route-answer').evaluate(el=>document.activeElement===el&&el.getBoundingClientRect().y<110));
 await $('#pin-route').click();
 assert(await $('#settings').evaluate(el=>document.activeElement===el));
 await $('#try-journal').press('Enter');assert(await $('#compare-routes').isVisible());
 assert(await $('#compare-title').evaluate(el=>document.activeElement===el));
 await $('#remove-pin').click();assert(!await $('#compare-routes').isVisible());
 console.log('Small-screen channel selection, comparison and back navigation passed.');
};
