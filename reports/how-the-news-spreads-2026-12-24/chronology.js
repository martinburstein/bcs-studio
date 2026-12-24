(()=>{
const cases=[
 [
 ['11-09T03:07','Opening','Several services might be affected, including withdrawals, deposits, bank linking and UPI.','The opening describes a possible scope. No one can yet count who is affected from this entry.'],
 ['11-09T19:49','Scope','Withdrawals remained affected. The provider described deposits, UPI and account linking as normal.','A person relying on an opening text alone could still believe more services were affected.'],
 ['11-17T10:44','Support','The operator described a support-assisted option, estimated 48–72 hours and mentioned earlier failed requests.','The audience could miss an option to obtain help. A link to a social post introduced a further route. This is a past incident, not a current instruction.'],
 ['12-10T21:00','Delay','A transfer to the bank could take up to 72 hours.','Timing matters even if the balance is safe. A person relying on endpoints alone could miss the updated timing.'],
 ['12-17T23:08','Closed','The provider marked this incident resolved.','The channels converge on the latest notice. Three intermediate entries remain outside the text schedule. Past deadlines still require separate checks.']
 ],[
 ['12-18T03:04','Opening','Some sends and receives could be delayed. The notice excluded buying, selling and fiat deposits and withdrawals.','The first alert gives a narrower scope here. A reference to the whole exchange would overstate it.'],
 ['12-18T03:15','Closed','The provider marked this incident resolved.','There were no intermediate entries to miss in the 11-minute record. The different notification rules can produce the same visible sequence.']
 ]];
let c=0,k=2;
const options=[...byId('choose-log').children],mark=byId('post-points');
const fmt=(item,zone)=>new Intl.DateTimeFormat('en-US',{timeZone:zone,month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date('2026-'+item[0]+':00-08:00')).replace(' at ',', ');
const clock=item=>fmt(item,'America/Los_Angeles')+' PST';
function show(i){
 const a=cases[c];k=Math.min(a.length-1,Math.max(0,i));
 const sms=k===a.length-1?k:0;
 byId('prev-post').disabled=k===0;byId('next-post').disabled=k===a.length-1;
 byId('when-posted').innerHTML='<b>'+clock(a[k])+'</b><span>'+fmt(a[k],'Asia/Kolkata')+' in India</span>';
 [...mark.children].forEach((b,j)=>{b.setAttribute('aria-pressed',String(j===k));b.classList.toggle('done',j<k)});
 byId('gaps').textContent='Entry '+(k+1)+' of '+a.length+' · Equal spacing represents publication order. Time gaps vary.';
 const card=(name,j)=>'<div class="'+(j<k?'earlier':'latest')+'"><h3>'+name+'</h3><small>'+(j<k?'Still on ':'')+clock(a[j])+'</small><p>'+a[j][2]+'</p></div>';
 byId('seen').innerHTML=card('Email updates',k)+card('Text alerts only',sms);
 byId('takeaway').textContent=a[k][3];
}
function loadCase(n,i){
 c=n;options.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
 mark.replaceChildren(...cases[n].map((item,j)=>{
  const btn=document.createElement('button');
  btn.innerHTML='<span>0'+(j+1)+'</span>'+item[1];btn.setAttribute('aria-label',item[1]+' · '+clock(item));btn.onclick=()=>show(j);return btn;
 }));show(i);
}
options.forEach((b,j)=>b.onclick=()=>loadCase(j,j?0:2));
byId('prev-post').onclick=()=>show(k-1);byId('next-post').onclick=()=>show(k+1);
loadCase(c,k);
})();
