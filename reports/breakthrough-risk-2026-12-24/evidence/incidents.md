# When can someone say “we’re back”?

**Six historical comparisons · 24 December 2026**

An operator can truthfully report recovery while a customer still faces a loss. Record the status of the service, the queue, the recipient and the underlying records separately. These events illustrate consequences and alternative explanations. None establishes a cryptographic breakthrough, and this selected set cannot measure frequency.

## 1. The price recovered on Monday. What about the payments?

In March 2023, Circle had initiated transfers of more than $3 billion from Silicon Valley Bank. They did not settle before receivership. The funds ultimately became accessible, according to [Circle’s later SEC filing](https://www.sec.gov/Archives/edgar/data/1876042/000119312525178989/d839239ds1.htm) in its discussion of banking relationships. The sequence matters.

| Time | Observation | What remains unresolved |
|---|---|---|
| Friday 10 March | Redemption activity rose as news of the bank failure spread. | No individual holder’s ability to redeem follows from market volume. |
| Weekend | Primary redemptions paused. USDC traded below a dollar on secondary venues. Other stablecoins with financial links to USDC came under pressure. | Related price moves can share a funding cause. They provide no independent evidence of a common cryptographic incident. |
| Sunday 12 March | Authorities announced support for depositors. The market price recovered sharply. | An announcement changes expectations before money moves. |
| Monday 13 March | Circle resumed processing redemptions. The secondary price returned to parity. | A trade near one dollar cannot certify when a particular redemption reached a bank. |
| By Wednesday 15 March | Circle reported clearing substantially all of the backlog of minting and redemption requests, with $3.8 billion redeemed and $0.8 billion minted since Monday morning. | The figures are gross flows in opposite directions. Their difference is neither a loss nor a complete count of waiting customers. |

Source for the sequence and quantities is the [Federal Reserve staff study, sections 1–2 and note 10](https://www.federalreserve.gov/econres/notes/feds-notes/in-the-shadow-of-bank-run-lessons-from-the-silicon-valley-bank-failure-and-its-impact-on-stablecoins-20251217.html). It preserves the issuer’s operational update. The two-day gap between the observed price recovery and the report tells us when the public received that update. It cannot measure how long any customer waited or when the last request cleared. The original issuer blog URL now redirects. The later securities filing corroborates access and settlement issues but offers less timing detail. The intervention in this episode is no assurance of intervention in a future case.

**Evidence that narrows the scenario** includes timely independent redemptions across unrelated banks and categories of eligible customers. A single recovered price is weaker evidence. A separate finding of missing assets would require an additional loss assessment even after the queue clears.

## 2. A system settles every payment but misses a deadline overseas

The [independent review of the Bank of England outage, paragraphs 9–10, 17 and 236](https://www.bankofengland.co.uk/-/media/boe/files/report/2015/independent-review-of-rtgs-outage-on-20-october-2014.pdf) records that on 20 October 2014 the CHAPS settlement day was extended from 16:20 to 20:00. All 142,759 submitted payments, worth £289.3 billion, settled by the extended close. Separately, the cross-currency contingency process completed sterling funding but missed service targets in two early-closing markets by about 90 minutes. The review reports no resulting financial penalties for those breaches.

**Decision rule.** Keep the original due time and the revised operating window in separate columns. Check whether the counterparty also accepted an extension. The amount processed is a measure of throughput. It is not an estimate of loss. Orders that never entered a queue are outside a count of submitted instructions.

## 3. A billing outage creates a large, reversible cash need

The Change Healthcare incident in February 2024 interrupted billing. By 17 June, [US Medicare administrators](https://www.cms.gov/newsroom/press-releases/cms-preparing-close-program-addressed-medicare-funding-issues-resulting-change-healthcare-cyber) reported more than $2.55 billion in accelerated Part A payments and over $717.18 million in Part B advances. They had already recovered over 96% of these payments. The [program FAQ](https://www.cms.gov/newsroom/fact-sheets/change-healthcare-optum-payment-disruption-chopd-accelerated-advance-payments-part-providers-part-b) describes recoupment.

**Decision rule.** Trace a cash bridge through its repayment date. Gross advances measure financing supplied. They do not measure the incident’s ultimate economic cost. Even a repaid advance cannot undo every service interruption. Do not presume equivalent support exists for a crypto business.

## 4. Restoring a laboratory leaves a longer privacy question

The June 2024 disruption at Synnovis affected hospitals sharing one laboratory supplier. The [October operational update](https://www.england.nhs.uk/london/2024/10/04/almost-all-services-back-on-track-after-cyber-attack-hit-south-east-london/) reported mutual aid and the return of almost all services. Follow three separate outcomes.

* **Patient safety.** In a [July 3, 2026 answer to Parliament](https://questions-statements.parliament.uk/written-questions/detail/2026-06-26/13479), the UK Department of Health and Social Care reported more than 11,000 delayed outpatient and elective procedure appointments and said the incident contributed to a patient’s death. Contributing to a death differs from being its sole cause. The appointment count cannot yield a rate of patient harm.
* **Scope of disclosure.** [NHS England](https://www.england.nhs.uk/synnovis-cyber-incident/) described a potentially wider geography for stolen records. In [November 2025, NHS South East London](https://www.selondonics.org/synnovis-cyberattack-update-10-november-2025/) explained that the supplier’s work to identify affected information still left each relevant NHS organization to assess the risk to its patients.
* **Updated assessment.** On [December 17, 2026, King’s College Hospital](https://www.kch.nhs.uk/news/synnovis-cyber-attack-update-2/) reported that it and Guy’s and St Thomas’ assessed the risk of harm from the stolen information as low. They considered how fragmented the records were, whether people could be identified and what the data revealed. They planned no further individual contact. They could not confirm deletion of all copies or conclusively determine every individual’s exposure.

**What changed?** The December review gives a more specific assessment of potential harm from disclosure for those two trusts. It leaves the earlier disruption and patient safety findings intact. Track restored tests, overdue care and potential disclosure separately. New evidence of identifiable disclosures or misuse would warrant revisiting the privacy assessment.

## 5. A signing problem disables software without establishing forgery

[Mozilla’s May 2019 incident record](https://blog.mozilla.org/addons/2019/05/04/update-regarding-add-ons-in-firefox/) describes an expired certificate that disabled add-ons and the fixes issued for different Firefox versions. A common trust decision affected numerous independently distributed extensions.

**Decision rule.** Look for dated provider explanations of renewal or policy changes, and recovery by software version. A refusal to load legitimate software is a different observation from acceptance of unauthorized software. A release notice leaves open how many affected installations recovered.

## 6. Two copies can share one operational failure

The [FAA’s 19 January 2023 preliminary review](https://www.faa.gov/newsroom/faa-notam-statement) tied the disruption of flight notices to accidental file deletion during synchronization of primary and backup databases. The agency said it had found no evidence of malicious activity at the time. A ground stop had disrupted normal operations.

**Decision rule.** Ask whether the alternate process shares the same operator, data, approval channel or change window. Ask for evidence that restoration worked while the original service was unavailable. Do not infer independence from the presence of a second copy.

## The all-clear checklist

| Claim | Evidence that would support it | Reason to keep the case open |
|---|---|---|
| Service restored | New and previously pending instructions complete correctly for the affected user types. | New work succeeds while older items remain in limbo. |
| Obligations met | Recipient-side records show correct asset, amount, recipient and usable time against the original or agreed revised deadline. | A later receipt or an internal credit is the only evidence. |
| Books reconciled | Opening balances, authorized movements, reversals and remaining claims reconcile, with exceptions assigned and investigated. | Aggregate totals match while ownership or authority remains disputed. |
| Information exposure bounded | An evidence-based review covers affected dates, categories, retained copies, recipients and unresolved gaps. | Systems operate again but historical data handling remains unknown. |
| Cause established | A competent authority or operator supplies a scoped, corroborated account that explains the facts and addresses alternative causes. | Several reports repeat the same source, or investigation remains preliminary. |

A team can act to protect customers before it knows the cause. It should state exactly which claim it can support, who owns the open issues and when it will reassess them.

[Return to briefing](../Briefing.md)
