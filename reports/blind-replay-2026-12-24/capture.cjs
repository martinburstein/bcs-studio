const {chromium}=require('playwright-core'),{pathToFileURL}=require('url'),path=require('path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--disable-background-networking','--no-first-run']});
 try{
 const p=await browser.newPage({offline:true,viewport:{width:1216,height:882}});
 p.on('pageerror',e=>console.error(e.message));p.setDefaultTimeout(3000);
 await p.goto(pathToFileURL(path.join(__dirname,'Review.html')).href);
 const save=async name=>p.screenshot({path:path.join(process.argv[2],name+'.png')});
 await save('home');await p.click('#quick');await save('play');
 await p.evaluate(()=>report('banks'));await save('bank');await p.setViewportSize({width:375,height:812});
 await p.evaluate(()=>home());await save('narrow');await p.click('#quick');await save('narrowPlay');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
