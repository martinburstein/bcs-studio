const times=[
 ['Long-lived records',[60,120,0,24,0]],
 ['Short-lived records',[60,12,0,24,0]],
 ['Late start',[36,120,24,24,0]],
 ['Event during rollout',[12,36,0,30,0]],
 ['Existing archive',[60,120,12,24,120]]
];
const timingInputs=['event','life','delay','duration','archiveMonths'];
state.time=[...times[0][1]];
const sliders=['Event month','Months of sensitivity','Delay before starting','Months to deploy','Months already on file'].map((label,i)=>{
 const d=document.createElement('div'),id='time'+i;
 d.innerHTML='<label for="'+id+'">'+label+'<output id="'+id+'out" for="'+id+'"></output></label><input type="range" id="'+id+'" min="'+[0,1,0,1,0][i]+'" max="'+[180,300,60,120,300][i]+'" step="1">';
 const s=d.querySelector('input');s.oninput=()=>{state.time[i]=Number(s.value);drawTime()};$('#ranges').append(d);return s;
});
const timeButtons=times.map(([label,v])=>{const b=document.createElement('button');b.textContent=label;
 b.onclick=()=>{state.time=[...v];drawTime()};$('#timepresets').append(b);return b});
function drawTime(){
 const v=state.time;
 const args=Object.fromEntries(timingInputs.map((k,i)=>[k,v[i]]));
 const {event,delay,duration,archiveMonths}=args, {ready,start,end,groups,prior,total,bridge}=timing(args), base=timing({...args,delay:0});
 const scale=Math.max(12,Math.ceil(Math.max(ready,event)/12)*12);
 sliders.forEach((s,i)=>{s.value=v[i];$('#time'+i+'out').textContent=String(v[i]);s.setAttribute('aria-valuetext',i===0?'Month '+v[i]:v[i]+(v[i]===1?' month':' months'))});
 timeButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(times[i][1].every((x,j)=>v[j]===x))));
 $('#middle').textContent=scale/2;$('#last').textContent=scale;$('#ready').textContent='Ready in month '+ready;
 const pct=n=>100*n/scale+'%';$('#eventmark').style.left=pct(event);
 for(const [id,offset,len] of [['work',delay,duration],['sensitive',start,end-start],['contingency',event,bridge]]){
  const el=$('#'+id);el.style.marginLeft=pct(offset);el.style.width=pct(len);
 }
 const noun=(n,w)=>n+' '+w+(n===1?'':'s');
 const archive=archiveMonths?'<p><strong>Past copies</strong> · '+prior+' of the '+noun(archiveMonths,'earlier group')+' still '+(prior===1?'matters':'matter')+' at that date. The start date makes no difference to this count.</p>':'';
 const timingNote=delay?'With an immediate start, the count '+(total===base.total?'stays at '+total:'falls from '+total+' to '+base.total)+'. Fallback time '+(bridge===base.bridge?'stays at '+noun(bridge,'month'):'falls from '+bridge+' to '+noun(base.bridge,'month'))+'.':'This plan already starts immediately.';
 $('#result').innerHTML='<p><strong>Disclosure</strong> · '+noun(total,'monthly group')+' '+(total===1?'remains':'remain')+' sensitive at the assumed event.'+(archiveMonths?' This includes '+groups+' created from today onward.':'')+'</p>'+
  archive+'<p><strong>Approval</strong> · '+(bridge?'An alternative would be needed for '+noun(bridge,'month')+'.':'The replacement is ready by the assumed event.')+'</p>'+
  '<p><strong>Timing</strong> · '+timingNote+'</p>';
}
drawTime();
