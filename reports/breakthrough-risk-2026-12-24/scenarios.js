// These categories describe separate observations. No aggregate probability or score.
const lenses = [
 ['Report', 'What supports the claim?',[
  ['Unconfirmed report','Cause unknown','Trace the report to its source. Repeated headlines and price moves add no independent confirmation.'],
  ['Local explanation verified','Local cause identified','Keep the finding limited to the explained event. Check other disruptions on their own evidence.'],
  ['Authority confirms a scoped issue','Defined scope','Use the authority’s affected function and dates. Wider effects still require evidence.'],
  ['Confirmed cryptographic cause','Shared cause confirmed','Independent authorities link failures at separate operators to the same change in cryptographic security. Coordinate action for the named functions and dates. Check this customer’s records separately.']]],
 ['Service', 'What can users complete?',[
  ['No verified observation','Availability unknown','Get records of completed work and the outstanding queue from the relevant operators.'],
  ['One service interrupted','Local disruption','Apply continuity procedures to the affected service and check its dependencies.'],
  ['Independent operators disrupted','Multiple disruptions','Coordinate the response. Check which services rely on the same suppliers and which alternatives remain available.'],
  ['New work and backlog verified','Service operating','The queue has cleared for the observed service. Review deadlines and disputed records separately.']]],
 ['Custody','Do assets cover claims?',[
  ['Reconciliation pending','Balance unresolved','Compare assets and customer liabilities at the same time, in the same units and for the same entity.'],
  ['Assets and claims reconcile','No measured gap','Aggregate assets cover the recorded claims in this comparison. Verify any disputed instruction separately.'],
  ['Asset shortfall documented','Shortfall observed','Preserve dated reconciliations. Establish the responsible entity, possible recoveries and the amounts still owed.']]],
 ['Payment','When could the payee use the funds?',[
  ['Payee receipt unverified','Delivery unknown','Check the recipient’s usable balance, the amount and the agreed time. An internal credit is insufficient.'],
  ['Named payee received funds on time','Deadline met','The named payee had the agreed amount on time. Verify separately who approved the payment and whether anyone was deceived.'],
  ['Deadline missed, receipt unresolved','Deadline missed','Confirm what is still due. Document the consequences and arrange help. A missed cutoff alone cannot establish a permanent loss.'],
  ['Upcoming deadline at risk','Deadline at risk','Arrange help through a known channel now. Ask the provider to reconcile the original instruction before considering a second payment. No deadline has passed yet.'],
  ['Payee confirms full late receipt','Paid late','Match the receipt to the instruction. The payee has the funds. Check for duplicate payments, extra costs and any harm from the delay.']]],
 ['Privacy','What happened to past records?',[
  ['Exposure undetermined','Exposure unknown','Identify sensitive periods, retained copies and missing evidence. A working service does not resolve this.'],
  ['No disclosure in reviewed scope','Review bounded','Record which periods and copies were reviewed. Keep unexamined data outside this finding.'],
  ['Disclosure confirmed','Disclosure observed','Determine affected people and applicable duties. Restoring access cannot retrieve copies already disclosed.'],
  ['Copy lost, access unknown','Missing copy','Assess sensitivity, who could have received it, continued access to essential records and any immediate duties. The loss alone cannot establish that someone read it.'],
  ['Earlier safeguard now in doubt','Reassess earlier loss','New evidence calls an earlier assessment into question. Check whether it applies to this missing copy. Revisit duties and support needs promptly. Readable disclosure remains unconfirmed.']]],
 ['Approval','Who approved the instruction?',[
  ['Approval unverified','Authority unresolved','Check who could approve this specific amount, payee and purpose at the time. A signature record alone may leave that open.'],
  ['Independent records support approval','Approval supported','Keep the independent records supporting this instruction. Check whether the payer understood who would benefit and why.'],
  ['Payer disputes the instruction','Approval disputed','Preserve the instruction and the payer’s account separately. Refer the dispute for review without presuming the cause.'],
  ['Payer approved under deception','Deception reported','Document the purpose the payer understood. Check the applicable fraud process and whether reimbursement is available.'],
  ['Signer exceeded individual limit','Additional approval needed','Verify the policy in force and any required co-approval or documented exception at the time. Confirmed identity and receipt alone cannot resolve authority.']]]
];
// The third field selects a starting question for the reader. It never determines a conclusion.
const examples = [
 ['A rumor spreads',[0,0,0,0,0,0],0],
 ['Deadline approaching',[0,1,0,3,0,1],3],
 ['Paid after the cutoff',[0,1,0,4,0,1],3],
 ['A local delay',[1,1,1,2,1,1],1],
 ['A wider outage',[0,2,0,2,0,0],1],
 ['Custody gap',[2,3,2,1,1,0],2],
 ['Missing archive',[0,3,1,1,3,1],4],
 ['Archive warning',[0,3,1,1,4,1],4],
 ['Records exposed',[0,3,1,1,2,1],4],
 ['Disputed signature',[0,3,1,1,1,2],5],
 ['Approval limit',[0,3,1,1,1,4],5],
 ['Deceived payer',[1,3,1,1,1,3],5],
 ['Cause confirmed',[3,2,0,2,0,0],0],
 ['Payee received funds',[3,2,0,1,0,0],3]
];
function interpret(values){
 return lenses.map(([name,question,items],i)=>{
  const [fact,headline,reason]=items[values[i]];
  return {name,question,fact,headline,reason,flag:(i===0?values[0]===3:i===1?[1,2].includes(values[i]):i>1&&values[i]>=2)};
 });
}
if(typeof module !== 'undefined') module.exports={lenses,examples,interpret};

