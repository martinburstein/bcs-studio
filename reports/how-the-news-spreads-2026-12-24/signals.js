(()=>{
 const inputs=['say','confirm','operate','harm'].map(byId);
 const named=[['Only a screenshot',0,0,0,0],['Denied post, real loss',1,0,1,2],['Narrow finding',2,1,0,0],['Cause disputed',2,2,1,1],['Reopened, still waiting',2,0,2,1],['Receipt confirmed',0,0,2,3]];
 const buttons=named.map(([title,...nums])=>{let b=document.createElement('button');b.type='button';b.textContent=title;b.onclick=()=>{inputs.forEach((x,i)=>x.selectedIndex=nums[i]);review()};byId('signal-presets').append(b);return b});
 function review(){
  const v=inputs.map(x=>x.selectedIndex),[s,c,o,h]=v;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',v.every((n,i)=>n===named[j][i+1])));
  const sender=['An image shows an allegation. Its origin is unresolved.','The named laboratory denies issuing the message. Flag the disputed attribution.','The laboratory acknowledges issuing the statement. Preserve the wording and date.'][s];
  const finding=['Repetition supplies no independent finding.','Separate evidence supports one bounded finding. Its scope does not extend to every product or customer.','An independent review contradicts the reported claim. Specify what was tested and which version was reviewed.'][c];
  const service=['The provider’s current status is unknown.','The provider confirms a pause on one route. Scope and timing matter.','The provider reports that the route reopened. This is a service update.'][o];
  const outcome=['The individual outcome remains open.','The customer is still waiting. A pending payment can cause hardship.','There is evidence of an individual loss. Its cause and the remedy remain open.','The named payment arrived. Timeliness, fees and other customers remain separate questions.'][h];
  const now=h===2?'Help the person reach the provider’s established assistance process promptly. Preserve the individual record and follow any remedy to completion.':
   h===1?'Check the deadline and payment status through a known support channel. Keep the case open until the recipient’s outcome is known.':
   o===1?'Identify the affected service and current assistance route. Make the next update accessible to people locked out.':
   h===3?'Record the individual receipt. Check any remaining delay costs and avoid generalizing to other people.':
   o===2?'Check for outstanding requests and independent confirmation of delivery before closing the service response.':
   s===1?'Attach the denial to the original attribution wherever the report was seen. Keep the independent finding separate.':
   c===2?'Carry the scope of the contradictory evidence back to the audience that encountered the claim.':
   c===1?'State exactly what the separate review supports. Check whether an operator has reported any customer consequence.':
   s===2?'Separate the laboratory’s own claim from any independent assessment. Find a dated operator statement before drawing conclusions about access.':
   'Find the dated source through a known independent route. Leave the claim unverified in the meantime.';
  const check=[
   'A dated issuer record would change the attribution.',
   'A denial concerns authorship. Correct copied messages without dismissing a separate service issue.',
   'A later revision may change the meaning without altering who issued the original.'
  ][s];
  const gap=o===2&&h===1?'The service can reopen before the payment arrives.':o===1&&h===3?'A payment can have arrived earlier, or through another route. Check its timestamp.':c===1&&s===1?'Someone can misattribute a real finding. Verify each part separately.':c===2&&s===2?'An authentic announcement can still be mistaken.':'A credible explanation would need evidence linking these specific events.';
  byId('known').textContent=sender+' '+finding;
  byId('experienced').textContent=service+' '+outcome;
  byId('priority').textContent=now;
  byId('challenge').textContent=gap+' '+check;
  byId('sask').textContent='Fictional exercise. '+sender+' '+finding+' '+service+' '+outcome+' What response is justified now, what could change it and what evidence about a role for AI is missing?';
 }
 inputs.forEach(x=>x.addEventListener('change',review));buttons[4].click();
})();
