(()=>{
 const series=[
 ['Reposts',46.1,11.6,'2,234','1,975','259','Existing shares remain in the total even when later redistribution slows.'],
 ['Views',13.5,5.5,'2.89 million','2.73 million','159,592','A single person can register several views. The difference uses unrounded data.'],
 ['Replies',21.9,6.9,'2,270','2,112','158','The paper reports 6.9% overall. Dividing the displayed, rounded means gives 7.0%. A reply may express disagreement.'],
 ['Likes',44.1,13.3,'16,089','13,955','2,134','A change in likes says little about the actions a reader took outside the platform.']
 ];
 const buttons=series.map(([n],i)=>{let b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>set(i);byId('metrics').append(b);return b});
 function set(i){
  buttons.forEach((b,k)=>b.setAttribute('aria-pressed',i===k));
  const [name,a,t,c,o,d,r]=series[i];
  for(const [k,p] of [['new',a],['all',t]]){byId('pct-'+k).textContent=p+'%';byId('bar-'+k).style.width=p+'%'}
  byId('action-type').textContent='Average '+name.toLowerCase()+' per post';
  byId('basis').textContent='The study estimates '+c+' without the note. The observed average was '+o+' with it, a difference of '+d+'.';
  byId('less').textContent=r
 }
 set(0)
})();