// Each option has one directly relevant observation or decision test.
// Resolve the titles in the embedded review, so moving chapters does not break links.
const evidencePaths = [
 [
  ['A false report and its correction','The fifteen-minute warning'],
  ['How to separate a local cause from a wider incident','What counts as independent confirmation?'],
  ['How to interpret an official notice','Read each claim at its own level'],
  ['How a confirmed cause changes the response','What if authorities confirm a common cryptographic cause?']
 ],
 [
  ['What to ask the service owner','What a service owner should ask for'],
  ['What happens to the queue','Change the assumptions'],
  ['How a shared dependency can fail','6. Two copies can share one operational failure'],
  ['What remains after reopening','The all-clear checklist']
 ],
 [
  ['What an auditor can confirm','What an assurance report buys you'],
  ['How a balanced pool can hide a dispute','What if the pooled assets are intact?'],
  ['What a claim can restore','A return measured against an allowed claim']
 ],
 [
  ['Why equal totals can mislead','Four payments out, four receipts back, one person still waiting'],
  ['When settlement leaves a dispute open','Can a payment be final while a dispute stays open?'],
  ['A missed deadline despite settlement','2. A system settles every payment but misses a deadline overseas'],
  ['How to help without paying twice','What if the original payment is still pending?'],
  ['What stays open after receipt','What if the original payment is still pending?']
 ],
 [
  ['Which records still matter','Four real clocks'],
  ['When to revise the finding','What to preserve and when to revise'],
  ['Who else might be affected','Can a disclosure affect people without accounts?'],
  ['When the affected group grows','What can a lost backup tell us?'],
  ['What can change an earlier decision','When should an old privacy decision be reopened?']
 ],
 [
  ['What to retain for a later review','What a signed archive must preserve'],
  ['What approval actually covers','Keep the evidence separate'],
  ['How independent evidence changes the case','Would the conclusion survive without that record?'],
  ['How reimbursement rules differ','Three legal contexts'],
  ['When a valid signature is insufficient','What if everyone agrees who signed?']
 ]
];

