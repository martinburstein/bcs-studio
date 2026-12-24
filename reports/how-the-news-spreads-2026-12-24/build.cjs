'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(__dirname);
const read=n=>fs.readFileSync(n,'utf8'), json=n=>JSON.parse(read(n)),exists=fs.existsSync;
const md=require(require.resolve('markdown-it'))({html:false,typographer:false});
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const sources=json('sources.json'),byUrl=new Map(),count={},cited={};
for(const [id,o] of Object.entries(sources)){
 assert(/^[a-z][a-z0-9-]+$/.test(id));
 assert(o.by&&o.when&&o.type&&o.label&&o.detail&&o.url.startsWith('https://')&&!byUrl.has(o.url),id);
 byUrl.set(o.url,id);count[id]=0;cited[id]=[];
}
const filenames=['Briefing.md',...fs.readdirSync('evidence').filter(n=>n.endsWith('.md')).sort().map(n=>'evidence/'+n)];
const chapters=filenames.map((name,i)=>({name,id:i?path.basename(name,'.md').replace(/^\d+-/,''):'brief',title:read(name).split('\n')[0].slice(2),num:String(i).padStart(2,'0')}));
const slug=x=>x.toLowerCase().replace(/[^\w -]/g,'').replaceAll(' ','-');
const anchors=new Set(),targets=new Set();
function cite(id,txt,origin){
 assert(sources[id],id);
 const k='ref-'+id+'-'+(++count[id]);cited[id].push([k,origin]);
 return '<a id="'+k+'" class="src" target="_blank" rel="noopener noreferrer" href="'+esc(sources[id].url)+'">'+txt+'</a>';
}
function format(c){
 const html=md.render(read(c.name).trim());
 const converted=html.replace(/<a href="([^"]*)">(.+?)<\/a>/g,(match,href,txt)=>{
  const url=href.replaceAll('&amp;','&');
  if(url.startsWith('https:')){const k=byUrl.get(url);assert(k,c.name+' '+url);return cite(k,txt,c.num)}
  const [base,loc]=url.split('#'),f=base?path.normalize(path.join(path.dirname(c.name),decodeURIComponent(base))):c.name;
  const obj=chapters.find(o=>o.name===f);assert(obj,url);
  let id=obj.id+(loc?'-'+loc:'');targets.add(id);
  return '<a class="local" href="#'+id+'">'+txt+'</a>';
 }).replace(/<h1>(.+?)<\/h1>/,'<h2>$1</h2>').replace(/<h([23])>(.+?)<\/h\1>/g,(m,l,t,off)=>{
  if(off===0)return m;
  const id=c.id+'-'+slug(t.replace(/<[^>]+>/g,''));
  assert(!anchors.has(id),id);anchors.add(id);
  return '<h'+(+l+1)+' id="'+id+'" tabindex="-1">'+t+'</h'+(+l+1)+'>';
 }).replace(/<table>[\s\S]*?<\/table>/g,table=>{
   const heads=[...table.matchAll(/<th(?: [^>]*)?>(.*?)<\/th>/g)].map(m=>m[1].replace(/<[^>]+>/g,''));
   return '<div class="gridtable">'+table.replace(/<tr>[\s\S]*?<\/tr>/g,r=>{
    let j=0;return r.replace(/<td( [^>]*)?>/g,(m,attr)=>'<td data-heading="'+esc(heads[j++])+'"'+(attr||'')+'>');
   }).replaceAll('<th>','<th scope="col">')+'</div>';
 });
 anchors.add(c.id);
 return '<article id="'+c.id+'" tabindex="-1"><div class="eyebrow">Field notes &nbsp; / &nbsp; '+c.num+'</div>'+converted+'<a class="back" href="#contents">↑ Contents</a></article>';
}
const sections=chapters.map(format).join('\n');
for(const t of targets)assert(anchors.has(t),t);
const navigation=chapters.map(c=>'<a href="#'+c.id+'"><b>'+c.num+'</b>'+esc(c.title)+'</a>').join('');
const encode=x=>JSON.stringify(x).replaceAll('<','\\u003c');
const extra=exists('extras.cjs')?require('./extras.cjs')({fs,read,json,esc,encode,assert,sources,cite,chapters}):{html:'',css:'',js:''};
const using=Object.fromEntries(Object.keys(sources).map(k=>[k,[]]));
let atlas='# How the news spreads · Channel directory\n\n[Decision brief](Briefing.md) · [Interactive reader](Review.html)\n\nThese are plausible pathways and inferences, not observed stages of a single incident. Sources document the medium, an example or related evidence. Links may refer to other fields.\n';
for(const [group,g] of Object.entries(json('routes.json'))){
 atlas+='\n## '+group+'\n\n'+g.theme+'\n';
 for(const r of g.routes){
  atlas+='\n### '+r.name+'\n\n**'+r.who+'**\n\n'+r.change+' '+r.effect+'\n\n**Check.** '+r.check+'\n\n'+r.source.map(k=>'['+sources[k].by+' · '+sources[k].label+']('+sources[k].url+')').join(' · ')+'\n';
  for(const k of r.source)using[k].push('<a href="#route-answer" data-go="'+r.id+'">'+esc(r.name)+'</a>');
 }
}
fs.writeFileSync('Channels.md',atlas);
const sourceList=Object.entries(sources).map(([id,r])=>'<li id="source-'+id+'" tabindex="-1"><small>'+esc(r.type)+' &nbsp; / &nbsp; '+esc(r.when)+'</small><h3><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.by)+' · '+esc(r.label)+'</a></h3><p>'+esc(r.detail)+'</p><div class="used">'+cited[id].map(([k,t])=>'<a href="#'+k+'">'+esc(t)+'</a>').join(' ')+' '+using[id].join(' ')+'</div></li>').join('');
const obj={PDF:fs.readFileSync('Decision-sheet.pdf').toString('base64'),COUNT:Object.values(json('routes.json')).flatMap(g=>g.routes).length,STYLE:read('style.css')+'\n'+extra.css,MAIN:sections,CHAPTERS:navigation,EXTRA:extra.html,JS:read('reader.js')+'\n'+extra.js,SOURCES:sourceList,N:Object.keys(sources).length};
const body=read('index.in').replace(/\{\{([A-Z]+)\}\}/g,(m,name)=>{assert(Object.hasOwn(obj,name));return obj[name]});
const ids=Array.from(body.matchAll(/ id="([\w-]+)"/g),m=>m[1]);
assert.equal(ids.length,new Set(ids).size,'duplicate IDs');
fs.writeFileSync('Review.html.part',body);fs.renameSync('Review.html.part','Review.html');
console.log(chapters.length+' readings. '+byUrl.size+' sources. '+Object.values(count).reduce((a,b)=>a+b,0)+' inline references. Unused sources: '+Object.keys(count).filter(id=>!count[id]&&!using[id].length).join(', '));
