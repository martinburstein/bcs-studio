(()=>{
 const menu=[
 ['TV news','tv',50,6,'#ffaf68','medium','Video and belief'],
 ['Chat','message',80,19,'#fed770','reach','How people hear'],
 ['AI reply','assistant',88,50,'#9a96ff','answers','AI and attribution'],
 ['Markets','terminal',80,81,'#80b8fa','distribution','The news feed'],
 ['Service','status',50,94,'#65da9c','delivery','Who gets updates'],
 ['Office','internal',20,81,'#aee7ce','authority','Authority to act'],
 ['Official','supervisor',12,50,'#50cfe4','authority','Which record counts'],
 ['Press','headline',20,19,'#ff8ebc','coinbase','One publisher']
 ];
 const cases=[
 ['Unverified post','Unverified','A screenshot attributes an AI claim to a laboratory. The original statement has not been found. There is no verified customer incident.',[
 ['A report sounds official','A presenter can accurately report that a claim is circulating. Viewers may later remember the broadcast and forget the qualification.','A relative asks whether payments still work. Broadcasting the story has created a new reason for questions.','Find the full segment and the source it names. Distinguish a report of circulation from confirmation.'],
 ['Someone you trust is worried','You know the sender. The image still has no traceable author or date.','Concern travels with the image. Relatives may call one another long before an official source addresses the claim.','Ask which original record the sender saw. Put later evidence into this same conversation.'],
 ['A single answer hides the trail','A summary can collect five sites repeating the same image. The interface may present one fluent account.','The reader stops searching before discovering that all five depend on one missing source.','Open the citations. Count original observations and check publication times. An answer without a source stays unverified.'],
 ['The chart comes first','A news terminal places the report beside changing prices. The viewer can see prices but cannot read motives from them.','A market move may itself become the lead in later stories. People can mistake this second story for additional evidence.','Separate the first report, any change in price, other market news and the timing of official statements.'],
 ['Silence has several meanings','A visitor looking for an incident may find no published service notice. A status page covers only listed functions and reported problems.','Some customers feel reassured. Others contact support because their question remains unanswered.','Find the covered service, last update and official help route. Keep the evidence about the screenshot separate.'],
 ['A review begins behind closed doors','A supervisor forwards the image as a question to the continuity team. The work order is genuine even if the screenshot is mistaken.','Staff time is spent checking suppliers and arranging a follow-up. Outsiders might never see this cost.','Record the assignment as a review. Ask what evidence would justify a change to service.'],
 ['People look for a ruling','A reader may find a prior general warning. Its date and audience decide whether it addresses this story.','A preparatory document may be mistaken for today’s confirmation.','Check the official record for a new decision, exact references and a time. Absence of a ruling settles little.'],
 ['The attribution is easy to lose','The full story may say the laboratory could not be reached. A preview can leave readers unsure who verified what.','A reader may tell colleagues the laboratory made an announcement before anyone has located one.','Compare title, body, attribution and linked original. Look for updates on the preview too.']
 ]],
 ['Preparation notice','Preparation','A public body has issued a genuine AI-related notice asking a defined group of firms to review readiness. It reports no confirmed customer harm.',[
 ['A shared moment of attention','An official explains the review on television. The sight of an official may convey the importance of the issue more readily than its limited scope.','People who see each other watching may expect a rush of questions even when they personally have none.','Check the intended audience and deadline in the document. Look for an accessible replay with the qualification intact.'],
 ['A workplace item comes home','A family member shares the notice because their employer received it. They may inadvertently leave out who must respond.','A household wonders whether it has missed a personal deadline.','Read the addressee together. Use the provider’s established help route for a separate account concern.'],
 ['A verb changes the decision','A condensed answer may merge review, upgrade and completion into one vague statement about readiness.','Managers or customers assume a control has been put in place.','Locate the dated verbs. Identify who must review what and whether anyone has separately reported completion.'],
 ['A budget becomes a market story','A desk can frame the notice as a question about future costs. The document sets no company-specific price or loss.','Analysts may ask issuers about spending, staffing or insurance. The questions can outlast a short news cycle.','Compare forecasts with actual disclosures, dates and business exposure. Keep modeled costs separate from realized costs.'],
 ['The customer needs a different answer','A help page can explain whether customers should do anything today. The official document addressed providers.','People with a routine question may leave reassured. A person seeing an actual error still needs an individual route.','Check product, geography and the date of the provider’s advice. Separate genuine account trouble from the general notice.'],
 ['A task acquires an owner','An internal memo may assign a due date, a responsible person and a reporting line. Those can be real additions.','A provider may budget a review or request evidence from a supplier without changing its customer service.','Distinguish the obligations in the original from tasks chosen by management. Request a completion record.'],
 ['Who has to respond?','The authoritative record defines the audience, what was requested and any deadline. Reading it on a website does not make everyone subject to it.','Organizations inside its scope may need to document a response. Others may treat it as guidance.','Check jurisdiction and wording. A second authority can add a duty while relying on the first authority’s evidence.'],
 ['A deadline leads the story','A headline may feature urgency while the body explains who has been asked to act and what remains unconfirmed.','A date intended for providers becomes a perceived deadline for individuals.','Compare the sentence with the source. Preserve who is expected to act in the next version.']
 ]],
 ['Service pause','Cause open','A provider confirms a temporary pause affecting one payment route. A separate news story suggests an AI link. No causal connection or loss has been established.',[
 ['Two images, one story?','A sequence of pictures can put a busy branch next to an unrelated interview about AI. Even correct captions may leave a false impression of sequence.','Other customers seek reassurance, adding to a queue. The next camera shot may show real demand driven by the report.','Verify the location, the date and who explained the pause. Count affected functions and customers separately.'],
 ['First-hand trouble matters','A friend may show you a delayed payment. Their account is evidence about their experience, with limits on cause and scale.','Someone facing a bill may need practical support while others debate the wider story.','Help locate the provider’s known contact and next update. Ask whether a pending payment settled before counting any loss.'],
 ['Two timelines can merge','A system may combine the provider’s pause with a speculative article and imply the provider gave that explanation.','A reader who heard only the answer has little reason to look for two separate records.','Read the two sources independently. Which one explicitly links the events, on what evidence, and when?'],
 ['Access changes what prices mean','A pause can limit which customers can act while a price still moves on another venue. That visible price may not describe a customer’s available choices.','Coverage may focus on price dispersion while the customer needs a payment to clear.','Check venue, execution availability, hours and actual settlement. None identifies the cause by itself.'],
 ['A payment needs attention','A service record can identify one unavailable function and its next update. It can leave the reason unresolved.','A customer may miss a deadline even if the AI story is eventually withdrawn. The recovery notice may precede clearing the queue.','Check the specific service and established support path. Verify the individual outcome after restoration.'],
 ['The incident takes priority','Operations teams can see a queue and a service change. A circulating article can remain an unverified explanation in the incident record.','Support staff shift to affected customers. Costs can occur regardless of the final explanation.','Track the start of interruption, clearance, individual remedies and the separate review of cause.'],
 ['An inquiry is a real event','An authority could acknowledge reports or seek information. That act can be independently confirmed without settling the reason for the pause.','Firms may have to preserve records or respond. Public audiences might mistake the inquiry for a finding.','Distinguish request, preliminary observation and final determination. Look for explicit limits on entities covered.'],
 ['The payment becomes evidence','A report can independently document a real missed payment and still depend on someone else for the AI attribution.','Readers may generalize one affected route to all payments. A correction to the cause leaves a real service story.','Keep separate updates for the explanation and the remedy. Seek evidence from the provider and affected users for each.']
 ]]
 ];
 const wheel=byId('wheel'),svg=byId('rays'),buttons=[],lines=[],selectors=[];let m=0,k=4;
 function make(where,t,fn){const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=fn;where.append(b);return b}
 for(const [i,row] of cases.entries())selectors.push(make(byId('cases'),row[0],()=>{m=i;display()}));
 for(const [i,[name,route,x,y,c]] of menu.entries()){
   const b=make(wheel,name,()=>{k=i;display()});buttons.push(b);
   b.style.setProperty('--x',x+'%');b.style.setProperty('--y',y+'%');b.style.setProperty('--c',c);
   const dx=(x-50)*4.8,dy=(y-50)*3.76,r=Math.hypot(dx,dy),u=dx/r,v=dy/r;
   const pt=(a,j=0)=>(240+u*a-v*j).toFixed(1)+' '+(188+v*a+u*j).toFixed(1);
   const el=document.createElementNS(svg.namespaceURI,'path');
   el.setAttribute('d','M '+pt(r-25)+' L '+pt(94)+' M '+pt(103,6)+' L '+pt(94)+' L '+pt(103,-6));
   el.setAttribute('stroke-linecap','round');el.setAttribute('stroke-linejoin','round');el.setAttribute('stroke',c);el.setAttribute('fill','none');svg.append(el);lines.push(el)
 }
 function display(){
  const [name,route,x,y,c,note,link]=menu[k],record=cases[m],item=record[3][k];
  const fill=(id,v)=>{byId(id).textContent=v};
  buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',i===k);lines[i].setAttribute('stroke-width',i===k?4:2);lines[i].setAttribute('opacity',i===k?1:.65)});
  selectors.forEach((b,i)=>b.setAttribute('aria-pressed',i===m));
  fill('via',name+'   /   '+record[0]);fill('record',record[2]);fill('center',record[1]);
  ['perceive','visible','consequence','recover'].forEach((id,i)=>fill(id,item[i]));
  byId('encounter').style.setProperty('--c',c);
  byId('relevant').href='#'+note;fill('relevant',link+' ↗');byId('open-route').dataset.go=route;
  fill('ask-fixed','Fictional case. '+record[2]+' If you first learn this through '+name.toLowerCase()+', what is independently known? '+item[3]);
 }
 display()
})();
