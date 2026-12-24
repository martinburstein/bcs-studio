(()=>{
 const settings=[
 ['hours','Hours paused',2,0,12,1],
 ['arrivals','Arrivals per hour',100,10,200,10],
 ['continuity','Backup requests per hour during pause',0,0,200,1],
 ['capacity','Total hourly capacity after reopening',125,0,400,5],
 ['windowHours','Hours from reopening to deadline',4,1,12,1]
 ];
 const form=$('#qinputs');
 const fields={};
 const plain=num=>num.toLocaleString('en-US');
 function refresh(){
  const args={};
  for(const [name] of settings){
   args[name]=fields[name].valueAsNumber;
   $('#qval-'+name).textContent=plain(args[name]);
  }
  const {minimum,base,selected,handled}=compareBackup(args);
  const {old,incoming,processed,pending,minOld,maxOld,required}=selected;
  const all=old+incoming;
  $('#qsummary').textContent='Plan A · '+plain(old)+' waiting at reopening + '+plain(incoming)+' new = '+plain(all)+' to process';
  $('#qdone').style.width=processed/all*100+'%';
  $('#qleft').style.width=pending/all*100+'%';
  const left=minOld===maxOld?plain(minOld):plain(minOld)+' to '+plain(maxOld);
  const note=args.hours===0?'There was no pause, so the backup had no work to do.':old===0?'The alternative handles the full volume during the pause.':minOld===maxOld?'Queue order does not change how many of the original requests remain in this case.':'The low end gives older requests priority. The high end puts new arrivals first.';
  const group=old===0?'':('Of the '+plain(old)+' original requests, <b>'+left+'</b> remain at the deadline. ');
  $('#qnotes').innerHTML='<div class="between"><strong>'+plain(processed)+' completed</strong><strong>'+plain(pending)+' waiting</strong></div><p>'+group+note+'</p><p>To finish all '+plain(all)+' by the deadline requires at least <b>'+plain(required)+' per hour</b> after reopening.</p>';
  for(const [id,v] of [['base-open',base.old],['back-open',old],['base-end',base.pending],['back-end',pending]]){
   $('#q-'+id).textContent=plain(v);
  }
  const handledText=args.hours>0?'At your setting the backup finishes '+plain(handled)+' during the pause. ':'';
  const explanation=minimum===null?'Even with no backlog, new arrivals exceed capacity after reopening. A backup used only during the pause cannot clear the queue by this deadline.':
   minimum===0?'The queue can clear by this deadline without backup help.':
   'Clearing the queue by the deadline requires the backup to finish at least '+plain(minimum)+' per hour during the pause.';
  $('#q-min').textContent=handledText+explanation;
  $('#q-use').hidden=$('#q-less').hidden=!(minimum>0);
  const pct=$('#q-review').valueAsNumber;
  const plan=withReview(args,pct);
  $('#q-review-count').textContent=pct+'%';
  $('#q-review').setAttribute('aria-valuetext',pct+' percent of one request');
  $('#review-counts').textContent=plain(all)+' regular + '+plain(plan.follow)+' for checks = '+plain(plan.work)+' units of work. Capacity is '+plain(plan.available)+' units.';
  const shortfall=plan.gap?'Short by '+plain(plan.gap)+(plan.gap===1?' unit. ':' units. '):'Enough time for all the work. ';
  const threshold=plan.minimum===null?'Even a backup handling every arrival during the pause cannot meet this deadline.':plan.minimum===0?'No backup is required to meet this deadline.':'The backup must handle at least '+plain(plan.minimum)+' per hour during the pause.';
  $('#review-outcome').textContent=shortfall+'The team needs '+plain(plan.hourly)+' units per hour after reopening. '+threshold;
  $('#q-meet').hidden=!(plan.minimum>0);
  $('#q-meet').onclick=()=>{fields.continuity.value=plan.minimum;refresh()};
  for(const [id,rate] of [['use',minimum],['less',minimum-1]]){
   $('#q-'+id).onclick=()=>{fields.continuity.value=rate;refresh()};
  }
 }
 for(const [name,label,initial,min,max,step] of settings){
  const d=document.createElement('div'),id='q-'+name;
  d.innerHTML='<label for="'+id+'">'+label+' <output for="'+id+'" id="qval-'+name+'"></output></label><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+initial+'">';
  fields[name]=d.querySelector('input');
  fields[name].oninput=refresh;
  form.append(d);
 }
 $('#q-review').oninput=refresh;
 $('#qreset').onclick=()=>{$('#q-review').value=50;for(const [name,,v] of settings)fields[name].value=v;refresh()};
 refresh();
})();
