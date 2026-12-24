# When to change the assessment

**Operating rules for a paper exercise · 24 December 2026**\
The question “Was there a breakthrough?” can remain unanswered while someone still needs to respond to a missed payment. The decisions below apply to the named service, records and deadline in each scenario. They do not estimate likelihood or advise trades.

## What counts as independent confirmation?

Trace the claim to its [earliest identifiable source](confirmation.md). Two outlets quoting one advisory are one observation. Two wallets relying on the same custodian may represent one service problem. Two separately operated services confirming their own disruptions support a broader outage. A [common provider](reporting.md#could-one-event-produce-many-incident-reports) or change in policy can still explain both. Stronger attribution requires a scoped assessment by qualified authorities, supported by evidence separate from the initial claim.

| Decision | Evidence that justifies it | Evidence that would narrow or reverse it |
|---|---|---|
| Verify a report | A potentially consequential public claim reaches customers. Save the original wording, time and scope. | A correction via an independently established channel resolves that claim. Keep separately observed harm on the record. |
| Invoke continuity procedures | A service owner confirms a disruption, or a documented obligation is in jeopardy. | Normal completion for both new work and the old queue, verified with affected recipients. |
| Escalate a potential coordination problem | Independently operated providers confirm similar problems affecting a critical service. | Shared infrastructure, a policy transition or a scheduled change explains the common symptom. The disruption may remain real. |
| Investigate disputed authority | The customer or controller disputes an instruction and contemporaneous records cannot resolve the conflict. | Separate authorization evidence resolves the specific disputed item. A posted transaction alone cannot do this under the premise. |
| Address privacy harm | An authority or data owner confirms disclosure. Establish scope, sensitivity, who needs assistance and the appropriate reporting obligations. | Evidence narrows the affected population or time window. Restoring service alone does not reverse disclosure. |
| Escalate funding or solvency concerns | A recipient missed the agreed cutoff or a reconciled comparison shows a shortfall in deliverable assets. Record these findings separately. | Timely receipt defeats a specific deadline failure. Complete reconciled assets narrow a shortfall claim. Each leaves the other question open. |

### Two countries, nine minutes apart

Two national mobile networks reported trouble on December 6, 2018. Convert each local time to UTC before comparing them. The operators reported similar start times and very different recovery times.

| Network | Start, December 6 UTC | Restoration in UTC | Elapsed |
|---|---|---|---|
| [O2 UK, Ofcom §§2.1–2.7](https://www.ofcom.org.uk/siteassets/resources/documents/about-ofcom/bulletins/enforcement-bulletin/all-cases/cw_01235/decision-to-conclude-investigation---o2-network-outage?v=321087) | 04:30 | Older data services by 21:30. 4G complete at 03:12 on December 7. | 22 h 42 min to full 4G restoration |
| [SoftBank Japan, December 19 account in Japanese](https://www.softbank.jp/sbnews/entry/20181219_02) | 04:39 | 09:04 on December 6 | 4 h 25 min |

Ofcom described 25 million direct customers plus connections through other providers. SoftBank reported about 30.6 million lines, using local times of 13:39 and 18:04. Lines and customers cannot be added to count distinct people. The network restoration times leave each customer’s wait unknown.

**What the reports confirm.** The UK regulator and the Japanese operator documented separate disruptions. Both traced the problem to how Ericsson software handled a certificate’s expiry. [Ericsson’s initial statement](https://www.ericsson.com/en/press-releases/2018/12/update-on-software-issue-impacting-certain-customers) described a problem affecting customers in several countries and flagged the preliminary status of its explanation. This supports a shared supplier explanation. It supplies no evidence that someone could forge an approval.

**Why it matters during a warning.** SoftBank described heavy demand on its older network. Ofcom reported effects on some voice and text services during recovery. If customers need to verify instructions, ask which communications routes remain available under that load. A second brand on the same network may fail at the same time. [Check that help actually reaches people](warnings.md#a-warning-that-survives-a-busy-phone-line).

## The fifteen-minute warning

**What was true when?** A message can be false on Tuesday even if an authorized decision follows on Wednesday. Keep the earlier correction in the record.

| Date and Eastern time where known | What the source establishes |
|---|---|
| January 9, 2024 at 4:11 pm | An unauthorized announcement on the SEC’s social account claimed approval of spot bitcoin exchange-traded funds. |
| 4:26 pm | Staff corrected the claim via the chair’s account, 15 minutes later. |
| 4:42 pm | A notice appeared on the original account, 31 minutes after the false post. The [SEC chronology](https://www.sec.gov/newsroom/speeches-statements/gensler-x-account) separates these actions. It does not tell us when each reader received a correction. |
| January 10 | The [chair’s statement](https://www.sec.gov/newsroom/speeches-statements/gensler-statement-spot-bitcoin-011023) describes the Commission’s actual approval of listing and trading for particular spot bitcoin products. The chair explicitly withheld endorsement of bitcoin. |
| January 11 | [IBIT’s prospectus](https://www.sec.gov/Archives/edgar/data/1980994/000143774924006443/bit20240304_424b3.htm) records the start of trading on Nasdaq, a day after the registration statement became effective. It does not establish that an individual investor’s order went through. |

**What the price figures leave open.** The [Justice Department’s sentencing release](https://www.justice.gov/opa/pr/alabama-man-sentenced-14-months-connection-securities-and-exchange-commission-x-hack-spiked) reports an increase exceeding $1,000 per bitcoin after the false post and a decline exceeding $2,000 after the correction. Both numbers are lower bounds on the sizes of the moves. Even if the intervals were consecutive, a $1,100 rise followed by a $2,100 fall would leave a $1,000 decline, while a $2,500 rise followed by the same fall would leave a $400 gain. These invented examples fit the wording. Neither reconstructs the actual price path.

**If the next announcement concerns approvals or signatures**, verify the authority, exact product and effective time directly. Check what a customer could actually do at that time. A true later statement cannot authenticate an earlier message. A trading loss, if any, needs actual transaction records.

[An official alert, a fabricated conference and a disputed recording](warnings.md) illustrate how the source, accuracy and authority of a message can diverge.

## Response priorities

**First hour of a hypothetical incident.** The incident lead separates confirmed facts, outside reports, and unknowns. Communications staff identify a trusted channel for [warnings and corrections](warnings.md). Operations staff identify critical deadlines and dependent providers. Preserve dated records and authoritative instructions. Avoid acting on unsolicited migration, payment or recovery requests.

**Same working day.** The finance team compares obligations with independent, usable resources and recipient confirmations. The data owner identifies which periods and people might be affected. Legal and compliance teams determine the applicable rules, policy notices and clock start times. Applicable duties may require earlier action. These planning intervals create no legal deadlines.

**Before closure.** Compare new work with the [pre-incident queue](recovery.md). Reconcile disputed instructions and balances separately. Check the authority for any temporary exception, identify residual information exposure and document who owns the next review. A service can reopen before every related question is resolved.

## What if authorities confirm a common cryptographic cause?

**Assume the strongest warning in this exercise is true.** Two independent authorities, each relying on separate evidence, attribute failures at different operators to the same change in cryptographic security. Their findings specify affected functions, products and dates. This is a fictional decision exercise. Repeated warnings drawn from the same evidence would not meet this standard.

| Comparison | What changes | What still needs evidence |
|---|---|---|
| Start with **A wider outage** | Two operators have disruptions. A recipient missed a deadline. Start continuity support and trace the payment immediately. | Cause, outstanding amount, approval and any exposure of older records. |
| Keep that case and choose **Cause confirmed** | The common cause is now established for the named operations. Coordinate with the responsible providers. Identify affected periods and use approved alternatives for critical obligations. | The deadline remains missed. Does the individual transfer fall inside the affected period and product? A cause alone cannot show a custody deficit or establish that someone read an archive. |
| Keep **Cause confirmed** and choose **Payee received funds** | Consider a different customer outcome with the same confirmed cause. The named payee could use the full amount on time. No replacement payment is needed for this item. | Approval and custody remain unresolved. This customer’s receipt does not clear the other operators’ queues. |

**When to narrow the response.** An authoritative scope correction can remove a particular product from the response. A reconciled instruction and independent receipt can resolve that customer’s payment question. Neither closes the broader incident. Seek verification from each affected service owner before resuming ordinary reliance on it. Keep evidence of any past disclosure even after the services recover.

These examples are alternative assumptions. If the original payment later arrives in full, change just the Payment field to **Payee confirms full late receipt**. The earlier missed deadline still matters. The examples apply [NIST’s incident scope, coordination and recovery guidance, RS.AN-08, RS.CO-02 and RC.RP-05](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf). The two-authority threshold is a judgment for this review.

## When two findings are true at once

The exercise keeps each finding separate, then suggests questions that arise when they are read together. Verify that they concern the same account, transaction and time. Several observations in the same report can describe different events.

| Starting evidence | Change just one fact | How the next question changes |
|---|---|---|
| **Disputed signature.** The recipient got the money on time and pooled assets match the claims. | Change approval to independent records supporting the instruction. | That evidence narrows the dispute over permission. If the dispute had affected [allocation within the pool](recoveries.md#what-if-the-pooled-assets-are-intact), verify the owner’s individual balance before closing it. |
| **Custody gap.** The named payee confirms receipt. | Change payment to a missed deadline with receipt unresolved. | Check whether the payment was already included in the liabilities. Counting it again could overstate the gap. A [ten-unit transfer](recoveries.md#whose-responsibility-is-an-asset-in-transit) can appear in more than one place during settlement. |
| **Deadline approaching.** Records support approval. | Change approval to a payer dispute. | Escalate the dispute promptly. Arrange help for the deadline without assuming the contested payment should go ahead. [Preserve its status](recovery.md#what-if-the-original-payment-is-still-pending) so a second instruction cannot be confused with the first. |
| **Archive warning.** The service works again. | Change service to multiple operators disrupted. | Coordinate service recovery while investigating the old copy separately. [Two affected operators](decisions.md#two-countries-nine-minutes-apart) can share one explanation. Their disruption says nothing by itself about whether anyone read the archive. |

**Compare two cases.** Select Missing archive, keep the case and switch to Archive warning. The status of the old safeguard changes. The five other observations still match. Switch to Records exposed. The current case assumes disclosure has been confirmed, a separate piece of evidence. A warning alone cannot justify that step.

The exercise can hold one comparison in this tab until you end the comparison or reload. Only the current selection determines the assessment and the question you can copy. These are alternative cases. In a real dispute, retain conflicting evidence in chronological order and record who resolved it and why.

## What the interactive exercise assumes

The six controls represent separate observations. The named payee may receive funds on time while the payer [disputes approval](approval.md). In [the approval limit case](approval.md#what-if-everyone-agrees-who-signed), identity is agreed and permission beyond an individual limit remains unresolved. A scoped advisory in the exercise means an authority has confirmed an issue for a specified function. It says nothing about any unmentioned service. A shortfall means assets are insufficient at the observation time, without an assumption about eventual recovery. A threatened deadline permits early assistance. A missed deadline means the payee lacked usable funds at the cutoff. If [the money arrives late](recovery.md#what-if-the-original-payment-is-still-pending), the timing finding stands while the unpaid amount can change. A missing copy can warrant immediate assessment even if access is unknown. New evidence can [reopen an earlier privacy decision](reporting.md#when-should-an-old-privacy-decision-be-reopened). A documented boundary on disclosure applies only to records reviewed.

No single score combines the controls. Each conclusion changes only when its evidence changes. The presets are invented for teaching. They are not reconstructions of a historical event. The exercise assigns no technical cause and never infers an industry-wide loss.

**Basis for the approach.** [NIST SP 800-61r3](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf) describes validating reports (RS.MA-02), preserving incident data and provenance (RS.AN-07) and checking restored operations (RC.RP-05). [CPMI and IOSCO’s review](https://www.bis.org/publications/implementation-monitoring-pfmi-level-3-assessment-financial-market-infrastructures-cyber-resilience) found gaps in some financial infrastructures’ recovery planning and stakeholder exercises despite substantial adoption of guidance. These are reasons to request evidence. The decision table and example timing are our own synthesis.

[Compare actual incidents](incidents.md) · [Return to briefing](../Briefing.md)
