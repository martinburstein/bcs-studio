# Reopened at noon. Who is still waiting at four?

Suppose a payment processor pauses to resolve an authorization concern. Two hours later it reopens with **200 requests waiting**. Another 100 arrive each hour. The processor can now finish 125 each hour.

By 4 p.m. it can complete 500 of the 600 requests. If old work goes first, every original request clears. If it always handles new arrivals first, **100 of the original 200 requests are still waiting**. The processor could report the same throughput either way. If each original request is due at four, that difference matters.

## Change the assumptions

The numbers here are hypothetical. Try reducing the number of hours before the deadline. Then change how many requests an independent alternative can finish during the pause. The calculation assumes the main processor resumes safely. It cannot decide when that is appropriate.

**How to read the result.** The first calculation covers Plan A. Each hour brings one batch of equally sized requests before processing. Each completed request leaves the queue exactly once. An alternative route can finish requests during the pause. Once regular service resumes, the stated hourly capacity is the total across all routes. The model assumes work continues whenever cases are available. There is no pre-existing queue, rework or downstream delay.

The minimum hourly capacity is the number of requests waiting at reopening plus all new arrivals through the deadline, divided by the hours available and rounded up. At the initial settings it is **150 per hour**. Processing 100 per hour keeps pace with new arrivals while the total waiting stays at 200. Some or all of those waiting at the end may be different customers.

**How much backup is enough?** At the initial settings, the regular route has 25 places to spare each hour after reopening. That leaves 100 places over four hours for the original 200 requests. For all requests to finish on time, the backup must complete the other 100 during the two-hour pause. Try 50 per hour, then 49. The second case leaves two requests waiting. A backup advertised at 50 per hour helps only to the extent that the actual requests are eligible and can be completed.

If regular capacity falls below new arrivals, even an empty queue at reopening cannot ensure clearance. Under this model the backup stops when regular service resumes. An alternative that can work alongside regular service after reopening would change the total capacity in that period.

Both plans compare capacity. It gives no authority to favor newer requests or disregard due dates. A completion here is a processed request. Receipt, authorization and eventual redress require further evidence.

### What if completed work needs a second check?

**Plan B** assumes that a backup can serve a customer during the pause, but the regular team must reconcile the record after reopening. Both tasks share a deadline. A unit of work is the effort to handle one normal request. A half-unit check consumes half that time. This model assumes the work can be split across hours and every backup record is available at reopening.

With the initial demand and capacity, select **Try the minimum** under Plan A. The backup handles 50 an hour, or 100 in total. The regular team can just finish its 500 requests. In Plan B, checking the 100 records at half a unit each adds 50 units. The team would need 138 whole units of hourly capacity, rounded up from 137.5.

| Time for one check | Minimum backup rate during the two-hour pause, with regular capacity fixed at 125 per hour |
|---|---|
| No check | 50 per hour |
| One quarter of a regular request | 67 per hour. At 66, the team falls one unit short. |
| Half | 100 per hour, covering every arrival |
| Three quarters | No feasible rate. Even with full coverage, 400 new requests and 150 units of checking exceed the 500 available. |
| As long as a regular request | No feasible rate. The backup helps earlier customers but leaves the same total workload after reopening as no backup. |

**Decision.** Ask who will check the records, how long each check takes and whether that team is already counted in the main capacity. A shortage of 50 units does not identify 50 unpaid customers. Some of the unfinished work could concern services already delivered. Separate staff, staggered deadlines or missing records would change the model.

### What a real return from paper involved

