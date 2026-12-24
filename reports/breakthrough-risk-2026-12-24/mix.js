// Direct standardization. A transfer missing confirmation can have more than one explanation.
(()=>{
 const panel=$('#mix');
 panel.innerHTML='<label for="mix-app">Later month · app transfers <output id="mix-size" for="mix-app"></output></label>'+
  '<input type="range" min="100" max="3000" value="2400" step="25" id="mix-app" aria-describedby="mix-fixed">'+
  '<div class="mx-picks">'+[[400,'Earlier mix'],[500,'500 transfers'],[2400,'2,400 transfers']].map(([val,label])=>'<button type="button" data-value="'+val+'">'+label+'</button>').join('')+'</div>'+
  '<p id="mix-fixed">Keep 600 clinic transfers. Only the number of app transfers changes. Coverage stays at 88% for the app and 48% for clinics.</p>'+
  ['Earlier month','Later month','Later rates, earlier mix'].map((name,i)=>'<div class="mx-row"><div><span>'+name+'</span><b></b></div><div class="mx-bar" aria-hidden="true"><i></i></div><div class="mx-count"></div></div>').join('')+
  '<div class="mx-result" role="status" aria-atomic="true"></div>';
 const slider=$('#mix-app'),picks=panel.querySelectorAll('button');
 const num=n=>n.toLocaleString('en-US');
 function draw(){
  const apps=Number(slider.value);
  $('#mix-size').textContent=num(apps);
  slider.setAttribute('aria-valuetext',num(apps)+' app transfers');
  for(const b of picks)b.setAttribute('aria-pressed',String(+b.dataset.value===apps));
  const later=apps*88/100+600*48/100;
  const total=apps+600,unconfirmed=total-later;
  const data=[[360+300,1000],[later,total],[400*88/100+600*48/100,1000]];
  panel.querySelectorAll('.mx-row').forEach((row,index)=>{
   const [done,n]=data[index],percentage=100*done/n;
   row.querySelector('b').textContent=percentage.toFixed(1)+'%';
   row.querySelector('i').style.width=percentage+'%';
   row.querySelector('.mx-count').textContent=num(done)+' of '+num(n)+' confirmed';
  });
  const diff=unconfirmed-340;
  const comparison=diff===0?'the same number as before':num(Math.abs(diff))+(diff>0?' more':' fewer')+' than before';
  panel.querySelector('.mx-result').textContent='At this volume, the combined rate '+(later*100>total*66?'rises above':'falls below')+' 66%. '+num(unconfirmed)+' transfers lack confirmation, '+comparison+'.';
 }
 slider.oninput=draw;
 for(const b of picks)b.onclick=()=>{slider.value=b.dataset.value;draw()};
 draw();
})();
