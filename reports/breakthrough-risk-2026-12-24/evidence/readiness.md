# How much preparation has actually happened?

**Evidence check · 24 December 2026**

A migration plan can look reassuring until someone asks whether transactions still complete during a difficult transition. A US audit and a Hong Kong bank survey give reasons to ask that question. They cover different populations and dates. Combining them into a worldwide readiness percentage would be misleading.

## A US audit published a year after fieldwork

The [US Government Accountability Office](https://www.gao.gov/products/gao-27-108740) published its public report on 6 October 2026 and clarified it on 14 October. The underlying performance audit ran from February 2024 through **September 2025**. The intervening work included clearance of the public version. A reader starting from the release date could miss a full year of possible progress.

| Observed in the audit | Count | What that supports |
|---|---|---|
| Complete inventory of priority systems | 1 full, 22 partial, 1 absent among 24 agencies | A list can exist and still omit part of the population the agency intended to cover. |
| Funding assessment | 0 full, 21 partial, 3 absent among 24 | A rough budget estimate may help initial planning. It cannot demonstrate that every priority system has funded work. |
| Transition testing in the agency environment | 0 of 24 demonstrated this activity | One agency identified candidates through market research. Buying, deploying and operating under load would require further evidence. |
| Additional review of inventory accuracy | 6 agencies selected, 15 systems sampled from 5 of them | The deeper documentation checks applied to a smaller group. Do not put all 24 in this denominator. |

Source is [GAO-27-108740, findings on preparatory practices and Appendix I](https://files.gao.gov/reports/GAO-27-108740/index.html). GAO found no agency fully met the entire set of practices. Its discussion of testing also records a qualification from the Office of the National Cyber Director. Officials described participation in standards testing as voluntary and dependent on mission and resources. Sixteen agencies cited the early state of vendor support. The zero in the table describes what had been demonstrated during that review. It does not establish 24 violations of a testing requirement. Budget officials described the original cost figures as useful for broad estimates. The result neither ranks private financial firms nor establishes present-day agency performance.

**Agreement is another measure.** The [full report, Agency Comments](https://files.gao.gov/reports/GAO-27-108740/index.html) explains why the headline response counts add to only 22. Among 23 agencies in that comparison, 12 agreed, two partly agreed, one accepted one of four recommendations, seven took no position and Interior did not respond. These are agency reactions to the earlier review. They tell us neither how many of the 89 recommendations have been implemented nor how many services now have working alternatives.

**Which deadline would change the assessment?** [Executive Order 14412, §4](https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/) sets separate targets for federal high-value assets and high-impact systems. The dates are December 31, 2030 for key establishment and December 31, 2031 for digital signatures. The separate 2027 deadline covers a pilot on a subset of NIST systems. Completion of that pilot alone would say little about coverage across agencies.

The [June federal memorandum, M-26-15, pp. 4–5](https://www.whitehouse.gov/wp-content/uploads/2026/06/m-26-15-execution-of-the-migration-to-post-quantum-cryptography.pdf) also prioritizes systems with highly sensitive data. It phases remaining work through 2035 subject to risk and product availability. [NIST’s October summary](https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography) explains the timetable. Its [December 3 statement](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) announced plans to bring forward the retirement of older standards. A new standards schedule could move a supplier decision earlier. The statement itself gives no replacement dates for the agency milestones.

### Does a retirement date invalidate old signatures?

**The date alone cannot decide that.** A records office choosing a new signing service also needs to preserve evidence for documents already signed. Three separate decisions can share the word “approved.”

| Decision | What the US guidance says | Evidence to request |
|---|---|---|
| Which policy date applies? | [NIST IR 8547, finalized October 27](https://csrc.nist.gov/pubs/ir/8547/final), describes a general transition under NIST standards. Section 4 places deprecation of the affected public-key methods after 2030 and disallowance after 2035. The [December 3 statement](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) announced an earlier schedule to come. | Check the applicable authority’s latest published schedule and any earlier agency deadline. A date in a prior edition may need revision. |
| May a system issue a new signature? | [Section 4.1 of the October report](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf) distinguishes a use still permitted subject to risk review from one no longer allowed for a specific purpose. | Identify the action, date and applicable policy. An older document accepted today gives no permission to issue new documents the same way. |
| How should a past decision be checked? | Where a policy expressly permits legacy use, it can cover checking an existing signature. The definition alone grants no permission in a particular case. | Preserve the [document and evidence of its status at the time](lifetimes.md#what-if-a-document-acquires-a-warning-years-later), then check the recipient’s rules and proof of authority. |

A standards cutoff, the date a supplier ends support, and a court’s assessment of a signed record can all differ. None of those dates predicts a breakthrough.

### Does a historical certificate mean the product was recalled?

**No.** Consider a different federal program. NIST’s [transition schedule for module validation](https://csrc.nist.gov/projects/fips-140-3-transition-effort) marked September 22, 2026 for moving remaining FIPS 140-2 certificates to its historical list. A calendar change can account for a status change without an incident.

The [validation program’s December guidance](https://csrc.nist.gov/projects/cryptographic-module-validation-program/validated-modules) says agencies should avoid historical modules in new systems. Agencies can assess continued use and purchase for existing systems. Revoked validations can no longer demonstrate compliance. A module can be one part of a product. Validation also leaves supplier reliability and ownership outside its scope.

**Example purchase.** A supplier offers one spare unit for a current service and a fleet for a new one. Both proposals cite the same certificate. Following [NIST’s guidance for buyers, SG-8](https://csrc.nist.gov/Projects/cryptographic-module-validation-program/faqs), request a signed statement tying the proposed product, version and services to the validated module and certificate. Check the permitted use separately for each order. Ask for evidence of migration and continuity for the whole service even when that component has an active certificate.

## How many agencies faced both supplier problems?

[GAO’s funding and testing findings](https://files.gao.gov/reports/GAO-27-108740/index.html) describe two concerns among the same 24 agencies. **Eleven** said missing supplier cost estimates complicated budgeting. **Sixteen** said suppliers’ early progress made testing premature. One agency could give both answers. The published counts alone cannot tell us which agencies did.

**What the counts allow.** At least **3** agencies reported both concerns because the 27 responses exceed the population by three. At most **11** did, if everyone with a cost concern also cited testing readiness. That leaves **16 to 24** agencies reporting at least one concern. This is a range of possible overlaps, with no probability attached to any arrangement.

**A check on the interpretation.** Twenty-one agencies prepared at least a partial funding assessment. Only three prepared none. At least **8 of the 11** citing missing supplier costs must therefore have produced an assessment anyway. GAO says all 21 acknowledged imperfect accuracy. Missing prices could undermine the estimate without preventing planning entirely.

**Decision.** Request a breakdown using the same reporting period and organizations. If the concerns coincide, prioritize supplier reviews that address both price and readiness. If the groups differ, allocate support separately. Neither arrangement shows what share of critical systems, customers or assets was affected. The same calculation cannot combine percentages from surveys with different populations.

## What has actually been funded?

**A national estimate.** [GAO’s June 2025 testimony, note 16 and surrounding text](https://files.gao.gov/reports/GAO-25-108590/index.html) traces the **$7.1 billion** estimate for priority US federal systems over 2025–35 to an OMB report from July 2024. It was a preliminary estimate with substantial uncertainty. The [later audit, funding findings and note 63](https://files.gao.gov/reports/GAO-27-108740/index.html) reports that only one of 24 agencies documented a funding assessment process. Eleven cited difficulty with missing vendor costs. These findings describe the information used in planning. They do not establish a current shortfall of $7.1 billion, a total appropriation or the cost of an incident.

**A planning requirement.** [OMB’s 24 June 2026 memorandum, pp. 4 and 11](https://www.whitehouse.gov/wp-content/uploads/2026/06/m-26-15-execution-of-the-migration-to-post-quantum-cryptography.pdf) gave covered agencies 120 days to submit initial plans with funding and personnel estimates, among other items. A duty to submit a plan does not show that each agency filed one, or that requested resources were approved.

**What a budget request can hide.** Two FY 2027 proposals illustrate the attribution problem.

| Document | Amount requested | How much is specifically for this migration? |
|---|---:|---|
| [US Department of Transportation, PDF p. 155](https://www.transportation.gov/sites/dot.gov/files/OST_FY_2027_Budget_Estimates_CJ.pdf#page=155) | $15 million increase | The discussion covers multiple modernization projects including migration work. It does not give a separate amount for that work. |
| [Federal Aviation Administration, Operations p. 16](https://www.transportation.gov/media/2251#page=47) | $42.125 million in additional non-pay funding | The table gives $42,125 in thousands. The initiatives include software practices and broader security changes alongside post-quantum preparation. The split is unspecified. |

Treat each as evidence of planning. Do not add them to estimate transition spending or subtract either from the nationwide projection. The documents have different scopes, and a proposed increase cannot establish what was ultimately spent.

**What matters for one replacement decision.** [Canada’s federal migration guidance, p. 8](https://www.cyber.gc.ca/sites/default/files/itsm.40.001-migration-post-quantum-cryptography-government-canada-e.pdf#page=8) recommends early planning to take advantage of existing replacement cycles. Ask for the regular renewal date and price, the additional cost of bringing work forward, supplier support limits, staff time, continuity arrangements and what must be postponed to free up that staff. A purchase already scheduled may need only a change in requirements. Missing the [purchasing window](lifetimes.md) could commit a service to years of extra support or force an early replacement.

A useful record for the next review would show which deliverable was funded, which staff were assigned, what was accepted into service and which exceptions remain. Spending more does not by itself demonstrate that customers can finish their work.

### How far did the European grant money go?

**From an open call to one project.** The [European Cybersecurity Competence Centre’s announcement](https://cybersecurity-centre.europa.eu/news/new-eccc-funding-opportunities-under-digital-europe-and-horizon-europe-programmes-are-open-2025-06-12_en) in June 2025 put €55 million against three Digital Europe topics. Of that, €15 million was indicative funding for moving public key infrastructure to post-quantum protection. The other €40 million was for national coordination centres and health care. These are budgets for proposals. They do not establish expenditure.

The [call terms, §§2, 8 and 10](https://www.nkcs.bund.de/sites/default/files/2025-06/DIGITAL-ECCC-2024-DEPLOY-CYBER-08.pdf#page=27), specified a 50% funding rate for the transition topic. The usual grant request was €3 million to €4 million, with other amounts permitted if justified. Compare three pieces of evidence about TOPIKI, a project for trust services.

| Evidence | What it supports | What remains open |
|---|---|---|
| [Haap, June 18, 2026](https://haap.ee/en/haap-supported-sk-id-solutions-as-in-a-successful-digital-europe-application/), which helped a participant apply | Nine organizations. More than €5.5 million budgeted, including a reported €2.8 million EU contribution. The proposal was invited to grant preparation. | The €2.8 million falls below the indicative range, which allowed exceptions. An invitation makes no formal funding commitment under the call. |
| [Tinexta Infocert, the coordinator](https://infocert.digital/quantum-computing/) | It describes the project as funded and plans pilots involving digital signatures and time stamps. | The description gives no final payment schedule, cash received by each participant or outcome of the pilots. |
| [SK ID Solutions, a participant](https://www.skidsolutions.eu/news/sks-timestamping-service-now-supports-post-quantum-cryptography/) | The company made a new time stamp option available in December. | Its announcement does not attribute that release to the grant. The [two options have different legal status](lifetimes.md#would-switching-time-stamps-change-what-you-can-prove). |

**How to use the figures.** Do not add the reported EU contribution to the total project budget. A buyer choosing an archive service needs a separate commitment covering accepted evidence, delivery dates and continuity. For a spending estimate, seek the signed award, any amendments, eligible expenditure and payments made.

### When would the proposed EU purchasing rule apply?

**Start with the procurement date.** The Commission [presented its Quantum Act proposal](https://digital-strategy.ec.europa.eu/en/library/proposal-quantum-act) on November 25, 2026. Under [the proposed regulation, Articles 21 and 37](https://publications.europa.eu/resource/cellar/a4c2f277-e8b5-11f1-b745-01aa75ed71a1.0001.02/DOC_1), a future law in that form would enter into force on the twentieth day after publication in the EU’s Official Journal. The purchasing provision would cover qualifying procedures initiated from six months after entry into force. Publishing a proposal starts neither clock.

Consider two hypothetical purchases by a covered public administration. Both contracts would be awarded eight months after entry into force. One procurement began five months after entry, the other seven months after. Only the second meets the proposed timing test. Either could be subject to other obligations. Check the adopted text and implementing rules before relying on any date.

**What qualifies?** Article 21 identifies specified public bodies and products or services with digital elements. Criticality would depend on the information at stake, time and effort to migrate, and consequences for society and the economy. It distinguishes two cases.

* Where a suitable post-quantum solution is unavailable for a function, the proposal still calls for the ability to change cryptography and a documented migration plan.
* If a component cannot technically support that flexibility, the proposed exception requires a documented assessment showing no suitable secure alternative. It is limited to the affected scope, with compensating measures and milestones where relevant. Cost alone would be insufficient.

**What the cost estimate leaves out.** The Commission’s [impact assessment, part 2, §1.18](https://publications.europa.eu/resource/cellar/b131c72a-e8b5-11f1-b745-01aa75ed71a1.0001.03/DOC_2), counts the work expected under the existing migration roadmap in its baseline. It measures what different policy options would add. An agency that has yet to fund its share of the baseline could face a large bill even if a new rule adds little. Ask for the full cost, what is already funded and what a new requirement changes. Adding the roadmap budget to a total that already includes it would count that spending twice.

### How much will Britain spend on changing smart meter cryptography?

**The published decision does not give that figure.** Britain’s energy regulator Ofgem protected funding for a post-quantum project at the Data Communications Company (DCC). The [final decision, §§2.103–106 and Appendix 1, A1.6 and Table A1.5](https://www.ofgem.gov.uk/sites/default/files/2026-09/Determination-of-DCC-required-revenue-November-2026-to-March-2028.pdf#page=45), withholds the amounts for individual projects on commercial grounds. A line in the earlier [consultation, §3.143 and Tables 3.19–20](https://www.ofgem.gov.uk/sites/default/files/2026-05/DCC-Price-Control-November-2026-March-2028-consultation.pdf#page=64), could lead to a substantial overstatement even of the wider budget.

| Stage, November 2026 to March 2028 | Privacy and Security budget | What changed? |
|---|---:|---|
| DCC submission | £70.488m | The consultation’s detailed table gave £79.159m including internal costs outside this budget. Its accompanying text said £147.3m in error. |
| Ofgem consultation proposal | £69.222m | The proposed reduction concerned replacement of a separate service contract, known as ECoS. |
| Final decision | £68.322m | £14.860m for the first five months plus £53.462m for the following twelve. A further £0.900m reduction from consultation. |

Ofgem corrected the original combined figure to **£79.2m** at one decimal place. Its final combined figure was **£77.0m**, including £8.7m of internal costs that could be reassigned. Ofgem attributed the roughly £2.2m overall cut to ECoS. At finer precision, the original two budget periods sum to £70.489m, £0.001m above the printed £70.488m total. The first reduction similarly differs by £0.001m depending on whether one uses the period figures or the totals. These differences are consistent with rounding. None can reveal the redacted allowance.

**What the decision does establish.** The project has a restricted purpose, with the scope subject to written approval by the Smart Energy Code Security Sub-Committee. The listed activities include a demonstration for 4G communications hubs, a software release, separate work for long-range radio hubs and changes to central services. For each type of equipment, ask what was approved, what is in use, how many installed units are covered and whether metering continued. Funding, a successful demonstration and a completed rollout are three separate claims. See [an earlier metering transition](lifetimes.md#did-every-household-still-have-power) for a way to check customer outcomes.

## Is it worth paying for an earlier change?

An organization is about to renew a service. It has a regular upgrade window, but an external deadline could move forward. **First exclude any option that cannot meet mandatory obligations or safety requirements.** Suppose the remaining options provide equivalent protection once installed and the urgent alternative below can meet an earlier deadline. No probability of a breakthrough is needed to compare the consequences of a wrong choice.

These are **invented additional costs**, in thousands of dollars on a common present-value basis, above a renewal already budgeted. Each column describes a possible future. A costly emergency job is assumed to be available independently of the usual supplier. Early completion uses a separate approved team.

| Choice now | Regular deadline | Earlier, supplier available | Earlier, supplier unavailable | Largest avoidable cost |
|---|---:|---:|---:|---:|
| Keep the regular slot | 0 | 180 | 180 | 120 |
| Pay 30 to reserve capacity | 30 | 60 | 210 | 110 |
| Complete the change early | 100 | 100 | 100 | 100 |
| Lowest cost in each future | 0 | 60 | 100 | — |

Reservation costs 30 upfront and another 30 if used. If the supplier cannot deliver, the fee is lost and the emergency job costs another 180. The last column compares each choice with the cheapest choice **in that same future**, then takes the largest difference. For example, reserving costs 210 in the last future, where early completion costs 100. Its avoidable cost there is 110.

**What changes the decision?** If the objective is to limit the largest avoidable cost, early completion wins initially. A reliable refund of $10,000 on supplier failure produces a tie. A full $30,000 refund reduces the reservation’s largest avoidable cost to $80,000, making reservation preferable under this rule. A later refund still cannot fund a payment due today. If the emergency option depends on the same unavailable supplier, the table no longer applies.

This criterion is called **minimax regret**. An organization trying instead to cap its largest total expense would still choose early completion after the refund. Keeping the regular slot costs least if the deadline holds. The table does not establish the likelihood of any outcome. If earlier protection would avert irreversible harm, review that separately before relying on a cost comparison.

The method adapts [GHD’s Western Isles electricity network study, §7.2, hosted by Ofgem](https://www.ofgem.gov.uk/sites/default/files/docs/2019/05/ghd_report_-_western_isles.pdf#page=40) and the [UK Treasury Green Book’s guidance on switching values](https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026). Neither source estimates the cost of this example. For a real decision, substitute documented quotes, cancellation terms, dependencies, cash deadlines and the [last feasible start date](lifetimes.md).

### Can you afford to wait for the refund?

Keep the same invented choices. Assume all the bills fall close enough together to ignore financing costs. The organization has one cash budget, no other credit or inflows and a guaranteed refund only if the supplier fails. Set aside any plan that could exceed the budget in any of the three futures. For each future, compare the remaining choices with the cheapest **affordable** one.

**Try $180,000 in cash and a full refund.** If the refund comes first, reserving capacity fits the budget and limits the largest avoidable cost to $80,000. If the refund arrives later, the team may have to pay $210,000 before getting $30,000 back. The final expense is unchanged. The $30,000 temporary shortfall rules out reserving.

**Why the regular slot now wins.** Without the reservation, the cheapest affordable early response costs $100,000. Waiting could cost $180,000, or $80,000 more. Completing the work early could waste $100,000 if the regular deadline holds. This reversal depends on the objective. A team minimizing its highest total bill still prefers early completion. A team that cannot safely wait must exclude that choice before comparing prices.

### How much cash does a 70% grant require?

Singapore’s [Quantum-Safe Kickstarter Grant](https://www.csa.gov.sg/our-programmes/support-for-enterprises/quantum-safe-kickstarter-grant/) gives a real example of the timing problem. Eligible projects can receive up to 70% of costs excluding GST. Applicants must contribute cash. Internal staff time cannot replace that contribution. Projects have up to six months and must finish by October 31, 2027.

**Illustration in Singapore dollars.** Assume $100,000 of eligible costs, a $70,000 award and the entire bill paid before final acceptance. Ignore taxes, financing and any other expenditure. Assume the first installment, where available, arrives before the bill.

| Route | Grant cash before the bill | Applicant cash needed to pay the bill | Net cost after the final grant payment |
|---|---:|---:|---:|
| Contracted provider | $35,000 | $65,000 | $30,000 |
| In-house project | $0 | $100,000 | $30,000 |

The first payment is half the **grant** once the project is approved, the award signed and the signed commercial agreement submitted. The in-house project receives its grant only after completion, report acceptance and cost documentation. With $70,000 on hand, the example applicant can finance the provider option only if that first payment arrives in time. Supplier failure can put the remaining disbursement in doubt.

**What would establish readiness?** The program asks applicants to document even negative or inconclusive results. An accepted report is evidence of an administrative milestone. Ask what worked under realistic conditions, what remains unresolved and which customers now receive the service. Keep [national and proposed sector deadlines](watchlist.md#what-if-the-bank-has-two-planning-dates) separate from the pilot’s end date.

### Was an unused precaution worth buying?

Imagine reserving extra payment capacity for a change in certificate policy. The day passes quietly. Before concluding that the reservation was unnecessary, ask whether knowing it was available changed anyone’s decisions.

**A real case with a known date.** Before January 2000, the New York Fed sold dealers options to obtain overnight financing if markets came under strain. Its [operations report, Table 6 and preceding discussion](https://www.newyorkfed.org/medialibrary/media/markets/omo/omo99.pdf), gives the following totals across seven auctions.

| Period covered | Face amount sold |
|---|---:|
| December 23–29 | $114 billion |
| December 30–January 5 | $223 billion |
| January 6–12 | $144 billion |

The three amounts sum to $481 billion across **different weeks**. The [Bank’s president](https://www.newyorkfed.org/medialibrary/media/aboutthefed/annual/annual99/report.pdf) summarized that as $480 billion. [The Federal Reserve Board](https://www.federalreserve.gov/boarddocs/hh/2000/February/ReportSection2.htm) described it as nearly $500 billion. All refer to the same program. **No one exercised these options.** The amounts show neither the cost of buying the options nor money borrowed nor capacity available all at once.

**Two credible explanations.** The [New York Fed’s retrospective](https://resources.newyorkfed.org/medialibrary/media/research/current_issues/ci6-15.pdf) records declining funding premiums and reports that dealers felt reassured. Other actions could also explain the calm. By December 15 the Fed had already supplied $54 billion of reserves through ten separate repurchase agreements spanning year-end. A direct effect on confidence is plausible. The loss prevented by the standby facility alone remains unknown.

**A quiet outcome can also reflect luck.** In the same transition the [US Government Accountability Office](https://www.gao.gov/assets/aimd-00-290.pdf) reported that a wind shear warning system failed at eight sites. All sites were back to normal within about two hours. The aviation authority reported no impact on safety, service or capacity. Severe weather could have changed the outcome. Record the missed function and the demand it faced even when nobody reports harm.

**Apply the lesson narrowly.** A planned certificate deadline resembles Y2K in having a known date. A hypothetical breakthrough has no such date. Before paying for standby capacity, record the price, eligible customers, expected peak demand and what would happen without it. Check what the backup shares with the usual service. Afterwards, compare actual demand, other assistance and missed deadlines. A reserve that no one requested is different from one that was requested but unavailable. Neither proves how much a [future trust disruption](contagion.md#when-the-margin-calls-went-through) would cost.

## A financial survey asks a harder question

The [Hong Kong Monetary Authority’s July 2026 paper](https://www.hkma.gov.hk/media/eng/doc/key-information/press-release/2026/20260727e3a1.pdf) reports an early-2026 survey of banks. Its percentages describe respondents, with rounding and possible multiple selections. The review did not establish a reliable respondent count from the public material. The figures below should stay in percentage form.

* **Planning, page 30.** About half reported no structured plan for coordinating upgrades. About 30% described ad hoc work and about 20% reported structured planning.
* **Inventory, page 31.** About 45% lacked a formal list of cryptographic components and a further 29% relied on informal records. These are different states. A spreadsheet can contain useful evidence.
* **Recovery, page 33.** Nearly three quarters reported no validation of migration plans, fallback or recovery. About 16% described basic scenarios and around 11% described structured exercises covering failure conditions.

The [HKMA announcement](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2026/07/20260727-3) reports a 2.3 out of 10 preparedness index. It combines awareness, planning, pilots and practical readiness. Reading this as 23% of deposits safe, 77% of transactions exposed or the odds of a bank failing would change the unit of measurement. The [November toolkit](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2026/11/20261102-6) and [21 December expert group](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2026/12/20261221-4/) show organized follow-up. Neither gives a replacement estimate of completed recovery exercises.

### Could a bank set a date without an approved plan?

The European Banking Authority’s [autumn questionnaire, pp. 3, 36–37 and 57](https://www.eba.europa.eu/sites/default/files/2026-12/96794882-ca79-4787-8626-1f53d7122803/RAQ%20Autumn%202026%20booklet.pdf#page=36), covers 85 banks that replied in August and September 2026. The booklet omits options nobody selected. That explains why Q33 lists “2035 or later” on the form but has no bar for it. The [November report, pp. 41–42](https://www.eba.europa.eu/sites/default/files/2026-11/828f300c-6a34-45c0-bbad-82ea626bf8fa/Risk%20Assessment%20Report%20-%20Autumn%202026_0.pdf#page=41), interprets the same answers. They predate the December advisories. The ECB’s planned supervisory survey below is a separate exercise.

| What the EBA asked | What respondents reported | What this leaves open |
|---|---|---|
| Q33, target for critical or high-risk uses | 66% by 2030, including 65% in 2028–30. Another 7% targeted 2031–34 and 27% had no date. | Which critical services would actually be covered? |
| Q31, status of the plan | 5% had none, 45% were discussing it, 33% had a draft, 9% had approval and 8% were executing an approved plan. | Execution means assigned owners and tracking. It leaves the share of completed work unknown. |
| Q32, inventory | 5% had none, 26% a partial list, 35% a limited formal list, 32% a regularly maintained inventory covering most environments and 2% a centrally governed one covering all. | A maintained list could still omit a particular third party. |
| Q34, knowledge of suppliers | 15% had none, 58% informal information, 22% partial documentation and 5% current documentation for main critical suppliers. | Does the supplier’s timetable support the bank’s date? |

**How much overlap is unavoidable?** These are calculations under stated assumptions, not reported bank counts. Assume each bank gave one equally weighted answer to both questions and percentages were rounded to the nearest whole point. Under those assumptions, 56 of 85 chose a target through 2030. Only 15 reported approval or execution. Even if all 15 were among the 56, at least **41 banks** with the earlier target would have been short of an approved plan. The maximum is 56. Adding 9% and 8% and multiplying by 85 can miss a bank because the categories were rounded separately.

**If some banks skipped questions.** Keep the same 85 participants, rounding and weighting assumptions. Treat the report’s 66% as a rounded combined share. Allow different numbers to answer each question. The smallest response counts fitting the printed categories are 64 for Q31 and 71 for Q33. These require at least 53 without an approved plan and 47 targeting completion by 2030. Those groups must share at least **15 banks** because 53 + 47 exceeds 85 by 15. The exact overlap remains unknown. Neither calculation holds automatically for weighted answers or a different rounding rule.

**Could the same bank lack both approval and supplier documentation?** With all 85 answering, 23 reported at least some written supplier information. Even if these 23 and all 15 with approval were different banks and all had early targets, that would account for only 38 of the 56. At least **18 of the 56** would lack both. This conclusion is sensitive to missing replies. For example, the published percentages also fit 55 supplier replies, with 40 reporting no documentation. Those 40 could all be outside the smallest possible group of 15 above. With missing answers, the lower bound on the three-way overlap drops to **zero**. A zero lower bound says the survey cannot settle this, even if many banks actually faced both gaps.

**What would change the conclusion?** Ask for the response count on each item, the joint table and a dated follow-up on what went into service. A new approval changes the planning picture. To count a payment as covered, verify the sending and receiving institutions and any shared intermediary.

### Did three readings of 8% measure the same thing?

**No.** [FINMA surveyed 60 Swiss institutions](https://www.finma.ch/en/news/2026/07/20260709-mm-am-05-26) between November 2025 and January 2026, including banks, insurers, asset managers and financial market infrastructures. Its [July guidance, pp. 3–4](https://www.finma.ch/en/~/media/finma/dokumente/dokumentencenter/myfinma/4dokumentation/finma-aufsichtsmitteilungen/20260709-finma-aufsichtsmitteilung-05-2026.pdf?hash=0C6FDB12F5427E073560E67D88CCEB96&sc_lang=en#page=4) uses 8% twice on one page. The EBA uses it a third way.

| Source | What 8% meant |
|---|---|
| FINMA chart | Respondents in the strategic decision category, separate from the 20% reporting both a decision and an ongoing project. Together those two groups represented 28%. |
| FINMA text below the chart | Respondents with a specific roadmap. The chart does not identify which group they came from. |
| EBA question 31 | Banks executing an approved roadmap, with responsibilities, milestones and progress tracking. |

**A project can precede a plan for the whole institution.** If all 60 Swiss institutions answered both questions with equal weight and conventional rounding, 12 had an ongoing project and five had a specific roadmap. At least seven with a project would lack that roadmap, even if all five already had projects. Under those assumptions the 8% measuring roadmaps would undercount activity. Using the 20% measuring projects as a rate of institution-wide readiness would also be misleading.

Ask for the approved scope, the actual work in progress and evidence of service delivery separately. The Swiss and EU figures cannot rank jurisdictions or establish a trend.

### What would make the next bank survey informative?

On [December 9, ECB Supervisory Board Vice-Chair Frank Elderson](https://www.bankingsupervision.europa.eu/press/speeches/date/2026/html/ssm.sp261209~f9285d8a10.en.html) said supervisors had begun discussing preparedness with banks. He called for board ownership, credible multiyear budgets and measures of implementation. The [ECB’s 2027–29 work programme](https://www.bankingsupervision.europa.eu/framework/supervisory-policy/html/ssm.supervisory_priorities202611.en.html) lists a survey of readiness for migration. A separate item covers banks’ AI action plans. Counting the speech and the programme as two sets of bank results would overstate the evidence.

If results become public, check the denominator first. A bank can have a budget covering every division while only some essential services have passed a recovery exercise. Ask for three numbers on the same population of services.

1. How many critical services were in scope, including outsourced operations?
2. How many had funded changes with accountable owners and dates?
3. How many of those demonstrated recovery with their providers and cleared affected customer obligations on time?

A high share reaching the third stage would be stronger evidence of continuity than an increase in budgets. If the survey instead reports percentages of banks, preserve that unit. Without common questions, timing and populations, a direct ranking against Hong Kong would be unreliable.

### What did Canadian payment providers have to show?

**Concern, oversight and delivery are different observations.** Canada’s central bank provides three ways to check the distinction.

* **Who was watching?** The [2026 Financial System Survey](https://www.bankofcanada.ca/2026/05/financial-system-survey-highlights-2026/) had 54 respondents between February 23 and March 13. Some named quantum computing among new developments their organizations had begun tracking. The summary gives no count for this answer. The wider category of cyber incidents ranked second among risks to respondents’ organizations.
* **What did the supervisor ask for?** In a [December 17 letter](https://www.bankofcanada.ca/2026/12/letter-to-industry-preparing-for-threats-to-widely-used-cryptographic-methods/) the Bank of Canada asked payment providers to account for dependencies, long-lived sensitive records, critical functions, budgets and readiness of suppliers. It relied on the [December 5 assessment](timing-and-coverage.md#2-what-changed-in-december). This shows follow-up by a supervisor. It supplies no independent report of a new capability.
* **What can a report verify?** The [Bank’s annual reporting guide, questions 1.14 and 1.15](https://www.bankofcanada.ca/wp-content/uploads/2026/01/How-to-complete-an-annual-report-A-step-by-step-guide.pdf#page=11), distinguishes a process for assessing suppliers from whether a provider actually assessed all, some or none. A provider using no such suppliers skips those questions. The [March 31 deadline](https://www.bankofcanada.ca/2026/12/frequently-asked-questions-about-retail-payments-supervision/) is for reporting to the Bank. Neither question asks how many customer payments completed after a transition.

**Ask one question further.** Suppose a provider assessed all ten suppliers. Nine could support a change, but the tenth sends every confirmation to the recipient. Check whether recipients have a separate way to verify delivery. Even complete survey responses would leave that dependency unresolved. Before comparing reports, check which edition of the form applied.

## A real payment transition with two different measures of success

The industry has coordinated large changes before. [Swift’s March 2026 account](https://www.swift.com/insights/news/iso-20022-bytes-payments-journey-continues) reports 97% adoption after its November 2025 cutover and later more than 98% of payment instructions sent in the new ISO 20022 format. This was a **messaging change**. High adoption demonstrates that coordination is possible. Its pace cannot predict how quickly cryptographic protection will change.

The [Financial Stability Board’s 2026 G20 report, Annex 3, Table 1 and notes 40–42](https://www.fsb.org/uploads/P161126.pdf) reports that for cross-border wholesale payments excluding future-dated instructions, **57%** were credited within one hour and **93.9%** within one business day. Swift provided the underlying data. The measure covers travel between institutions and crediting at the destination, omitting the initial processing at the sender. It cannot establish when a customer first requested payment or could spend the funds.

These statistics answer different questions. Subtracting a one-hour crediting figure from a format adoption figure would produce a meaningless estimate of delays caused by the change. Use an ordinary operating baseline for the same service, destination, time window and type of customer before interpreting a slower payment as exceptional.

**Source discrepancy.** The table’s 54.6% in 2025 and 57.0% in 2026 give an increase of 2.4 percentage points. The discussion just before footnote 43 mentions 2.8. This review uses the levels in the table and leaves the discrepancy unresolved. The authors discuss multiple possible contributors to better performance.

### Who expects the supplier to finish the work?

In [GRI and evolutionQ’s February 2025 report on interviews, PDF pp. 3 and 6](https://globalriskinstitute.org/mp-files/quantum-threat-timeline-2025-executive-perspectives-on-barriers-to-action.pdf/), larger financial institutions described working with cloud providers on the transition. Smaller organizations and insurers more often expected suppliers to manage it. The interviews mainly involved Canadian organizations. These are selected views on responsibility, separate from the [expert forecasts](forecast-check.md). They cannot establish a difference in actual failure rates by firm size.

For one service, ask the supplier what its delivery includes and the customer what it must still do. Identify who can accept the change, authorize a delay, restore service and verify the last payment. A supplier’s definition of success can stop at [accepting a message](timing-and-coverage.md#did-the-test-payment-settle). The customer may still be waiting for settlement.

### Can a supplier earn more when sales disappoint?

A payment to a security provider can be a poor measure of customer adoption. [Naoris Quantum Protocol’s December 23, 2026 offering circular](https://www.sec.gov/Archives/edgar/data/2145466/000121390026132527/ea0316244-253g2_naoris.htm) reports a one-time $1 million license fee received from XCURE in April, alongside a statement that its products had yet to generate revenue. One amount bought distribution and licensing rights. The circular gives no basis for converting it into a count of users receiving protection.

Two separate provisions illustrate why the direction can even reverse.

| Agreement | What the documents say | What a headline could miss |
|---|---|---|
| [XCURE, articles 5 and 6](https://www.sec.gov/Archives/edgar/data/2145466/000121390026099378/ea030277101ex6-11.htm) | If first-year cumulative revenue of the Korean joint venture falls short of 5 billion won, XCURE can extend exclusivity for a year with the required notice and another $500,000. | Paying to extend in those circumstances would be consistent with missing a target. The option does not establish a shortfall or a payment. |
| CytoDefence, as described in the circular | Of $1.5 million in stated fees over three years, $1 million would be waived if first-year sales and collection conditions were met. | Meeting those conditions would leave $500,000 in this fee component. A separate share of resale profits means total compensation could move differently. |

**Decision.** Both $500,000 figures are conditional and concern different parties. The circular describes the CytoDefence fees as unearned at that point. Ask for customers running the product in ordinary service, the share of eligible activity covered, support for exceptions and evidence of renewal by those customers. One supplier’s contracts cannot measure industry readiness, the efficacy of a product or the likelihood of a breakthrough.

### What changes when a supplier moves its date?

A later release shows how one decision can affect several institutions. On [August 27, 2026](https://www.bankofengland.co.uk/news/2026/august/delay-to-the-november-2026-rtgs-standards-release) the Bank of England postponed its entire November settlement standards release after Swift delayed a related change over readiness for new address requirements. [Industry forum minutes, item 5](https://www.bankofengland.co.uk/minutes/2026/october/rtgs-chaps-industry-forum-13-october-2026) record that firms still depended on customers to complete address information. Counting the two deferrals as unrelated failures would misread the sequence.

**What did the new date mean?** The 2026 announcements separated at least three decisions. Treat the following dates as plans. All refer to payment addresses, a useful precedent for coordination across networks.

| Institution | Next milestone | What remains open |
|---|---|---|
| [European Payments Council](https://www.europeanpaymentscouncil.eu/news-insights/news/epc-defers-setting-new-end-date-unstructured-address-format-until-february-2027) | The board said it would reconvene by February 2027 to choose another end date after delaying the change in five payment schemes. | February is a decision window. A final cutoff had yet to be set in this announcement. |
| [Swift’s revised roadmap](https://www.swift.com/standards/iso-20022/iso-20022-faqs/iso-20022-removal-unstructured-address) | From the November 2027 release, its written rules call for structured or hybrid addresses when originating cross-border payments covered by the change. | Swift expects to retain technical support for relaying existing information with unstructured addresses until a later release. |
| [Fedwire’s August postponement](https://www.frbservices.org/news/communications/082726-fedwire-funds-services-release-rescheduled/) and [November update](https://www.frbservices.org/resources/financial-services/wires/fedwire-funds-service-iso-20022-implementation-center/on-the-wire-newsletter/november-2026-on-the-wire-newsletter/) | The revised release is scheduled for November 22, 2027. | The [published scope, p. 6](https://www.frbservices.org/wp-content/uploads/11022026-fedwire-funds-service-scope-impact-assesment.pdf#page=6) carries over the other planned changes and specifically leaves the unstructured option in place. |

**Practical consequence.** A US bank may still have an address format available on one service that a different service’s rules no longer allow for new payments. Check the route and whether a participant initiates or relays the instruction. A successful relay alone cannot establish that a newly originated instruction is acceptable.

For cryptographic migration, [Swift reported on November 24](https://www.swift.com/insights/perspectives/securing-trust-quantum-era-why-financial-industry-must-prepare-together) that initial implementation work on core services was underway. The [Bank of England said on December 1](https://www.bankofengland.co.uk/report/2026/annual-update-2026) that it planned to discuss required changes with settlement participants in early 2027. These statements offer no percentage of client payments covered. The address example gives a reason to check shared schedules. It supplies no estimate of how long the separate security transition will take.

Before relying on an announced date, seek evidence that the provider released the change, participating institutions accepted it and [customer payments still completed on time](recovery.md#how-can-100-availability-coexist-with-4600-delayed-payments).

## Could the provider be replaced in time?

**Changing suppliers and taking work back in-house are separate options.** A bank might be able to do one, both or neither. Even a viable replacement may take longer than the next payment deadline.

[ECB Banking Supervision’s outsourcing review](https://www.bankingsupervision.europa.eu/press/supervisory-newsletters/newsletter/2025/html/ssm.nl250219_2.en.html) reports that about 82% of critical work outsourced externally was rated difficult or impossible to move to another provider. Within that group, about 95% was also rated difficult or impossible to bring back in-house. The figure’s caption measures the budget for critical external contracts. The [underlying analysis, slides 2, 13 and 20](https://www.bankingsupervision.europa.eu/ecb/pub/pdf/ssm.outsourcing_horizontal_analysis_202502~c54626829c.en.pdf), uses the 2024 collection with a **December 31, 2023** reference date.

The underlying chart lets us check the calculation. For every €100 in that budget, €73.70 was rated difficult to switch and €8.60 impossible. Banks rated bringing work back in-house easy for 5.2% of each group. That leaves **about €78 per €100** difficult or impossible on both measures, using (€73.70 + €8.60) × 94.8%. This is a historical approximation based on banks’ assessments. It cannot tell us that 78% of banks would fail, 78% of deposits would be unavailable or a particular transition would miss its deadline.

**Count groups carefully.** On [December 16, 2026, the three European supervisory authorities](https://www.esma.europa.eu/press-news/esma-news/eba-eiopa-and-esma-designate-19-ict-third-party-providers-critical-based-their) named 19 critical technology providers. For 2027, two changes replace a designated entity with another from the same corporate group in each case. Comparing lists by name alone could turn those into apparent new suppliers. Designation establishes supervisory attention. It gives no specific finding that a service failed.

For a [fund or bank sharing suppliers](contagion.md), look for the identity of the ultimate provider, the function it performs, the time needed to replace it and the last evidence that the replacement could carry the required volume. Check whether the proposed alternative depends on the same subcontractor and whether it can serve several institutions at the same time.

## What would count as stronger evidence?

The [UK financial regulators’ November paper, §§1.2 and 5](https://www.bankofengland.co.uk/prudential-regulation/publication/2026/november/effective-practices-cyber-risk-and-resilience-management-relating-to-quantum-computing/) describes useful practices outside its formal supervisory expectations. [Canada’s federal financial supervisor, 11 December](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/osfi-expects-institutions-accelerate-post-quantum-cryptography-pqc-migration), explicitly calls for faster action by the institutions it regulates. The difference matters when considering what an organization was expected to do.

**Which Canadian deadline applies?** A bank and its government customer could use the same provider and face different obligations.

* **Federal departments.** [Treasury Board’s implementation notice, §§4 and 6](https://www.canada.ca/en/government/system/digital-government/policies-standards/spin/migrating-government-canada-post-quantum-cryptography.html) requires covered organizations to update plans by April 1, 2027 and begin transitions by April 1, 2028. Completion is due by the end of 2031 for priority systems and the end of 2035 for the rest. [Shared Services Canada’s 2026–27 plan](https://www.canada.ca/en/shared-services/corporate/about-us/transparency/departmental-plan/2026-27/shared-services-canada-2026-27-departmental-plan.html) describes how it will identify and prioritize changes. It provides no completion count for that work.
* **Federally regulated financial institutions.** [OSFI’s March bulletin](https://www.osfi-bsif.gc.ca/en/risks/technology-cyber-risk-management/technology-risk-bulletin/quantum-readiness-phases-timelines) described 2035 as a common guideline. The December letter calls for immediate acceleration, alignment with Cyber Centre milestones and continued review of changing guidance. The letter does not directly impose the departments’ April planning or transition dates on banks.

**What to verify.** For a service shared across those sectors, look for a delivery commitment from the provider, then separate acceptance records from each customer. One supplier announcement cannot establish that either customer completed its transition.

For one critical service, seek evidence in this order.

1. **Population.** How many services, devices or transactions were in scope? Which suppliers, legacy products and recovery procedures were omitted? Who approved the exceptions?
2. **Funding and ownership.** Does someone have both authority and resources to change each dependency before its support ends?
3. **Actual use.** What share of that same population is operating under the new arrangements? Count protocols for confidentiality, identity and signed updates separately.
4. **Continuity.** What happened to valid requests during a representative failure exercise? Which counterparties participated? Did the original queue reconcile, and did the recipients meet their deadlines?
5. **Durability.** Is there a dated repeat check after major changes, acquisition of a business, or replacement of a service provider?

A credible demonstration at steps 3–5 lowers concern about that service even if a national survey looks poor. Missing information should remain **unknown**. It cannot support a claim that a specific organization is unprepared or that a breakthrough is more likely.

[Access to essential services](access.md) · [Compare provider measurements](timing-and-coverage.md) · [Return to briefing](../Briefing.md)
