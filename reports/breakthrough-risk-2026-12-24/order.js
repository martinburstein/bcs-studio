// Count records still sensitive at month 24, with two discrete change dates.
(()=>{
 const panel=$('#rollout');
 panel.innerHTML='<div class="ro-field"><label for="ro-life">How long do A’s records matter?</label> <output id="ro-age" for="ro-life"></output></div>'+
  '<input type="range" min="1" max="60" step="1" value="36" id="ro-life">'+
  '<div class="ro-options">'+[8,9,36].map(i=>'<button data-value="'+i+'">'+i+' months</button>').join('')+'</div>'+
  '<div class="ro-small">Old-process records still sensitive at month 24</div>'+
  ['A first','B first'].map(name=>'<div class="ro-heading"><strong>'+name+'</strong><span></span></div><div class="ro-line" aria-hidden="true"><i></i><b></b></div><div class="ro-details"></div>').join('')+
  '<div class="ro-note">Both bars use the larger count as their scale. It changes with the slider.</div>'+
  '<div class="ro-outcome" role="status"></div>';
 const slider=$('#ro-life'),buttons=panel.querySelectorAll('button');
 const fmt=n=>n.toLocaleString('en-US');
 function draw(){
  const life=+slider.value;
  const age=life+(life===1?' month':' months');
  $('#ro-age').textContent=age;
  slider.setAttribute('aria-valuetext',age);
  for(const b of buttons)b.setAttribute('aria-pressed',String(+b.dataset.value===life));
  const count=(duration,life)=>timing({event:24,life,delay:0,duration}).groups;
  const orders=[[6,18],[18,6]].map(([a,b])=>[900*count(a,life),100*count(b,60)]);
  const totals=orders.map(([a,b])=>a+b);
  const max=Math.max(...totals);
  panel.querySelectorAll('.ro-line').forEach((el,i)=>{
   const [a,b]=orders[i];
   el.previousElementSibling.lastElementChild.textContent=fmt(a+b);
   el.firstElementChild.style.width=100*a/max+'%';
   el.lastElementChild.style.width=100*b/max+'%';
   el.nextElementSibling.innerHTML='<span>A · '+fmt(a)+'</span><span>B · '+fmt(b)+'</span>';
  });
  const gap=totals[1]-totals[0];
  panel.querySelector('.ro-outcome').textContent='Moving '+(gap>0?'A':'B')+' first leaves '+fmt(Math.abs(gap))+' fewer records in this count.';
 }
 slider.oninput=draw;
 for(const b of buttons)b.onclick=()=>{slider.value=b.dataset.value;draw()};
 draw();
})();
