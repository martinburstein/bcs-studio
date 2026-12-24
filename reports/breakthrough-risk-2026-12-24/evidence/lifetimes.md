# How long does a record need protection?

**Records, technology and consent · 24 December 2026**

[A disclosure can hurt someone](harm.md) long after the service that created the record has been upgraded. A disputed signature raises a different question. Who can establish what was agreed, by whom and when? The two problems call for different records and different tests.

## Four real clocks

| Record or device | Documented obligation or constraint | What the number cannot tell us |
|---|---|---|
| US decennial census record | The [US Census Bureau](https://www.census.gov/about/history/census-records-family-history/census-records/72-year-rule.html) describes a 72-year restriction before public release of identifiable returns, subject to narrow access provisions. The 1950 records were released in 2022. | This is a public access rule. It gives no evidence about whether a particular copy has ever been exposed. |
| Health records in England | [NHS England’s care schedule](https://digital.nhs.uk/data-and-information/information-governance/guidance/records-management-code-of-practice/appendix-ii/retention-schedule-care-records) lists eight years for adult records outside more specific categories and 25 years for maternity records. [Review at the end of the minimum period](https://digital.nhs.uk/data-and-information/information-governance/guidance/records-management-code-of-practice/management-of-records-when-the-minimum-retention-period-is-reached) must consider continuing needs, including inquiries. | These are retention periods. Sensitivity can persist afterward. Do not treat the minimum as automatic permission to delete or publish. |
| EU clinical trial master file | [Regulation 536/2014, Article 58](https://health.ec.europa.eu/document/download/f724d198-9ec8-4cad-9ce7-b6d2ac1ec44e_en#page=41) generally requires the file’s contents to be archived for at least 25 years after trial end. It treats participants’ medical files separately under national law. | The relevant clock begins at trial end. A document created before that point may need to remain usable longer. This rule does not apply to every patient chart. |
| Industrial equipment | [Australia’s cyber security authority](https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors) highlights long-lived equipment whose protection depends on vendor support or replacement. | Equipment life, software support and an approved maintenance window can all end on different dates. The age of a device alone does not determine its readiness. |

**Practical priority.** Ask records owners to document required retention, the duration of potential harm, and how long proof of approval matters. Ask the service owner how long the slowest external change would take. Use a separate answer for each question. Never assume data stayed secret merely because a server was replaced.

## When is the last practical date to start?

A product can [stay in use after support for a particular change ends](access.md). The date of purchase, the vendor’s support period and the operator’s last approved opportunity to replace equipment can be years apart.

* **Consumer electronics.** [Google’s Pixel support policy](https://support.google.com/pixelphone/answer/4457705/learn-when-youll-get-android-updates-on-google-pixel-phones-and-nexus-devices?hl=en-GB) says the seven-year period for Pixel 8 and later phones starts with first availability in the US Google Store. Buying an older model later does not start a new seven-year period. Separately, [UK regulations on relevant connected products](https://www.legislation.gov.uk/uksi/2023/1007) define the support period with an end date. A commitment to security updates does not by itself promise every future feature or a specific cryptographic migration.
* **Clinical equipment.** [The International Medical Device Regulators Forum, N70, §§3.13–3.14](https://www.imdrf.org/sites/default/files/2023-04/IMDRF%20Principles%20and%20Practices%20of%20Cybersecurity%20for%20%20Legacy%20Medical%20Devices%20Final%20%28N70%29.pdf#page=8) distinguishes the transition to limited support from the later end of manufacturer service support. The [US FDA’s manufacturer FAQ](https://www.fda.gov/medical-devices/medical-device-cybersecurity/cybersecurity-resources-medical-device-manufacturers-guidance-resources-and-faqs) says the section 524B requirements do not apply to submissions made before March 29, 2023. For a previously authorized cyber device, a change requiring a new premarket submission brings that new submission within the rule. Device age alone cannot settle whether the change requires review. The appropriate decision depends on the product, the proposed change and the responsible clinical and regulatory authorities. A general announcement is insufficient grounds to interrupt patient care.

**Procurement exercise with invented dates.** A service buys equipment on 1 January 2027. The supplier’s commitment expires on 1 January 2031, leaving four years. The service permits replacement on 1 September each year. Procurement, approval and acceptance take ten months in all.

| Step | Date | Reason |
|---|---|---|
| Last regular replacement before the commitment expires | 1 September 2030 | The next annual opportunity falls after support ends. |
| Latest start with no margin for delay | 1 November 2029 | Work backwards ten months from the permitted date. |
| Start if a second regular opportunity must remain available | 1 November 2028 | Aim for September 2029, leaving September 2030 in reserve. |

Starting in December 2029 would miss the final regular opportunity by one month of preparation. The next window in September 2031 would be eight months after the support commitment ends. A confirmed extension, an approved extra window or evidence of a shorter lead time could change that conclusion. None of these dates depends on forecasting a breakthrough.

Before a purchase, ask which specific changes the supplier will support, until when, at whose cost and subject to which approvals. Verify the answer against the expected service life and the operator’s actual calendar. Separate a promised update from evidence that the equipment can take it and still perform its intended function.

### When does a year change the purchasing decision?

Keep the September replacement window and ten months of preparation above. Treat [the two readings of 2031](watchlist.md#is-a-request-for-speed-a-new-deadline) as hypothetical internal finish dates. Require replacement before support ends and by the selected finish date. Change only the support agreement and the finish date.

| Supplier support ends | Internal finish date | Last available window | Latest start |
|---|---|---|---|
| 1 January 2031 | 1 January 2031 | September 2030 | November 2029 |
| 1 January 2031 | 31 December 2031 | September 2030 | November 2029 |
| 1 January 2032 | 1 January 2031 | September 2030 | November 2029 |
| 1 January 2032 | 31 December 2031 | September 2031 | November 2030 |

Only the fourth case buys a year. Extending supplier support alone cannot move the earlier internal deadline. Moving the internal deadline alone cannot keep the supplier available. Neither the UK notices nor this hypothetical contract sets a universal purchase date.

### Can a hospital pass a planning check before work begins?

**Yes, for one specific check.** NHS England sets a [June 30, 2027 deadline for version 9 of the Data Security and Protection Toolkit](https://www.dsptoolkit.nhs.uk/News/169). Consider an NHS trust using its Cyber Assessment Framework guidance. [The data security requirement](https://digital.nhs.uk/cyber-and-data-security/guidance-and-resources/caf-aligned-dspt-guidance/objective-b/principle-b3-data-security) asks for a plan to identify the cryptographic assets in scope. The [audit guide for B3](https://digital.nhs.uk/cyber-and-data-security/guidance-and-resources/caf-aligned-dspt-guidance/audit-guides/how-to-audit-each-outcome/objective-b---protecting-against-cyber-attack-and-data-breaches/principle-b3-data-security) asks whether the plan has appropriate approval and provides for completing discovery by the end of 2028. Implementation can still be pending. This one check cannot establish the result of the whole assessment, a count of devices covered, or whether any clinical system can already accept a change.

**Who can deliver the change?** A separate US audit shows what to ask after a hospital identifies its equipment. [GAO-26-107792, including notes 24–27 and 46](https://files.gao.gov/reports/GAO-26-107792/index.html), examined Veterans Affairs purchasing over fiscal years 2022–24. Four vendors accounted for about 82% of financial obligations for high-tech imaging equipment overall and 97% of obligations for services under the imaging contracts. Manufacturers sometimes controlled the software or training needed for service. Those are shares of contracted dollars. They cannot measure the share of scanners that need an upgrade. The audit’s visits to eight medical centers were a selected sample. Officials generally expressed satisfaction with maintenance.

| What a purchasing team might see | What the audit established | What still needs confirmation |
|---|---|---|
| A long support period | The base contracts allowed support for at least ten years for imaging equipment and five for radiation therapy equipment. | Which software changes the supplier will provide for this model, who can authorize them, and when clinical staff can return it to use. |
| A second maintenance firm | Another service provider may still need the original manufacturer. At least two radiation therapy manufacturers did not authorize others to maintain their equipment. | Whether both routes rely on the same people, rights or software. |
| A nearby alternative | GAO identified the possibility of extra travel and fewer alternatives in rural areas. | Whether the receiving facility has the right equipment, available appointments and transport within the clinical deadline. |

**Decision for a hypothetical imaging service.** Before the last purchasing window, ask the manufacturer to distinguish a software update, a component change and full replacement. These are separate paths in [medical regulator guidance N70, §§7.3–8.3](https://www.imdrf.org/sites/default/files/2023-04/IMDRF%20Principles%20and%20Practices%20of%20Cybersecurity%20for%20%20Legacy%20Medical%20Devices%20Final%20%28N70%29.pdf#page=8). Confirm who will cover each service during transition. If the only qualified maintainer also supports the proposed backup, seek a separately confirmed care route. A dated supplier commitment, clinical approval and capacity for people already booked would narrow the concern. Neither country’s records demonstrate a cryptographic incident or the other country’s compliance.

### Does a satellite need replacing before it can change?

**For one reported demonstration, no.** Axiom Space’s [October 6 announcement](https://www.axiomspace.com/release/axiom-space-kepler-ready-orbital-computing-for-quantum-era) described communications in orbit and a separate ground demonstration of post-quantum protection. On [December 16](https://www.axiomspace.com/release/axiom-space-demonstrates-post-quantum-encrypted-ai-workload-orchestration-and-live-migration-on-kepler-satellites) the company said it had transferred a running, protected computing task between two Kepler satellites already in orbit without interrupting the task. Reading only the October headline would miss the distinction between the two settings. The December announcement changes the evidence for this particular task.

**What does a readiness rating add?** A separate [European Space Agency project, status dated November 18](https://resilience.esa.int/archives/projects/pqc-astral), lists an engineering model at technology readiness level 6 as its goal. [ESA’s ARTES definitions](https://resilience.esa.int/wp-content/uploads/2025/12/ARTES_TPD_TRL_Definitions.pdf#page=1) distinguish demonstrating key functions in a relevant setting at level 6 from successful mission use of flight hardware at level 9. A goal tells us what the team intends to show. Axiom’s demonstration belongs to a different program and does not establish a formal ESA rating.

**The purchasing decision.** Ask whether a supported change on the installed equipment can meet the service requirement before assuming the budget must cover replacement. Ask for the eligible fleet count, the number actually updated, the functions covered and records of routine service after the change. A successful transfer between two satellites supplies none of those fleet-wide rates. Neither announcement establishes protection for previously retained copies on the ground.

## When retiring equipment affects people who never reply

Two British transitions show the danger of relying on a completion date without checking the service behind it. Neither involved a cryptographic breakthrough. They illuminate the choice between replacing a dependency too quickly and leaving people on an ageing one.

**Personal alarms.** [Ofcom’s enforcement announcement](https://www.ofcom.org.uk/phones-and-broadband/vulnerable-customers/ofcom-fines-virgin-media-23.8-million-for-putting-vulnerable-customers-at-risk-of-harm) described failures to identify telecare users and disconnections of people who did not engage in the move to digital landlines. The [decision, paragraphs 5.24–5.25](https://www.ofcom.org.uk/siteassets/resources/documents/enforcement/2026/virgin-media-telecare-non-confidential-confirmation-decision.pdf?v=410875), says disconnection left devices serving roughly 3,500 customers unable to work. This counts loss of a safety function. It does not count emergencies, injuries or deaths.

There is also a cost to waiting. The [British government’s March 2026 checklist](https://www.gov.uk/government/publications/telecoms-modernisation-non-voluntary-migration-checklist/telecoms-modernisation-non-voluntary-migration-checklist) identifies growing risks on the old telephone network. It calls for identifying people needing support, offering a free engineer visit where appropriate and prioritizing restoration of telephone service where technically feasible. Restoring a telephone line and confirming that an alarm reaches the monitoring center are separate checks.

**Heating and billing.** [Ofgem’s July 2025 account](https://www.ofgem.gov.uk/policy/radio-teleswitch-service-rts-phase-out-approach) described a phased retirement of a radio service used by electricity meters starting June 30, 2025. Under 300,000 meters still needed upgrades at that point in the rollout. [Energy UK](https://www.energy-uk.org.uk/customers/the-radio-teleswitch-service-switch-off-what-you-need-to-know/) reports completion of the phase-out on June 30, 2026. The end of the signal alone cannot establish correct heating, hot water or billing schedules at each property.

**Apply this to a trust change.** Suppose a supplier must replace a credential used by a long-lived device. Ask the person responsible for the service to document the following before declaring a household covered.

1. Which function depends on the change, and who would know if it stopped?
2. What independent evidence shows that the intended recipient still gets the service?
3. Who owns each unanswered case and what approved alternative protects that person meanwhile?
4. What is the consequence of delaying replacement, and when does the existing service lose support?

A customer’s silence answers none of these questions. Where safety depends on service continuity, take unresolved cases to the responsible operator under its emergency procedures. Do not infer that continued use of a retired credential is safe.

### Did every household still have power?

In South Africa, a November 2024 change to prepaid electricity meters affected the ability to buy and load more electricity. The public figures illustrate how a provider can report completion while customer support continues.

| Date | Report | What the number measures |
|---|---|---|
| 18 November | [Eskom](https://www.eskom.co.za/immediate-action-required-customers-must-recode-pre-paid-meters-before-the-due-date-of-24-november-2024-eskoms-6-9-million-pre-paid-meters-are-ready-to-enable-the-process/) said 6.9 million meters were ready for the change and urged customers to finish it. | Equipment ready for the next step. |
| 21 November | [Cape Town](https://www.capetown.gov.za/media-and-news/city-prepaid-electricity-meter-updates-done-its-customers-not-impacted-by-end-november-deadline/) reported completing updates for about 570,000 city meters after three years of work and communications. | The city’s own supply area. The notice distinguishes city customers from Eskom customers in the same metropolitan area. |
| 27 November | [Eskom](https://www.eskom.co.za/eskom-successfully-converts-its-prepaid-customer-base-to-krn-2-pre-paid-meter-rollover-project-brings-in-around-400000-zero-buyers-who-have-become-paying-customers-all-users-who-went-out-and-bought/) reported completing the project. Cleaning up account records had increased its customer base from 6.91 million to 7.25 million. About 5.5 million were transacting by 24 November. Assistance remained available for people having difficulty. | Reported account conversion and observed transactions. Neither counts households that lost power. |
| Year ended 31 March 2025 | [Eskom’s integrated report, PDF p. 128](https://www.eskom.co.za/wp-content/uploads/2025/09/Eskom-integrated-report-2025.pdf#page=128) recorded 7.2 million meters updated. A separate effort to correct accounts had addressed about 900,000 of 2.2 million, with about 1.3 million remaining. | Meter updates and account corrections are different operations. The unresolved count cannot identify who needed emergency assistance. |

Dividing 5.5 million by 6.91 million gives **79.6%**. Using the revised base gives **75.9%** with no change in transactions. The first fraction mixes two versions of the register. Even the second leaves out the reason a household made no purchase. The report itself describes many accounts without purchases before the change.

**Apply this to a custody or identity transition.** Ask the provider to reconcile its opening population with additions and removals. Separate devices, accounts and people. For a household with no activity, determine when it next needed the service and whether that attempt succeeded. Evidence of an unaffected next purchase would narrow a claim about access. Silence leaves the question open.

## What a signed archive must preserve

Consider a patient’s permission for a research use. Years later the issue could be which document version was shown, which restrictions were selected, whether the person later withdrew permission, or whether an authorized representative acted. A valid signature by itself cannot answer all four questions.

[NARA’s digital identity guidance, items 4–5](https://www.archives.gov/records-mgmt/bulletins/2015/2015-03.html) ties the useful life of US federal authentication records to the business records they support, with scope for different schedules. The [European Commission’s signature FAQ](https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/880312429/eSignature%2BFAQ) explains the extra information and preservation work needed for later validation. These sources address different settings. Neither makes historical records automatically valid or invalid under a hypothetical future event.

Useful evidence includes the approved version, dated receipt, applicable policy, role and capacity of the approver, later amendments or withdrawals, and a history of independent checks. Establish which evidence existed before the disputed period. Limit access, honor preservation duties and minimize unnecessary personal information. A new attestation can document what a reviewer sees today. It cannot recreate missing historical proof of consent.

### What if a document acquires a warning years later?

In [June 2017, Estonia’s Information System Authority](https://www.ria.ee/en/news/id-card-software-update-brings-several-significant-changes) announced a preservation option for documents already signed in its older DDOC format. The authority expected the signatures to remain valid and warned that a future dispute could become expensive to resolve.

In [July 2021, the national ID service](https://www.id.ee/en/article/the-new-version-of-the-id-card-software-will-change-the-status-of-ddoc-signatures-2/) announced that its software would display those signatures as valid with a warning. It made an exception for documents with a qualifying time stamp from before July 1, 2018. That was a rule about what the 2021 software displayed. It gives no count of false approvals or rejected claims, and says nothing about a particular file today.

**Review the chronology.** Keep the original record, any earlier assessment and its date, what the later notice actually covered and evidence of the person’s decision. A new warning can justify review without proving that anyone changed the document. A time stamp added now cannot establish which version existed before a historical cutoff.

### Would switching time stamps change what you can prove?

On [December 16, 2026](https://www.skidsolutions.eu/news/sks-timestamping-service-now-supports-post-quantum-cryptography/), SK ID Solutions announced that organizations could use a post-quantum time stamp after testing with partners since June. The company reported tens of millions of time stamps each month across its service. It gave no count for the new option. Its [service description](https://www.skidsolutions.eu/services/timestamping/) distinguishes two choices. The established option is qualified under EU law. SK says its new one is not currently qualified.

**Why that matters.** Under [Article 41 of eIDAS](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02014R0910-20241018), a qualified electronic time stamp carries a presumption covering the stated date, time and integrity of the associated data. A court cannot reject an electronic time stamp simply because it is electronic or lacks qualification. It may still need other evidence. Neither option establishes who agreed to the content.

**Fictional tender.** A bid must reach the buyer by noon. The bidding rules require a qualified time stamp. A bidder presents a new, unqualified time stamp showing 11:58. The buyer’s portal records receipt at 12:01. Three questions remain separate.

| Question | What evidence matters? |
|---|---|
| Did the document exist before noon? | Identify the version, the evidence of its existence at 11:58 and how that time was established. |
| Did it satisfy the qualification requirement? | Check the actual option and its status at the relevant time. The [European Commission explains](https://digital-strategy.ec.europa.eu/en/policies/eu-trusted-lists) why the specific service must be listed as qualified. The provider’s name alone is insufficient. |
| Was delivery timely? | Identify the governing receipt rule, the buyer’s acknowledgment, the clocks used and any permitted exception. An earlier creation time cannot show arrival. |

**Before switching**, agree with recipients which evidence they will accept. Keep required proof until its replacement is accepted for the same purpose. Revisit the decision if the service gains qualification or the rules change. Check the effective dates before drawing conclusions about earlier documents.

### Who can answer after a signing service closes?

**A stable provider count can hide a change.** In its [2023 supervisory report, §3.1, in Italian](https://www.agid.gov.it/sites/agid/files/2025-01/Rapporto_di_riepilogo_2023_vigilanza_14bis.pdf#page=8), Italy’s digital agency recorded one newly qualified trust service provider and one exit. It listed 20 active providers at year-end. An unchanged total leaves open who took responsibility for any particular customer, record or service. This was before the following implementing rule. The count alone supplies no evidence of lost records or disruption.

**Separate old evidence from future signing.** Under [EU Implementing Regulation 2025/2530, Article 3](https://eur-lex.europa.eu/eli/reg_impl/2025/2530/oj/eng/pdf#page=4), a qualified provider needs a plan for each service, including unexpected closure. The plan must address continued access to usable records and information needed to check earlier results. It must also cover stopping new outputs from the closed service. For a qualified certificate issuer, the plan provides for revoking outstanding certificates before closure unless another qualified provider assumes the relevant duties with uninterrupted compliance. The provider must maintain financial resources or insurance to carry out the plan. None of this demonstrates an actual handover.

**Fictional decision.** A customer disputes an instruction signed on Monday. The issuer closed on Thursday, and a replacement signed a fresh statement on Friday. Ask three questions.

1. What happened on Monday? Seek the original instruction, independent evidence of timing and the assessment made then. [eIDAS Articles 24 and 32](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02014R0910-20241018) distinguish published revocation from status at signing. A Thursday publication alone cannot tell us whether the Monday record satisfied all the conditions.
2. What changed on Thursday? Identify the exact service, affected dates, notices and party now responsible for earlier status records. A name change, a transfer of obligations and loss of records have different consequences. Check whether the reason for closure also affects confidence in the earlier period.
3. What can the Friday statement establish? Ask which surviving records support it. A new statement can document what was checked on Friday. Without more evidence it cannot prove who consented on Monday. If the record remains uncertain, preserve the claim and use the [applicable dispute process](approval.md#can-a-qualified-signature-still-be-challenged).

### What if the records have different retention periods?

[US National Archives guidance, item 6](https://www.archives.gov/records-mgmt/bulletins/2015/2015-03.html) asks federal agencies transferring permanent records to include a human-readable indication of prior digital signing where feasible. A permanent document and the records used to authenticate it can have different lifetimes.

For the federal records covered by [General Records Schedule 3.2, item 062, pp. 5–6](https://www.archives.gov/files/records-mgmt/grs/grs03-2.pdf#page=5), the applicable age for transaction evidence ranges from 7½ to 20½ years. Age alone does not authorize disposal. Timing also depends on authorized destruction of the underlying record or transfer of a permanent record to the Archives’ legal custody. The agency may require longer retention. This schedule does not set the period for a bank or an individual.

**Example.** An agency holds a 21-year-old permanent decision that has yet to transfer to the Archives. Even the longest age in that range has passed. The transfer condition has not. Before changing systems, identify which evidence must remain linked to the decision and who will be able to interpret it after the handoff.

## If a signature is disputed years later

**Fictional record.** In 2020 a person signed version 3 of a consent form. A 2022 letter withdrew permission for further contact. In 2026 an archive review cannot confirm the historical signing status. The team still has the participant’s dated receipt, a separate copy of version 3 and the withdrawal letter. Does the uncertainty erase everything?

No. The receipt can support the date and version if it identifies them. A separately maintained copy helps establish what the form said. Whether the person actually signed it may remain unresolved. The later letter is evidence of a separate decision. The reviewer should preserve both the earlier evidence and the later restriction while the disputed issue is examined.

| Question | Evidence with a limited role | What remains open |
|---|---|---|
| What did the record contain, and when? | A dated copy, delivery receipt and independent preservation history. | A document can exist before anybody reviews or approves it. |
| Was the signature accepted at that time? | A dated validation record with its original scope, policy and date of assessment. | A review today may lack historical information. An old favorable result can also need reconsideration if an authority later identifies an earlier affected period. |
| What did the signer mean? | The purpose displayed at signing, version, approval limits and any required witness or representative. | Confirming receipt, agreeing to be contacted and authorizing a disclosure are different acts. |
| What permission remains today? | Later restrictions, revocations, retention requirements and evidence of who received each change. | A historical approval can coexist with a later restriction. Whether continued use is allowed depends on purpose and applicable rules. |

**Illustrations from different legal settings.** These are separate examples of the questions above. They do not all apply to one consent form.

* [EU eIDAS, Articles 32, 41 and 45i](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02014R0910-20241018). The qualified signature rules examine certificate status at signing, among other conditions. A qualified time stamp benefits from a presumption regarding the stated time and the integrity of the associated data. Qualified electronic archiving provides a presumption regarding integrity and origin during preservation. None of these facts alone establishes that a person understood or still accepts a particular use.
* [England and Wales Law Commission, 2019](https://lawcom.gov.uk/project/electronic-execution-of-documents/). For the documents within its review, intent to authenticate and compliance with execution formalities matter. The report excludes wills and certain registered land transactions. An archive of a signature image cannot by itself establish that every required formality was observed.
* [US FDA presentation on electronic records, PDF p. 20](https://www.fda.gov/media/169688/download#page=20). In the Part 11 setting, the record of a signature includes its meaning, the signer’s name and the date and time. Keeping the meaning is crucial when approval and acknowledgment look alike.
* [US HHS Office for Human Research Protections, 2010](https://www.hhs.gov/ohrp/regulations-and-policy/guidance/guidance-on-withdrawal-of-subject/index.html). For covered research, withdrawal from all participation generally ends further research interactions and collection of additional identifiable private information. The guidance permits retention and analysis of data already collected in the circumstances it describes. A request to stop contact alone may be narrower. Review the actual request and applicable rules before inferring either continued permission or required deletion.

**Decision for the example.** Maintain the no-contact restriction. Flag the original signing question as unresolved. Seek the original decision record and separately establish the authority for any proposed new use. Preserve the historical material under the applicable retention and privacy rules. This approach avoids both discarding evidence and treating a dated receipt as blanket permission.

## How the timing exercise works

The model counts monthly groups created from today onward under the old process. You can also include a history of earlier groups. All dates are hypothetical. Month zero is today. The old process stops when the replacement is ready, after the start delay plus the time needed to deploy. An event occurs at the start of the selected month. The calculations consider two separate scenarios at that same date.

* **Disclosure scenario.** Assume copies of old-process records could still exist elsewhere. Count groups created before both the event and the migration whose sensitivity period still overlaps the event. If a record is sensitive for 24 months from the start of month 0, it is no longer counted at the start of month 24. No observation of copying or disclosure is implied.
* **Approval scenario.** Count the months from the event until the replacement is ready if the old approval method becomes unusable. A separate fallback might maintain service throughout. The result measures required contingency time, never predicted downtime or the number of fraudulent transfers.
* **Cost of waiting.** Compare the selected plan with an otherwise identical plan that begins immediately. Copies already made are the same under both plans. The comparison excludes varying volumes, partial deployment and differences in replacement quality. It assumes the new process fully covers the specified function once deployed. The number of groups is neither a record count nor a probability.

For example, a transition lasting 24 months that starts immediately finishes 36 months before an event in month 60. If each group stays sensitive for 120 months, all 24 old-process groups still matter. With a sensitivity period of 12 months, none of those groups still matters under the model. In both cases the replacement is ready before the event. Those two presets omit prior records.

**Existing archive.** Suppose the previous 120 months of records are also in scope. At month 60, the group created 60 months before today reaches its 120-month sensitivity limit. The 59 more recent groups from before today still count. Starting a 24-month deployment after a 12-month delay adds 36 new groups, for **95 total**. Starting today adds 24, for **83 total**. Both plans finish before month 60. Starting now changes the count by 12, with no change to the 59 earlier groups.

The archive assumes one group per month immediately before today, using the same sensitivity period as new records. Check for missing months, lawful disposal and copies outside the organization. If actual records have different useful lifetimes, assess each category separately. The model says nothing about how many people each group represents, whether anyone kept a copy or how well an archive is protected today.

### Which service should move first?

Imagine two services. A creates 900 records per month. B creates 100. The first service switches at the start of month 6, the second at the start of month 18. Either schedule gives management the same progress report. Half the services have switched by month 6 and both by month 18. Yet the first change covers either 90% or 10% of new records.

Hold the hypothetical event at month 24. Count records created from month zero under the old process that still matter then. Assume B’s records matter for 60 months. Vary A’s lifetime. The replacement covers every subsequent record in the service that switched. This separate example uses invented numbers and the same month boundaries as the timing exercise.

| A’s lifetime | Switch A first | Switch B first | Fewer records still sensitive under the old process |
|---|---:|---:|---|
| 8 months | 1,800 | 1,500 | B first by 300 |
| 9 months | 1,800 | 2,400 | A first by 600 |
| 36 months | 7,200 | 16,800 | A first by 9,600 |

**What changes the order.** Moving B early always removes twelve groups of 100 from this count. With an eight-month lifetime for A, only the 900 records from month 17 still matter among the groups that moving A early would spare. With nine months, both months 16 and 17 matter. Their 1,800 records outweigh B’s 1,200.

**Use the comparison only when the consequences are comparable.** No copying, disclosure or loss is assumed to have occurred. A record can involve several people and a person can appear many times. Recheck seasonal volumes, obligations, actual coverage and potential harm per record. A small service with an [urgent safety need](scope.md#which-preparation-goes-first) may take priority regardless of these counts. An earlier copy remains outside either change.

[Return to briefing](../Briefing.md) · [Recovery criteria](decisions.md)
