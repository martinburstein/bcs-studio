(()=>{
 const views=[...document.querySelectorAll('.traceview>section')],selectors=[...byId('trace-steps').children];
 const points=[[-.6,-.4,-.9],[-.5,-.4,-.6],[.2,.1,-.3],[.1,.3,-.2]];
 const choices=[...byId('chart-sel').children],links=[...byId('read-edition').children];
 const story=[
 ['Concern about encryption leads','The morning report puts a fall in bitcoin alongside broader market declines. The body includes the official qualification.'],
 ['A warning stays in the headline','Forty minutes later, the indexes show a different mix. In this edition Coinbase Global was lower and Palo Alto Networks higher.'],
 ['The lead turns to Nvidia','The report now opens with a congressional hearing. Bitcoin and the warning remain in the story. Two indexes have crossed above zero.'],
 ['A mixed close','AP’s separate market recap leads with swings in Nvidia. A short account of the government warning remains. Each index has its own result.']
 ];
 const marks=['#82dec8','#ffc173','#a5a3fc'];
 function show(i){views.forEach((v,j)=>v.hidden=j!==i);selectors.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));byId('chart-note').hidden=i!==2}
 function record(k){
  const time=choices[k].textContent+(k<3?' ET':'');
  choices.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));links.forEach((a,j)=>a.hidden=j!==k);
  byId('edition').textContent=time+'   /   Associated Press';byId('lede').textContent=story[k][0];byId('reading').textContent=story[k][1];
  byId('day-totals').textContent=points[k].map((p,i)=>['S&P 500','Nasdaq','Dow'][i]+' '+(p>0?'+':'−')+Math.abs(p).toFixed(1)+'%').join('   ·   ');
  let s='<svg viewBox="0 0 490 218" aria-hidden="true">';
  const y=n=>70-n*137;
  for(const n of [.4,0,-.4,-.8]){
    s+='<path stroke="'+(n===0?'#abbec0':'#415259')+'" d="M47 '+y(n)+' H490"/><text x="40" text-anchor="end" y="'+(y(n)+4)+'" fill="#b7c6c7" font-size="13">'+(n>0?'+':'')+n+'%</text>'
  }
  points.forEach((g,j)=>{const x=47+j*111;s+='<g opacity="'+(j===k?'1':'.58')+'">';
    if(j===k)s+='<rect x="'+(x+4)+'" y="1" rx="8" width="103" height="210" fill="#eaf6f6" fill-opacity=".055"/>';
    g.forEach((v,i)=>{s+='<rect x="'+(x+23+i*23)+'" width="19" rx="1" y="'+Math.min(70,y(v))+'" height="'+Math.abs(137*v)+'" fill="'+marks[i]+'"/>'});s+='</g>'
  });
  byId('daychart').innerHTML=s+'</svg>'
 }
 selectors.forEach((b,j)=>b.onclick=()=>show(j));choices.forEach((b,j)=>b.onclick=()=>record(j));show(1);record(0);
 function onHash(){const el=byId(location.hash.slice(1));if(!el)return;const i=views.findIndex(v=>v.contains(el));if(i<0)return;
  show(i);const j=links.indexOf(el);if(j>=0)record(j);
  el.scrollIntoView({block:'center'});el.focus({preventScroll:true})
 }
 window.addEventListener('hashchange',onHash);onHash()
})();
