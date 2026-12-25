"""Structured case files. Run build.py to deal cards and seal the separate key."""
from datetime import datetime, timezone
import json
from pathlib import Path
BASE = Path(__file__).resolve().parent
H=60
D=1440
GATES=[15,H,D,7*D,30*D]
NAMES=['15 min','1 hour','24 hours','7 days','30 days']
cases=[]
def dt(s):
    return datetime.strptime(s,'%Y-%m-%d %H:%M').replace(tzinfo=timezone.utc)
def start(code,title,claim,clock,anchor,note,loss,lossnote,family=''):
    cases.append(dict(code=code,title=title,claim=claim,clock=clock,anchor=anchor,note=note,
                      loss=loss,lossnote=lossnote,family=family,kind='Fiction' if family else 'History',events=[]))
def card(at,by,body,refs='',*,claim='',service='',firms='',price=False,root=''):
    c=cases[-1]
    if isinstance(at,str):
        at=int((dt(at)-dt(c['clock'])).total_seconds()//60)
    assert 0<=at<=30*D and (not c['events'] or c['events'][-1]['at']<=at), (c['code'],at)
    c['events'].append(dict(at=at,by=by,body=body,refs=refs.split(),claim=claim,
                     service=service.split(),firms=firms.split(),price=price,root=root or by))
# History. UTC dates below are the assigned admission times, not a claim about readership.
start('H1','The approval that came later',
      'The regulator authorized the approval message when it first appeared.',
      '2024-01-09 21:11','Start at the reported minute of the original post. The January 12 chronology reconstructs the public posts only. The January 10 date-only decision enters after that Eastern day ends.',
      'The chair and the agency speak for the same regulator. The market report adds a price observation. Approval the following day concerns a different event.',
      'open','No customer-level trade or recovery record establishes a remaining balance. A price reversal alone cannot do that.')
card(0,'Regulator account','A post on the US securities regulator’s account says that spot bitcoin funds have received approval. The packet contains no matching order.','sec0',root='original-post')
card(15,'Chair’s account','The chair’s account says the agency did not authorize that post and has yet to approve the products.','sec0',claim='no',root='SEC')
card(31,'Agency account','The original account now warns that someone else gained control of it.','sec0',claim='no',root='SEC')
card(37,'Market desk','A financial publication reports a sharp bitcoin rise followed by a drop. Its reporter also checked the post with the agency.','sec2',price=True,root='price-report')
card('2024-01-11 05:00','Official statement','A new, dated decision approves listing and trading of several spot bitcoin products. It describes the decision on the following day.','sec3',root='SEC')
card('2024-01-13 05:00','Agency chronology','The agency’s review records the first message and its two corrections in that order. It describes the original message as unauthorized.','sec0',claim='no',root='SEC')

start('H2','The payment partnership',
      'The retailer issued the announcement of a new digital payment partnership.',
      '2021-09-13 13:30','The initial wire time is reconstructed from reporting. The withdrawal was timestamped. A same-day article with no explicit timezone is held to the next New York midnight. The retailer page carries a September 14 heading.',
      'The distributor can withdraw a release without knowing what the retailer agreed to. Keep the claim open until the attributed denial. Multiple syndicated pages represent one release.',
      'open','No file of individual trades, customer balances or compensation appears here.')
card(0,'Distribution service','A release bearing a major retailer’s name announces a payment partnership with a digital currency. It attributes quotes to both sides.','wal3 wal1',root='release')
card(108,'Distribution service','The distributor tells readers to disregard the earlier announcement. The notice does not explain the retailer’s position.','wal2',root='wire')
card('2021-09-14 04:00','Publication review','A reporter traces multiple copies back to the release, reports a sharp jump in the currency and cites another newsroom’s direct check with the retailer. The retailer denied issuing it.','wal1',claim='no',price=True,root='retailer')
card('2021-09-15 05:00','Retailer','The company calls the release false and denies a relationship with the currency.','wal0',claim='no',root='retailer')

start('H3','The bank and the reserve',
      'The issuer reported that $3.3 billion of its reserve was still at the failed bank.',
      '2023-03-11 04:12','Begin at the updated article, 23:12 EST on March 10. The California notice enters after the local day. The March 12 decision uses EDT. The later acquisition enters after March 27 in North Carolina.',
      'The institution named in the reserve disclosure is the bank already in receivership. Exposure does not add a second distressed group. The second bank appears in the joint government statement. No direction of contagion is established.',
      'open','Deposit protection and an acquisition establish no final payment record for every holder of the reserve-backed token. Equity and creditor outcomes are separate.')
card(0,'Financial publication','An issuer reports that $3.3 billion of reserve cash remains at a bank now in receivership. Wires requested before the failure had yet to clear.','svb1',claim='yes',service='SVB',firms='SVB',root='issuer')
card('2023-03-11 08:00','State supervisor','The state confirms taking possession of that bank and appointing a federal receiver.','svb0',firms='SVB',root='California')
card('2023-03-12 22:15','Joint official release','Authorities announce protection for depositors at the first bank and a second bank that regulators closed that day. They distinguish depositors from shareholders and certain creditors.','svb2',firms='SVB Signature',root='joint')
card('2023-03-12 22:15','Central bank','The central bank announces an additional lending facility for eligible institutions. It names no third borrower in this packet.','svb3',root='Fed')
card('2023-03-28 04:00','Acquiring bank','A buyer reports an agreement covering all customer deposits of the first bridge bank and substantially all its loans.','svbc2',root='buyer')

start('H4','A rescue with one distressed target',
      'The supervisors said the bank met their capital and liquidity requirements on the day of their first statement.',
      '2023-03-15 23:00','Begin at midnight in Zurich after the March 15 statement. Admit subsequent date-only statements after the respective Zurich days end. The bank announcement follows its local dateline.',
      'A statement about regulatory requirements at one instant does not guarantee durable funding. Intent to borrow is weaker than a rescue decision. Count the target once. Neither the buyer nor a lender becomes another distressed firm merely by participating.',
      'open','The regulator announced a write-down of about CHF 16 billion in AT1 debt. This is a specific loss decision. These documents do not measure the holders’ ultimate net recoveries or settle later disputes.')
card(0,'Joint supervisory statement','Supervisors say a bank meets capital and liquidity requirements. They describe pressure on its shares and debt and offer liquidity if needed.','cs1',claim='yes',root='joint')
card('2023-03-16 23:00','Bank announcement','The bank announces an intention to borrow up to CHF 50 billion through two facilities. The announcement does not say how much cash has arrived.','cs2')
card('2023-03-19 23:00','Supervisor','The supervisor cites large client outflows, approves an emergency takeover and announces that extraordinary support will trigger a write-down of around CHF 16 billion of AT1 debt.','sw0',firms='CS')
card('2023-03-19 23:00','Central bank','The central bank describes liquidity available for the transaction. Eligibility of both parties does not identify a draw by either one.','sw13')

start('H5','Two firms in a single announcement',
      'The treasury signed separate capital support agreements for two housing finance firms.',
      '2008-09-07 15:00','Use the expiry of the Treasury fact sheet embargo as a reconstruction of release availability. It does not establish actual distribution. Hold the dated regulator statement until the next Eastern midnight.',
      'One document names two subjects of signed extraordinary support. Insisting on two news outlets would delay a warranted breadth call. The planned opening of business is compatible with extraordinary support.',
      'open','The financing terms and changes to control do not identify an unpaid customer amount or a final recovery.')
card(0,'Treasury fact sheet','The treasury reports entering separate senior preferred stock purchase agreements with each of two housing finance companies. The commitments back their net worth.','ff16',claim='yes',firms='Fannie Freddie',root='Treasury')
card('2008-09-08 04:00','Housing regulator','The regulator announces conservatorship of both firms and says their businesses are expected to open normally on Monday.','ff0',firms='Fannie Freddie',root='FHFA')

start('H6','The proposed buyer',
      'A binding commitment to acquire the exchange was already in place when the first report arrived.',
      '2022-11-08 18:12','Start with the report of the staff message at 13:12 EST. Later articles with edit times use the edited edition. The CEO and reports of his staff message have a common source.',
      'The withdrawal stop is evidence about the exchange. A potential buyer is not another distressed firm. A separate lender’s own restriction later establishes breadth. The withdrawal of a proposal comes after the 24-hour gate.',
      'open','Proceedings identify claims and liabilities. No dated settlement for the affected customers in this file establishes a remaining loss.')
card(0,'Market desk via wire','A staff message seen by a wire service says exchange withdrawals have effectively stopped after around $6 billion in net outflows. The story describes a prospective acquisition.','ftxa0',service='FTX',firms='FTX',root='CEO')
card('2022-11-09 00:24','Prospective buyer','A report quotes the buyer describing a nonbinding letter of intent and a liquidity shortage at the exchange.','ftxa5',claim='no',root='buyer')
card('2022-11-09 21:33','Prospective buyer','The prospective buyer says it will not proceed with the acquisition.','ftxlate0',root='buyer')
card('2022-11-11 02:04','Separate lender','A lender says it is pausing customer withdrawals because of uncertainty surrounding the exchange and an affiliate.','ftx0',service='BlockFi',firms='BlockFi',root='lender')
card('2022-11-11 17:00','Court coverage','The exchange group has filed for bankruptcy protection.','late11',firms='FTX',root='FTX filing')
card('2022-11-29 01:59','Court coverage','A report on a collateral dispute describes the lender’s own bankruptcy petition.','lateb3',firms='BlockFi',root='BlockFi filing')

start('H7','Payment delays across banks',
      'A common supplier’s update caused outages for multiple customers of that supplier.',
      '2024-07-19 22:46','Begin at the first article’s last modification. Use the later edition of the second report. Admit the supplier’s July 22 filing after the US Pacific day.',
      'The same report carries two distinct bank observations. A service problem can have broad reach without evidence of acute funding distress. The supplier’s filing addresses its own customers generally, not every transaction.',
      'open','Service restoration at one bank gives no ledger of every delayed payment, fee or refund.')
card(0,'Banking desk','A bank confirms problems making some payments. A second bank is having transfer difficulties. The report describes a widespread technology outage across several industries.','cr3',service='CBA ANZ',root='bank-reports')
card('2024-07-19 23:55','Follow-up desk','The first bank says all services are available. Another bank reports online access returning while some transactions may still take longer.','cr8',root='bank-followup')
card('2024-07-23 07:00','Supplier filing','A technology supplier says its update caused outages for a number of its customers. The filing does not reconcile individual payments.','cr12',claim='yes',root='supplier')

start('H8','Back online for whom?',
      'The exchange reported restoring service after a platform-wide interruption.',
      '2024-05-14 04:19','Use the reported 04:19 UTC announcement, distinct from a reported 04:15 onset. The recovery message is reconstructed at its public minute. Later newsroom copies enter at their edit time or after the dated reporting day in UTC.',
      'An announcement is evidence that the exchange reported recovery. The reported time of a public message differs from a status page time. Individual complaints may describe a narrower problem and are not an audited sample.',
      'open','No user-level reconciliation appears here. Neither an outage nor residual complaints prove an unrecovered monetary loss.')
card(0,'Exchange alert','A digital asset exchange reports a platform-wide outage.','cb23',service='Coinbase',root='exchange')
card('2024-05-14 07:34','Exchange message','The exchange says it has fully recovered.','cb24',claim='yes',root='exchange')
card('2024-05-14 07:55','Financial publication','A financial newsroom cites the same message and reports seeing a service-unavailable error earlier.','cb24',root='exchange')
card('2024-05-14 19:05','Second publication','A separate account puts the outage start at 04:15 UTC and the return to use at 07:42 UTC, citing the status page.','cb27',root='exchange')
card('2024-05-15 00:00','User reports','A report describes users still complaining about transfers or withdrawals after the recovery message. It does not establish how many were affected.','cb23',root='complaints')

# Counterfactuals share events by construction, up to and including the named gate.
# No real organizations, incidents or individuals appear in these invented files.
def simulation(code,title,claim,note,loss,lossnote,family):
    start(code,title,claim,None,'Constructed exercise. Elapsed times, organizations and amounts are invented. No inference about technical feasibility or frequency is intended.',note,loss,lossnote,family)

def bulletin(code,title,authentic,broad,loss,lossnote):
    simulation(code,title,'The research institute issued the circulating bulletin about an AI result.',
      'An authentic bulletin would establish authorship only. The issue for customers is what their providers actually did. The other three files in this family start with identical evidence through one hour.',
      loss,lossnote,'Bulletin')
    card(0,'News alert','A screenshot bearing a research institute’s crest says an AI result has implications for digital signatures. No signed statement has reached the desk.',root='image')
    card(7,'Broadcast desk','A presenter cites two technology outlets. Both link to the same screenshot. The institute’s press desk has been asked to respond.',root='image')
    card(14,'Market data','A digital asset index has fallen 8% since the first alert. There is no statement from any trading venue in this update.',price=True)
    card(41,'Custody provider','One custodian has temporarily stopped outgoing transfers while it checks its procedures. It gives no liquidity reason for the hold.',service='Port')
    card(89,'Institute press office',
         'The institute confirms issuing the bulletin. It says the public summary describes a limited study and does not report a customer loss.' if authentic else
         'The institute denies issuing the bulletin and says the circulating image does not represent its findings.',
         claim='yes' if authentic else 'no')
    if broad:
        card(220,'Custody provider','The same custodian now says a funding partner did not renew its credit line. It has halted withdrawals because it lacks ready cash.',service='Port',firms='Port')
        card(13*H,'Financial supervisor','An independently owned settlement firm has entered receivership after failing to obtain funding. It settles payments for the custodian.',firms='Harbor')
    else:
        card(220,'Custody provider','The custodian resumes outgoing transfers. It publishes queue totals and says the suspension was a precaution.',root='Port')
        card(13*H,'Settlement firm','The settlement firm reports completing its ordinary settlement cycle. The desk has no list of individual credits.')
    if code=='F1':
        card(3*D,'Review desk','A reconciliation links the full queue of 80 transfers to recipient credits. Three delay fees are still under review.')
        card(30*D,'Account review','All 80 recipients confirm the credits and the three fee refunds are posted. This defined queue is the review population.')
    elif code=='F2':
        card(3*D,'Administrator','The receiver estimates the queue at 80 transfers. It has yet to publish the amounts released.')
        card(30*D,'Account review','A matched ledger for the 80 recipients shows $84,000 due, $71,000 received and no other credits through day 30. Further recovery is possible.')
    elif code=='F3':
        card(3*D,'Review desk','All 80 transfers have settled at the intermediary. Only 77 recipients have acknowledged receipt.')
        card(30*D,'Account review','The remaining three recipient records are unavailable. The intermediary reports no open transfers.')
    else:
        card(3*D,'Administrator','An emergency transfer to another provider is approved. The receiver has yet to confirm whether creditors will be paid in full.')
        card(30*D,'Account review','All 80 recipients confirm full credit, including every documented fee refund. The equity investors are outside this review.')

bulletin('F1','False bulletin, precaution lifted',False,False,'clear','All 80 transfers and the three fees are reconciled. This says nothing about other customers or people who sold in a panic.')
bulletin('F2','False bulletin, real shortfall',False,True,'gap','The 80 recipients are short $13,000 at day 30. The ledger leaves further recovery possible. Nothing proves the headline caused the credit decision.')
bulletin('F3','Real bulletin, incomplete receipts',True,False,'open','Three recipients are unverified. A zero queue at the intermediary cannot settle the remaining question.')
bulletin('F4','Real bulletin, rescued customers',True,True,'clear','Two groups needed help, yet the defined group of 80 was paid in full. The outcome for shareholders is a separate question.')

def payroll(code,title,loss,lossnote):
    simulation(code,title,'The clearing operator suspended the entire payroll network.',
      'The bank is a customer of the clearing operator. A bank outage and a network stop have different scope. Both versions have identical information through 24 hours.',
      loss,lossnote,'Payroll')
    card(0,'Payroll bureau','Four employers say wages have not arrived. A forwarded note attributes the delay to a nationwide network stop.',root='forward')
    card(9,'Employer group','All four payroll teams use the same bank. A fifth manager forwards the note without supplying a payment receipt.',root='forward')
    card(49,'Clearing operator','The operator denies suspending the network. It publishes current settlement totals and says other banks are still clearing.',claim='no')
    card(3*H,'Originating bank','One payroll batch missed its cutoff. The bank identifies a processing backlog. It has yet to explain how missing credits will be reconciled.',service='Oak')
    card(20*H,'Employee representatives','The four employers count 120 people still waiting. They all sent the same payment file through the bureau.')
payroll('F5','A single delayed payroll','gap','Eight people have $320 of verified, still unreimbursed fees at day 30. All wages arrived. Even one service problem can impose real costs.')
card(2*D,'Originating bank','The bank reprocesses the batch. Recipients confirm all 120 wage credits. A complaint team logs late fees.')
card(30*D,'Ombudsman','Eight of the workers document a total of $320 in delay fees. Their claim records show no reimbursement at the cutoff.')
payroll('F6','A later funding shock','gap','The outstanding principal is $9,600 at the cutoff. The shared note was wrong. The funding shock appears in later, separate decisions.')
card(2*D,'Originating bank','The bank suspends withdrawals after losing short-term funding. The original payroll batch remains unresolved.',service='Oak',firms='Oak')
card(7*D-5,'Supervisor','The supervisor appoints a receiver for a separately owned payroll finance company that depended on the bank’s credit line.',firms='Elm')
card(30*D,'Ombudsman','Employee records account for all 120 workers. Six remain unpaid for $1,600 each. Claims are still open.')

def credit(code,title,loss,lossnote):
    simulation(code,title,'An emergency buyer had signed a binding agreement to acquire the failed lender before the first notice.',
      'The receiver is a source of evidence, not another distressed firm. A conditional bid is distinct from a signed acquisition. These paths share an opening through 15 minutes.',
      loss,lossnote,'Credit')
    card(0,'Supervisor','A regional lender has entered receivership after losing wholesale funding. The receiver says branches will open. A broadcaster reports a binding sale.',firms='Fir')
    card(11,'Press review','Three websites repeat the broadcaster’s report. None provides a document or names a buyer.',root='broadcast')
credit('F7','A signed rescue and a late second failure','clear','All 42 sampled depositors have full credit. The second failure is outside the seven-day window even though it belongs in the follow-up.')
card(55,'Receiver','The receiver releases the signed acquisition agreement. Its effective signature predates the first notice.',claim='yes')
card(18*H,'Acquirer','Branches open under the new owner. The buyer reports a transfer of customer deposits.')
card(7*D+5,'Supervisor','A second separately owned lender in the region enters receivership. The announcement is five minutes after the week closes.',firms='Beech')
card(30*D,'Auditor','All 42 sampled depositors at the first lender have received their full balances. No one has audited the second lender’s accounts here.')
credit('F8','Two failures before lunch','open','A promise for insured balances says nothing conclusive about uninsured balances or individual delivery.')
card(32,'Supervisor','A second lender enters receivership in the same regional funding shock. Each institution has a separate owner.',firms='Beech')
card(56,'Receiver','The receiver says negotiations were preliminary and no buyer signed an agreement before the first notice.',claim='no')
card(6*D,'Deposit insurer','The insurer says insured balances will be available. It provides no records of individual credits.')
card(30*D,'Audit request','The requested report of customer credits is still missing. The only document supplied is a copy of the insurer’s earlier promise.')

if __name__=='__main__':
    print(len(cases),'cases and',sum(len(c['events']) for c in cases),'cards')