// Questions raised by combinations are separate from the six single-observation findings.
// Each note cites only the fields it depends on. Do not infer a common cause or a loss total.
function together([report,service,custody,payment,privacy,approval]){
 const notes=[];
 const add=(key,label,body)=>notes.push({key,label,body});
 const delivered=payment===1||payment===4;
 const interrupted=service===1||service===2;
 if(payment===3||payment===2){
  const deadline=payment===3?'The cutoff is close.':'The deadline was missed. Receipt remains unresolved.';
  const action=[
   'Arrange help while checking both authority and the original payment status.',
   'Tell the recipient and arrange assistance. Check the first payment before considering another.',
   'Escalate the dispute now. Arrange assistance separately from the contested payment.',
   'Contact the provider’s fraud team immediately. Treat the request for urgent payment as potentially deceptive.',
   'Ask the authorized team to handle the deadline while it verifies whether anyone else approved the amount.'
  ][approval];
  add('deadline','Payment and approval',deadline+' '+action);
 }else if(approval>=2){
  const receipt=payment===4?'Late receipt settles the delivery question only.':payment===1?'The recipient had the money on time.':'Delivery remains unknown.';
  const reason=[
   'Report the dispute promptly. Preserve the instruction and the payer’s objection.',
   'Report the deception promptly. The payer’s approval leaves the stated purpose in doubt.',
   'Check for a second approval or exception covering this amount when the signer exceeded the limit.'
  ][approval-2];
  add('authority','Payment and approval',receipt+' '+reason);
 }else if(payment===4){
  add('late','Delivery and timing','The principal arrived late. Check for interruption costs and duplicate payments before closing the case.');
 }else if(interrupted&&payment===1){
  add('single','Delivery and service','This recipient met the deadline. Find out who else is still waiting before calling the disruption over.');
 }else if(service===3&&payment===0){
  add('missing','Service and delivery','The queue cleared. Check for a missing credit at the receiving institution before closing the individual case.');
 }
 if(custody===2){
  add('gap','Custody and payment',delivered?'One payment arrived. Check whether it came from the affected pool and whether the comparison already reflects it.':'Establish whether this instruction is in the shortfall calculation before adding any payment amount to the gap.');
 }else if(custody===1&&(approval===2||approval===4)){
  add('pool','Custody and approval','A balanced pool can conceal a disputed allocation. Compare individual entitlements before and after the instruction.');
 }else if(custody===0&&service===3){
  add('unsettled','Service and custody','The service is operating. The operator still needs an independent comparison of holdings with customer claims.');
 }
 if(privacy>=2){
  const prefix=service===3?'The service works now. ':interrupted?'Run the privacy review alongside service recovery. ':'Review the records separately. ';
  const action=['Identify who needs help with the confirmed disclosure.','Track down the missing copy and check access. Whether anyone read it remains unknown.','Reopen the earlier decision for the affected copy. Readability remains unknown.'][privacy-2];
  add('records','Privacy and service',prefix+action);
 }
 if(service===2){
  add('several','Service and cause',[
   'The disruptions warrant coordination. Check whether a shared provider explains both before attributing the cause.',
   'Which operators does the local explanation cover? Keep the others open until their evidence agrees.',
   'Compare the advisory’s affected functions and dates with each operator’s disruption. Coincidence alone cannot link them.',
   'Coordinate the response at the named operators. Match the customer’s route and dates before attributing an individual payment problem to that cause.'
  ][report]);
 }else if(report===3){
  add('scopeMatch','Confirmed cause and customer scope',[
    'Find out whether this customer used an affected service. A shared cause elsewhere leaves local availability open.',
    'Match this interruption to the affected operators, function and period before linking it to the confirmed cause.',
    '',
    'Service has resumed in the reviewed scope. Keep the wider response open until the responsible parties verify the affected functions.'
  ][service]);
 }else if(service===1&&report===0){
  add('local','Service and cause','Act on the confirmed interruption. Verify the wider report separately through a known channel.');
 }
 if(!notes.length||(report===3&&service===3&&custody===1&&payment===1&&approval===1&&privacy===1)){
  if(service===3&&custody===1&&payment===1&&approval===1&&privacy===1){
   add('bounded','Scope of closure','The checks support closing these items within their stated scope. Record which accounts, copies and dates the review covered.');
  }else{
   add('scope','Scope of evidence',[
    'Verify the report independently. Ask which specific record, account or deadline changed for the customer.',
    'Limit the explanation to the event it covers. Identify any other customer issues that still need evidence.',
    'Match the advisory to the customer’s product and date. A warning by itself cannot establish a loss.'
   ][report]);
  }
 }
 return notes;
}
if(typeof module!=='undefined')module.exports.together=together;
