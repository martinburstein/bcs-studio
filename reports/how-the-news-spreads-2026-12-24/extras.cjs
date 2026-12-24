module.exports=({read,exists,fs,json,assert,cite,sources,esc,encode})=>{
 const routeInfo=Object.entries(json('routes.json')).map(([group,g])=>({
    group,theme:g.theme,routes:g.routes.map(o=>({...o,links:o.source.map(k=>{
     assert(sources[k],k);return {k,by:sources[k].by,label:sources[k].label}
    })}))
 }));
 const routeIds=routeInfo.flatMap(g=>g.routes.map(o=>o.id));
 assert.equal(new Set(routeIds).size,routeIds.length);
 const pieces=['cross','traces','atlas','audience','chronology','signals','effects','correction','downloads'];
 const out={html:'',css:'',js:read('overlap.js')+'\nconst ROUTE_DATA='+encode(routeInfo)+';\n'};
 for(const piece of pieces){
  if(!fs.existsSync(piece+'.in'))continue;
  out.html+=read(piece+'.in').replace(/@source\(([a-z0-9-]+),([^)]*)\)/g,(m,id,name)=>cite(id,esc(name),'Interactive'));
  if(fs.existsSync(piece+'.css'))out.css+='\n'+read(piece+'.css');
  if(fs.existsSync(piece+'.js'))out.js+='\n'+read(piece+'.js');
 }
 return out;
};