The [Northern Care Alliance’s debrief](https://committees.oldham.gov.uk/documents/s133794/NCA%20IT%20Outage%20Critical%20Incident%20Debrief%20Report.pdf#page=5) after its [May 2022 outage](https://committees.oldham.gov.uk/ieListDocuments.aspx?CId=457&MID=8572) describes an NHS trust matching paper forms to follow-up appointments and checking transcription of handwritten radiology records. Some dictated notes still needed to be matched to patients. Many recordings had been loaded on the same date, so staff had to listen to identify priorities in the queue. The early £675,000 estimate for managing the disruption and recovery excluded lost activity and catching up on backlogs.

A separate [study by Larsen and colleagues](https://pmc.ncbi.nlm.nih.gov/articles/PMC7647128/) found 76 patient safety reports explicitly linked to electronic record downtime. Of those, 35 described procedures missing or not followed, 21 described successful use and 20 lacked enough information to tell. Reports selected for a safety concern cannot estimate success across all care during outages. Reporting itself can become harder during an interruption.

The [US SAFER contingency guide, practices 1.3 and 1.5](https://healthit.gov/wp-content/uploads/2025/01/SAFER-Guide-2.-Contingency-Planning-Final.pdf#page=12), addresses reconciliation of paper records and temporary patient identifiers. A useful question for any service changing how it authenticates records is whether the recipient, original timing, urgency and follow-up decision survive the return to normal systems. The fictional workload assumptions above are independent of the clinical examples.

### Will the backup provider have space for everyone?

A hospital can keep its own systems running and still experience a longer queue. [Dameff and colleagues, Tables 2–3](https://cyberhealth.ucsd.edu/_files/dameff_2023_oi_230381_1682948883.13075.pdf), followed two emergency departments near four San Diego hospitals disrupted by a 2021 ransomware incident. They studied three equal periods of four weeks. Each return visit counted separately. They excluded people who left before triage.

| Visits at the two neighboring departments | April 3–30, before | May 1–28, disruption and recovery | May 29–June 25, after restoration |
|---|---:|---:|---:|
| Emergency visits | 6,114 | 7,039 | 6,704 |
| Left after triage, before clinical evaluation | 158 | 360 | 260 |
| Share of visits, calculated | 2.58% | 5.11% | 3.88% |
| Median minutes from arrival to a treatment area | 21 | 31 | 23 |

**Two recovery judgments.** After restoration, the median wait was only two minutes longer than before the disruption. The share who left after triage was still about 50% higher than before. In the same study, researchers found no comparable delay in the stroke treatment steps they measured. Those cases were relatively few. Seasonality, illnesses and trauma could also have changed demand. The study cannot assign a cause to a particular departure or establish what happened to that patient later.

**A separate comparison.** [Abouk and Powell, JAMA, Table](https://jamanetwork.com/journals/jama/fullarticle/2819300), studied eight disruptive events in California during 2014–20. They compared 17 nearby hospitals with 20 others serving the same areas, adjusting for differences between hospitals and changes over time. Two weeks after an event, the estimated relative change in nearby emergency visits was +6.74% (95% confidence interval +0.13% to +13.35%). For overnight admissions nearby, the interval included zero. Their study selected incidents that disrupted care and did not evaluate health outcomes. Neither study estimates the chance of a cryptographic event.

**Apply this to the payment exercise.** A second processor can handle 150 requests per hour but already serves 100 of its own. Only 50 spare places remain. If two institutions each count on all 50, a shared disruption leaves them 50 short every hour. Ask for reserved capacity under simultaneous demand and measure what happens to existing customers. A tested allocation with enough staff for both workloads would narrow this concern.

## The network is up. Can a customer buy groceries?

On April 28, 2025, the Spanish blackout left the Eurosystem’s TARGET services running normally. The Spanish retail clearing system also remained operational, though some transfers were delayed. At the checkout the picture was different.

[Banco de España, Financial Stability Review 49, pp. 45–52](https://www.bde.es/f/webbe/GAP/Secciones/Publicaciones/InformesBoletinesRevistas/RevistaEstabilidadFinanciera/25/3_FSR49_Apagon.pdf#page=11) used records from payment processor Redsys. Each cell below compares a day with the same weekday on a **different reference date**.

| Recorded activity | Mon Apr 28 vs Apr 7 | Tue Apr 29 vs Apr 22 | Wed Apr 30 vs Apr 23 |
|---|---:|---:|---:|
| Card payments | −55% | +9% | +33% |
| ATM withdrawals | −34% | +114% | +105% |
| Bizum mobile payments | −75% | +78% | +132% |

The bank found that the rebound did not fully offset the drop in card payments. Adding the three percentages across a row would give an unreliable estimate because the reference volumes can differ. The records also miss people who never tried to pay. Some shops closed, some customers waited and some could use another payment method. A fall in payment activity cannot tell us how many attempted transactions failed, how much income was lost or how many people went without food.

**What would an alternative actually cover?**

* **Cash already held.** [Spain’s central bank](https://www.bde.es/wbe/en/noticias-eventos/blog/como-pagamos-cuando-todo-se-apaga-la-experiencia-del-apagon-en-espana.html) describes ATMs that held banknotes but could not dispense them. In a separate [Australian survey for 2025](https://www.rba.gov.au/publications/bulletin/2026/apr/cash-use-in-australia-what-the-2025-consumer-payments-survey-tells-us.html), about three quarters of respondents had cash in their wallets. Among those who did, the median was about A$65. That survey cannot tell us how many Spanish households had enough for a particular purchase.
* **A different way to use a card.** From July 1, 2026, [Sweden’s Riksbank](https://www.riksbank.se/en-gb/payments--cash/payment-preparedness/offline-payments/) reported expanded offline options for essential purchases under an agreement covering participating card issuers. It addresses interruptions to data communications lasting up to seven days and requires a physical card and PIN. This establishes no guarantee for a closed supermarket, loss of power or a separate dispute over whether the payment authority itself can be trusted.

**Whose wait ended?** The [Swedish announcement](https://www.riksbank.se/en-gb/press-and-published/notices-and-press-releases/press-releases/2026/offline-card-payments--the-options-are-now-expanding/) describes most Visa and Mastercard cards issued to adults by participating issuers. A qualifying shopper inserts a physical card and enters the PIN. The terminal stores the approved purchase. Once communication returns, the merchant’s payment provider receives the record and pays the merchant. A shop might count the food as delivered today and the money as outstanding tomorrow. A [contactless approval](timing-and-coverage.md#does-a-successful-tap-tell-us-what-protected-the-sale) on a normal day cannot prove this option would work.

**For the queue exercise above**, give an alternative credit only for work it can finish during the specified incident. If a shop can release groceries while payment settlement waits, count the household served and the outstanding financial obligation separately. The Spanish event concerned electricity and communications. Its observed percentages cannot be used as a forecast of disruption from a cryptographic event.

### Could a digital alternative replace cash in time?

Nigeria’s 2023 banknote change illustrates the risk of withdrawing a familiar payment method before everyone has a usable alternative. It was a currency policy change. The comparison to a hurried change in how customers approve payments is conditional.

The [Central Bank of Nigeria, first quarter 2023, Table 8](https://www.cbn.gov.ng/Out/2023/RSD/FIRST%20QUARTER%202023%20ECONOMIC%20REPORT.pdf), reports the amounts in circulation at two dates. Its accompanying chart uses separate scales. In the same units the changes look like this.

| Currency in billions of naira | December 2022 | March 2023 | Change |
|---|---:|---:|---:|
| Notes and coins | 3,009.51 | 1,678.66 | −1,330.85 |
| eNaira, the digital currency | 2.55 | 4.84 | +2.29 |

The digital amount grew **89.8%**. The increase equaled about **0.17%** of the decline in physical currency by face value. Calculation from the table gives a 44.2% decline in notes and coins. The report’s text says 44.4%. This small discrepancy leaves the comparison intact.

It would be wrong to conclude that digital payments replaced only 0.17% of purchases. The same money can circulate many times, and people also use bank transfers and other services. The [World Bank’s Nigeria Development Update, Box 1.1, p. 4](https://documents1.worldbank.org/curated/en/099062623065078024/pdf/P17990608d087c05f0868f041fca331108b.pdf), reports cash scarcity, higher costs of obtaining cash and barriers to a rapid move online.

**Before retiring an old method**, ask how many households can pay for essentials through another route at the stores they actually use, what it costs, and how many succeed when the old route is unavailable. Growth in balances alone cannot answer this.

### When the fallback helped in an actual outage

[Danmarks Nationalbank, Box 2](https://www.nationalbanken.dk/da/viden-og-nyheder/publikationer-og-taler/analyse/2026/danskerne-betaler-mere-med-mobilen), compares two Danish card disruptions. On July 19, 2025, most card payments could not go through for nearly three hours. During another disruption on May 21, 2026, grocery chains and the Great Belt crossing did better at accepting payments. Several had adopted deferred authorization, so customers could often pay by card or mobile wallet. The bank also identifies other differences, including better preparation and alternative processing for some cards. The comparison cannot isolate the effect of a single change.

| Whose clock? | What the evidence establishes | What remains open |
|---|---|---|
| Shopper | [Nets’ June 5 preliminary account](https://www.nets.eu/Media-and-press/news/Pages/Operational-incident-triggered-by-network-issue.aspx) also reports that fallback arrangements helped, particularly at supermarkets. | Neither account measures how many customers left without goods. The two descriptions cover the same event. |
| Merchant | [The Danish Payments Council, April 13, pp. 3 and 6](https://www.nationalbanken.dk/media/fqgntja5/status-paa-kortbetalingsberedskabet-i-danmark.pdf#page=3), describes an arrangement where the shop releases goods and authorization comes later. For covered Danish-issued cards, participating parties agreed to share losses under predefined crisis conditions. | A later refusal can leave a loss. These sources do not establish that the sharing terms applied on May 21 or give the final merchant loss. |
| Processor | Nets reports a surge of accumulated transactions after connectivity returned and gradual normalization around 2 p.m. The central bank describes disruption until about 2:35 p.m. and again from 4:57 to 5:10. | A broad recovery estimate cannot fix the last affected transaction. The evidence does not assign the backlog to the supermarket fallback. |

**What transfers to a trust problem?** Ask whether the alternative can finish its part and who bears the risk while the next decision waits. In this example the connection failed. If the authority to approve a payment were itself disputed, postponing that approval could leave the underlying question unresolved. A merchant would need a decision under the applicable rules before relying on the same arrangement.

## How can 100% availability coexist with 4,600 delayed payments?

The [Bank of England’s payment statistics, 2026 availability table and notes a–c](https://www.bankofengland.co.uk/payments/payment-and-settlement-statistics) report infrastructure availability separately for urgent and non-urgent CHAPS settlement. Read the footnotes alongside the percentages.

| Month in 2026 | Urgent | Non-urgent | What happened on one day |
|---|---:|---:|---|
| February | 100% | 100% | On February 19 about 4,600 payments were delayed during a period from 6 to about 10 a.m. |
| May | 100% | 100% | On May 5 the Bank reported performance problems affecting settlement and access to its user interface from 6 to 9:15 a.m. |
| July | 100% | 99.94% | On July 15 non-urgent settlement was unavailable for eight minutes at opening. |

The [December 1 annual update, §2](https://www.bankofengland.co.uk/report/2026/annual-update-2026) says that during the incidents covered, all instructions submitted to its real-time gross settlement system settled by the end of the intended value date. All three observations can be true. The infrastructure remained available, processing slowed and settlement finished that day. The February interval gives neither a four-hour wait for every payer nor a count of missed customer deadlines.

**Which backup can carry the load?** The same update describes a Swift-hosted fallback for the Bank’s own system that can handle full settlement volumes. It separately discusses minimum service during a prolonged interruption at Swift. In [October’s industry forum, item 6](https://www.bankofengland.co.uk/minutes/2026/october/rtgs-chaps-industry-forum-13-october-2026), participants discussed the latter situation. The Bank said existing arrangements in that case could handle only the most critical payments. These statements describe different interruptions.

**Apply this to the exercise.** Count an alternative toward capacity only for requests it can actually receive, process and confirm during the assumed disruption. If its independence or capacity is unknown, compare scenarios with and without that capacity. Keep the difference visible as an uncertainty. No finding here attributes a delay to a cryptographic event.

### Did a certificate cause two July outages?

**Count one certificate incident on the evidence available.** The Bank of England’s [2023/24 annual report, Live incidents](https://www.bankofengland.co.uk/report/2024/rtgs-and-chaps-annual-report-2023-24) dates a 91-minute interruption to July 21, 2024. Its [2024/25 report, same section](https://www.bankofengland.co.uk/report/2025/rtgs-and-chaps-annual-report-2024-25) gives July 31. Both identify an expired internal certificate and mention CHAPS and retail settlement. The Bank’s [2024 statistics, note (e)](https://www.bankofengland.co.uk/payments/payment-and-settlement-statistics) give July 31 and the interval 4:39 to 6:10 p.m., exactly 91 minutes. Use July 31 provisionally. The Bank’s reports share a source. Separate incident records for both dates would change the count.

**The July 18 incident was different.** The same statistics, note (d), attribute 245 minutes of CHAPS interruption to a Swift service issue. Retail net settlement continued. On July 31 some retail settlements also ran late. The Bank extended CHAPS by about 90 minutes on July 18 and an hour on July 31. It reported settling all transactions submitted on both occasions. That leaves open whether individual customers could submit on time and whether recipients met earlier deadlines.

**What this tells a payment operator.** Distinguish the [2027 public certificate changes](watchlist.md#could-a-certificate-still-be-valid-when-its-renewal-paperwork-expires) from the internal certificate in this case. Neither a routine expiry nor the [appearance of a warning](warnings.md#what-if-the-warning-and-the-fraud-were-both-real) establishes a breakthrough. Ask who controls renewal on every route, including internal services.

### What must keep working between firms?

The Bank of England’s [November Financial Policy Committee record, paragraphs 49–53](https://www.bankofengland.co.uk/financial-policy-committee-record/2026/november-2026), asks a question that a test at one institution cannot settle. Which minimum activities could the industry collectively maintain after severe disruption? Initial priorities included retail and wholesale payments and settlement of UK government bonds. The committee also wanted firms with the greatest impact on the system to move ahead of the national post-quantum timetable.

**Three documents, one developing program.** The [December 9 meeting notice](https://www.bankofengland.co.uk/news/2026/december/first-meeting-of-the-systemic-resilience-council) records that the Systemic Resilience Council first met on December 2. It separates recovery of banking and payments, recovery of sterling interest rate markets, AI and the ability to change cryptographic protections. The [governor’s December 17 letter, page 3](https://www.bankofengland.co.uk/-/media/boe/files/letter/2026/letter-governor-to-dame-meg-hillier-17-december-2026#page=3), refers back to that meeting. The next meeting was planned for summer 2027. That is a chance to check progress. It carries no promise of published results.

**A question for each participant.** Imagine a firm says it can resume taking instructions by noon. Its customer owes a supplier at 13:00. Ask who can accept the existing instruction, who can establish it has yet to settle, who can complete it and who can verify usable funds before 13:00. If the only evidence is a successful new order, the original payment remains open. If the supplier confirms timely receipt, that settles the delivery question for this payment even if other customers are waiting.

The Bank’s [separate guidance on recovery, sections 9 and 11](https://www.bankofengland.co.uk/prudential-regulation/publication/2026/november/effective-practices-cyber-risk-and-resilience-management-relating-to-artificial-intelligence) recognizes that delaying service for full validation can itself carry risk. Readiness includes how quickly responsible people can make a decision. For a joint exercise, record who can authorize a limited service, which checks are mandatory, what remains suspended, how outstanding records will be reconciled and when the decision must be reviewed. The example and these questions are our interpretation. No exercise result is inferred from the council’s creation.

## What a service owner should ask for

The [CPMI and IOSCO continuity assessment](https://www.bis.org/publications/implementation-monitoring-pfmi-level-3-assessment-fmis-business-continuity-planning.pdf) distinguishes restarting critical technology within two hours from designing for settlement by the end of the disruption day. These are planning objectives for the financial market infrastructures concerned. They are no guarantee about a particular retail transfer.

The [Bank of England’s June 2026 supervisory statement, §2.8](https://www.bankofengland.co.uk/paper/2026/ss/operational-resilience-rpsos-ssps-ss) distinguishes recovery time from the level of disruption that can be tolerated, including the number of users affected and the volume and value of disrupted payments. The [FCA’s 2026 review](https://www.fca.org.uk/publications/good-and-poor-practice/operational-resilience-demonstrating-resilience-practice) warns that some firms assume manual procedures will work at scale without demonstrating that capacity.

Ask for **numbers and value outstanding by original deadline**, the age of the oldest case, completed and rejected requests, and the number of people who could not submit a request. Compare those figures with a normal day. Check recipient confirmations separately. If few cases remain but they represent most of the value or all of an urgent group, the aggregate understates the harm.

## What if the original payment is still pending?

Suppose a supplier needs $70 by noon. A bank interruption has left the status of one authorized payment unclear. The supplier may need help before noon. Sending a second payment while the first can still complete risks paying twice.

| Time in the exercise | What changed | What the team can do |
|---|---|---|
| 11:40 | The supplier reports no usable funds and a critical delivery is at risk. | Escalate through a known channel. Confirm the cutoff and whether the delivery can continue while the provider reconciles the original instruction. Preserve the original deadline even if the supplier grants more time. |
| Noon | The original cutoff passes with no receipt. | Record a missed deadline. Confirm whether the delivery stopped and who needs assistance. An uncertain status cannot establish a permanent $70 loss. |
| 12:15 | The supplier confirms the full $70 arrived. | Close the outstanding principal if the payment matches. Keep any service interruption, extra cost, duplicate credit or authorization dispute open until separately resolved. |

**Why the handoff matters.** [Federal Reserve Financial Services](https://www.frbservices.org/financial-services/fedwire-funds-service/fedwire-funds-service-business-continuity-guide/) cautions Fedwire participants against sending a payment through another route when its status is uncertain. In the [2014 UK settlement outage review, paragraphs 193–194](https://www.bankofengland.co.uk/-/media/boe/files/report/2015/independent-review-of-rtgs-outage-on-20-october-2014.pdf), the foreign exchange settlement service CLS had to distinguish 22 apparent duplicates from actual repeated transfers. A shift change complicated matching manual work to earlier processing. The figure is a count of items to investigate.

**When money really did move twice.** [Santander UK, annual report for 2021, PDF p. 132](https://www.santander.co.uk/assets/s3fs-public/documents/santander_uk_plc_2021_annual_report_0.pdf#page=132) described £130 million of duplicated payments on December 25 following a scheduling problem. The bank said it had recovered most of that amount and that the remainder was immaterial. The duplicate total cannot measure final loss. Neither incident establishes a cryptographic cause.

**Handoff record.** Assign one owner. Record the original reference, confirmed status and source, agreed deadline, any assistance already authorized, evidence of receipt and the next check. Preserve the distinction between delivery of the goods and delivery of the money.

### What does pending mean in a payment app?

Assume a US customer approved a personal payment to someone they know. The recipient reports receiving nothing. A warning about payment security arrives. **Keep the original reference and ask what is pending.** The same screen label can describe very different situations.

| Provider example | What can happen | What to confirm |
|---|---|---|
| [Venmo, unclaimed personal payment](https://help.venmo.com/cs/articles/my-outgoing-payment-is-pending-vhel276) | The sender can see a charge before the recipient gets funds. An unclaimed payment to contact information outside an active account may be eligible to take back. | Check eligibility, actual cancellation and where the refund will appear. |
| [Venmo, pending bank processing](https://help.venmo.com/cs/articles/cancel-payment-vhel148) | An estimated completion date points to a different process. Venmo distinguishes this from a completed payment. | Check the status with the provider. Stopping bank funding for a completed payment can leave a debt to Venmo. |
| [Wells Fargo, Zelle payments](https://www.wellsfargo.com/help/online-banking/zelle-faqs/) | An unenrolled recipient can leave a payment pending and eligible for cancellation. An immediate payment sent to an enrolled recipient generally cannot be canceled. | Ask whether the recipient is enrolled, the payment was sent or a protective review is underway. Scheduled payments have separate rules. |

**Cancellation and usable cash are separate events.** After an eligible take-back, Venmo describes a return to the Venmo balance right away, up to five business days to a bank account or up to seven business days for a card statement posting. Timing can vary. A sender who needs the same money for rent should confirm availability directly.

These are provider examples. Check the terms for the actual product. [An unfamiliar withdrawal or suspected deception](warnings.md#what-should-i-do-when-an-alert-arrives) calls for immediate reporting, even if someone also says the payment is still processing. A restriction on cancellation cannot decide a separate dispute.

### When is a three-day wait already late?

Suppose an Indian customer’s account was debited on Monday for a domestic Unified Payments Interface (UPI) transaction and the bank confirms a covered failure outside the customer’s control. Assume reversal is complete on Thursday, three calendar days later.

| What failed? | Outer limit for automatic reversal | Thursday result |
|---|---|---|
| Funds transfer. The beneficiary’s account could not be credited. | Tuesday, one day after the transaction | Two days beyond the limit. At ₹100 per day the delay amount is ₹200. |
| Merchant payment. The merchant did not receive confirmation. | Saturday, five days after the transaction | Within the limit. No delay amount under this rule. |

The [Reserve Bank of India’s December 24, 2026 directions, §§3–4 and Table 1, item 4](https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13807), retain the two deadlines and rates in the [September 2019 circular, annex item 4](https://www.rbi.org.in/commonman/Upload/English/Notification/PDFs/CIRCULAR677EC931A7A65E4D99AA957D8E85BC0A2A.PDF). Where compensation applies, the provider must credit it without waiting for a complaint. Who receives it depends on the failure. For example, the directions assign the penalty for a delayed credit in a covered push transfer to the beneficiary.

**Keep three facts separate.** A reversal restores funds, compensation addresses a specified delay, and the intended recipient may still need payment. A pending message during a verification pause does not, on its own, establish a covered failure. Confirm the transaction type and status promptly. These deadlines do not cover every payment dispute or establish the rules for a crypto transfer.

### What remains after a late payment arrives?

A payment hold after a signature warning could affect someone who has no account at the institution that imposed it. The 2012 RBS group outage shows how this can happen during an ordinary IT failure.

* **In the UK**, the [regulator’s instructions for that incident](https://www.fca.org.uk/news/news-stories/ulster-bank-natwest-and-rbs-refund-customers-after-computer-problems) covered charges owed to third parties when the bank was at fault. The [FCA’s final notice, paragraphs 2.15–16](https://www.fca.org.uk/publication/final-notices/rbs-natwest-ulster-final-notice.pdf), records about £70.3 million paid to UK customers and a separate £460,000 to individuals and firms who weren’t customers. Some people received redress without filing complaints. Dividing the money by the number of complaints would give a misleading average.
* **In Ireland**, the [August 31 remediation plan](https://www.centralbank.ie/docs/default-source/news-and-media/press-releases/press-release-archive/press-release-2012-jul-dec.pdf) included a free credit rating check. The Central Bank distinguished reimbursement of actual losses from the bank’s discretion over payments for inconvenience. A promised check says nothing about how many records needed correction.

**Close each issue separately.** In the $70 example, suppose a late fee of $5 appears. The supplier’s receipt closes the $70 balance. Ask the creditor to confirm the posting date and any fee adjustment. A refund of $5 resolves the fee. If a lender also reported the payment late in error, neither receipt establishes that the entry was corrected. Look at the subsequent report.

In the US, the [Consumer Financial Protection Bureau](https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/) recommends disputing an error with both the reporting company and the company that supplied the information. Keep copies of the correspondence and send copies of relevant records. An accurate late entry raises a different question. Ask what accommodation the creditor agreed to and when it took effect. The 2012 remedies above establish no automatic grace period elsewhere.

## Four payments out, four receipts back, one person still waiting

**Paper example.** At a common cutoff, the operator lists four instructions totaling $280. The recipients’ independently maintained records show four credits totaling $280. It looks as if everything cleared. Matching the underlying records changes that conclusion.

| Recipient | Listed instruction | Credits by the deadline | Conclusion |
|---|---:|---:|---|
| A | $100 | $100 | Amount and receipt agree. |
| B | $70 | $70 twice | A second credit has no corresponding instruction in the list. Preserve both entries and seek an explanation. |
| C | $70 | None | The intended recipient is still waiting. Determine the consequence of the missed deadline. |
| D | $40 | $40 | The payer disputes approval. Timely delivery leaves the dispute open. |

**What can be counted?** The two totals are equal. The excess at B and missing credit at C are two sides of a mismatch in this example. Adding both absolute differences as $140 of financial loss would assume too much. The $40 dispute raises a separate question. A final loss estimate requires evidence about the underlying obligation, correction, recovery and who bears the cost.

An operator should compare unique instructions, recipients, amounts, status, time and independent evidence of approval. Preserve unmatched items and the original decision history. A repeated export of the same ledger adds little independent evidence. [The Bank of England’s retail payments exercise, p. 5](https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/letter/2023/thematic-findings-2022-cyber-stress-test.pdf#page=5) emphasizes reliable external records for recovery. A [CPMI–IOSCO consultation](https://www.bis.org/publications/cpmi-iosco-cyber-resilience-toolkit-practical-considerations-fmis) illustrates how reconciliation differs across payments, clearing and securities settlement in [Box 4](https://www.bis.org/publications/cpmi-iosco-cyber-resilience-toolkit-practical-considerations-fmis.pdf#page=34). That box offers examples for discussion, without establishing a binding rule or a measured industry success rate.

### How much evidence did an exercise actually produce?

[The ECB’s 2024 exercise](https://www.bankingsupervision.europa.eu/press/pr/date/2024/html/ssm.pr240726~06d5776a02.en.html) covered 109 banks. All provided responses and documentation. A sample of 28 was asked to demonstrate actual IT recovery and received on-site visits. It would be inaccurate to report 109 successful recoveries, or to describe the other 81 as failures.

The [Bank of England’s exercise register](https://www.bankofengland.co.uk/stress-testing/cyber-stress) distinguishes a retail data integrity exercise, a separate wholesale disruption exercise, and a 2026 cloud and third-party disruption exercise. Its November 2026 update anticipates public findings on the latter in summer 2027. Treat that as a future evidence opportunity. A completed questionnaire, a recovery demonstration and confirmed delivery to customers support different conclusions.

### Did everyone succeed on the first attempt?

[SIFMA’s 2025 industry exercise](https://www.sifma.org/resources/readiness-exercises/industry-wide-business-continuity-test) reported about 1,100 connections and approximately 98% success on test transactions. The [results, pp. 2 and 4](https://www.sifma.org/wp-content/uploads/2026/04/2025-Industry-Test-Results-Summary.pdf#page=4), define an interaction around a connection between parties. A problem resolved during the exercise could still count as a success.

* **Can we infer 22 failed connections?** No. Transactions and connections need not correspond one to one. Both inputs are approximate. The report does not give the transaction count per connection.
* **Did every successful item meet the customer’s deadline?** That remains open. For example, a correction at 11 could count within an exercise that ends at noon and still miss an obligation due at 10. Ask for the first outcome, time of correction and consequences for the intended recipient.
* **Can we add another hundred firms?** [FIA’s derivatives exercise](https://www.fia.org/fia/articles/fia-successfully-executes-2025-disaster-recovery-test) on the same day, October 25, 2025, involved over 100 organizations of several kinds, including regulators. The totals cover different groups with unknown overlap.

**The next year’s evidence.** [FIA’s status page, updated October 24, 2026](https://www.fia.org/articles/fia-dr-exercise-status-page), marked Coinbase testing complete and separately listed a time for products to open. This is a derivatives exercise. The status supplies no evidence about individual withdrawals, an asset held in custody or a post-quantum transition. For a claimed recovery, ask which customer function was demonstrated and which result the counterparty confirmed.

### What if a provider reports zero missed deadlines?

Consider a fictional payment service after a change. The following calculation is separate from the industry exercises. Suppose a fixed number of representative payments were selected in advance. Every payment arrived on time. Assume independent outcomes, the same underlying chance of a miss and complete follow-up, including any requests that never reached the destination.

| Payments checked | Misses observed | One-sided 95% upper confidence limit on the miss rate |
|---:|---:|---:|
| 3 | 0 | 63.16% |
| 30 | 0 | 9.50% |
| 300 | 0 | 0.99% |

**How to read this.** With 30 independent payments, even a service that misses one payment in twenty would show a perfect result about 21% of the time. With 300, the chance would fall below one in a million. These are examples of what a sample could miss under stated assumptions. They do not estimate the chance of a breakthrough or the success of a specific service.

**Calculation.** If the miss rate is *p*, the chance of zero misses in *n* independent observations is (1 − *p*) raised to the power *n*. Set that chance to 0.05. The upper limit is `1 − (0.05)^(1/n)`. This is the zero-count case of [NIST’s one-sided exact binomial method](https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/exacbici.htm). Over repeated samples under the model the procedure covers the true rate at least 95% of the time. It gives no guarantee about the next payment.

**When to withhold the number.** If 300 receipts came from three batches and an interruption affects a whole batch, there may be only three opportunities to observe *that kind* of failure. Even the first row would then require three independent, representative batches and would describe batches. A shared provider could link all three. For a planned drill with selected cases, describe the cases, exceptions, and days or providers covered. Leave the wider rate open.

[From market reopening to a bank deposit](market-access.md) · [Actual incidents](incidents.md) · [Access to public services](access.md) · [Response decisions](decisions.md) · [Return to briefing](../Briefing.md)
