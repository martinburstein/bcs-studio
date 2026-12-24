(()=>{
 const box=$('#handover');
 const picks=[
  ['11-day gap',1,12,12,12],
  ['Gaps overlap',1,12,7,15],
  ['Separate gaps',1,12,15,23],
  ['Same-day switch',12,12,15,15],
  ['Early start',16,12,20,15]
 ];
 const labels=['Send the instruction','Receive confirmation'];
 const defaultValues=picks[1].slice(1);
 const date=n=>n===31?'May 1':'Apr '+n;
 const choices=Array.from({length:31},(_,i)=>'<option value="'+(i+1)+'">'+date(i+1)+'</option>').join('');
 const dayCount=n=>n===1?'1 day':n+' days';
 box.innerHTML='<div class="hd-title">Can both sides finish on the same day?</div>'+
  '<div class="hd-note">Fictional April · One new request each day. A route is ready when both parties can use it and it is approved.</div>'+
  '<div class="hd-picks">'+picks.map(([title])=>'<button type="button">'+title+'</button>').join('')+'</div>'+
  '<div class="hd-input">'+labels.map((name,i)=>'<fieldset><legend>'+name+'</legend>'+
    ['First day old route is unavailable','First day new route is ready'].map((label,j)=>'<label><span>'+label+'</span><select id="hd-'+(2*i+j)+'">'+choices+'</select></label>').join('')+
    '<div class="hd-range"></div></fieldset>').join('')+'</div>'+
  '<div class="hd-lanes" aria-hidden="true">'+[...labels,'Both steps available'].map(name=>
    '<div class="hd-lane"><div>'+name+'</div><div class="hd-days">'+('<i></i>'.repeat(30))+'</div></div>').join('')+
    '<div class="hd-marks"><span>Apr 1</span><span>10</span><span>20</span><span>30</span></div></div>'+
  '<div class="hd-key"><span>Available</span><span>Old and new overlap</span><span>Gap</span></div>'+
  '<div class="hd-summary" role="status" aria-atomic="true"></div>';
 const buttons=[...box.querySelectorAll('button')],selects=[...box.querySelectorAll('select')];
 const lanes=[...box.querySelectorAll('.hd-days')],ranges=box.querySelectorAll('.hd-range');
 const summary=box.querySelector('.hd-summary');
 function fill(vals){
  selects.forEach((el,i)=>el.value=String(vals[i]));
  draw();
 }
 function draw(){
  const values=selects.map(s=>Number(s.value));
  buttons.forEach((el,i)=>el.setAttribute('aria-pressed',String(values.every((v,j)=>picks[i][j+1]===v))));
  const result=transitionDays(...values);
  const uncertain=[];
  for(let day=1;day<31;day++){
   const [end,newStart,stop,begin]=values;
   if((day<end||day>=newStart)&&day>=stop&&day<begin){
    const last=uncertain[uncertain.length-1];
    if(last&&last[1]===day-1)last[1]=day;
    else uncertain.push([day,day]);
   }
  }
  const affected=uncertain.map(([a,b])=>date(a)+(a===b?'':'–'+b)).join(' and ');
  for(let row=0;row<2;row++){
   const end=values[2*row],start=values[2*row+1];
   const min=Math.min(end,start),max=Math.max(end,start);
   const span=min===max?'':date(min)+(max-min>1?'–'+(max-1):'');
   ranges[row].textContent=start===end?'Switch on '+date(start)+' without overlap.':
    (start>end?'Gap':'Overlap')+' · '+span+' · '+dayCount(max-min);
   for(let i=0;i<30;i++){
    const n=Number(i+1<end)+Number(i+1>=start);
    lanes[row].children[i].className=['hd-off','hd-on','hd-dual'][n];
   }
  }
  for(let i=0;i<30;i++){
   const ok=lanes[0].children[i].className!=='hd-off'&&lanes[1].children[i].className!=='hd-off';
   lanes[2].children[i].className=ok?'hd-on':'hd-off';
  }
  const {instruction,confirmation,both,pending,complete,missing}=result;
  const detail=both?' The two gaps share '+dayCount(both)+'.':'';
  const status=!instruction&&!confirmation?'Both steps have an agreed route throughout April.':instruction===30?'No instruction can start during April.':pending?'On '+affected+', sending is possible but same-day confirmation is unavailable.':'Every day with a way to send also has a confirmation route.';
  summary.innerHTML='<strong>'+complete+' of 30 days have both steps available.</strong>'+
   '<div>'+(instruction&&instruction<30?'Sending is unavailable for '+dayCount(instruction)+'. ':'')+status+detail+'</div>'+
   '<div>'+(pending?'Check the first instruction with both parties before any retry. A missing confirmation leaves payment status open.':missing?'Ask which approved alternative can serve the missing days and how much work it can take.':'The dates fit. Ask for completed transfers and evidence that older pending requests were reconciled.')+'</div>';
 }
 selects.forEach(el=>el.onchange=draw);
 buttons.forEach((el,i)=>el.onclick=()=>fill(picks[i].slice(1)));
 fill(defaultValues);
})();
