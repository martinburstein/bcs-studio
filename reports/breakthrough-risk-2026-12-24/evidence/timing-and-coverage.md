# Three clocks for the same risk

**24 December 2026 · Decision note**\
A forecast can leave the timing uncertain while a supplier deadline creates a concrete business risk. Use separate records for expert expectations, operating deadlines and actual protection.

## 1. What the survey measured

The [Global Risk Institute report published in March 2026](https://globalriskinstitute.org/mp-files/pdf-quantum-threat-timeline-report-2025.pdf/) surveyed 26 invited specialists in its 2025 round. The group changes across years, with a recurring core (pp. 19–20). Its subject was a defined quantum computing capability. Extending the figures to every form of cryptographic discovery, to AI, or to a particular payment system would change the question.

**Why are the ranges wide?** Respondents chose probability categories. The authors averaged the low endpoints and then the high endpoints for each horizon (pp. 30–31, Figure 17). That procedure gives 28–49% over ten years and 51–70% over fifteen. Only 15 people volunteered more precise point estimates (Figure 18). The full-panel spread between the lower and upper averages mostly reflects the width of the categories. It does not quantify the chance the panel is wrong or reveal how widely individual experts disagree.

* Do not compound or add the figures. Each longer horizon includes the shorter one. The survey clock starts in the survey round, so reading the report today cannot reset that clock.
* The report describes rising concern over a rolling decade. The [comparison for roughly 2035](forecast-check.md) shows why this cannot be generalized to a fixed date. The respondents also had access to common public information.
* A preparedness deadline cannot validate a survey forecast. The same agency may accelerate work because replacing equipment takes years, because the consequences are serious, or because it has new evidence.
* A forecast of capability does not identify who would have it, which services would still rely on older protections or what loss would follow. No defensible 2027 market-collapse probability follows from these data.

## 2. What changed in December

| Dated source | What it changes for a decision | What it leaves open |
|---|---|---|
| [US NSA, 2 Dec](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) | US national security system owners should accelerate the transition. Procurement matters when equipment cannot receive the necessary updates later. | This direction applies to a defined audience. It provides no count of customer losses. |
| [UK NCSC, 2 Dec](https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography) | Emphasizes completing the most important work by 1 January 2031. High-value data and hard-to-change systems deserve particular attention. | The notice responds to the US advisory. Counting these two statements as two independent incidents would double-count the signal. |
| [US NIST, 3 Dec](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security) | Reaffirms confidence in its post-quantum standards and urges quicker adoption for high-risk services. A more aggressive retirement schedule was pending in this statement. | The statement gave no replacement dates. Check [which use and which edition](readiness.md#does-a-retirement-date-invalidate-old-signatures) a deadline covers. |
| [Canadian Centre for Cyber Security, 5 Dec](https://www.cyber.gc.ca/en/guidance/advances-artificial-intelligence-reinforce-need-prepare-future-cryptographic-threats) | Treats AI-related developments and quantum computing separately. Prioritizes long-lived data, critical services and equipment with long upgrade cycles. | The agency saw no evidence of broad compromise at that date. This cannot exclude a specific incident or establish a safe interval. |

**Decision.** Put more urgency into protective work without inventing a numerical adjustment to the earlier survey. The advisories overlap in origin. The survey predates the December statements, and its definition covers only one route to a change in risk.

### Is collection already a concern?

**Yes, for some information.** [Canada’s National Cyber Threat Assessment 2027–2028](https://www.cyber.gc.ca/en/guidance/national-cyber-threat-assessment-2027-2028), in its section on quantum computing and AI, judges that advanced state actors will “almost certainly” continue collecting encrypted information they consider valuable over the long term. This concerns a behavior across a population. It does not establish that anyone holds a particular customer’s records or can read them.

**Read the date and the verb.** The assessment page is dated December 15, 2026, but the authors used information available through November 25. It cannot be read as a reappraisal of the [December 5 advisory](https://www.cyber.gc.ca/en/guidance/advances-artificial-intelligence-reinforce-need-prepare-future-cryptographic-threats). The advisory said the center had no evidence that the advances it discussed had broadly compromised modern encryption. The two conclusions are compatible.

| Question | What the public evidence supports | What it cannot supply |
|---|---|---|
| Will collection continue somewhere? | Canada’s section on estimative language maps its highest phrase to 90–99%. It describes analytic judgment using several kinds of reporting, some classified. | A measured share of messages or people affected. The underlying reports are not all public. |
| Did someone obtain this copy? | A record owner could establish loss, which records were on a missing medium or what an unauthorized recipient acknowledges receiving. | The national assessment cannot establish a particular transfer. [A missing backup](harm.md#what-can-a-lost-backup-tell-us) alone leaves readability open. |
| Could the content still cause harm if disclosed? | Compare its useful life, subsequent public disclosures and people still affected. [A single file can contain details with different lifetimes](harm.md#what-if-the-old-file-contains-a-business-secret). | A date for a breakthrough, proof the content was read, or the value of any loss. |

**Do not multiply the Canadian range by the survey range.** One concerns continued behavior by state actors. The other describes opinions about a defined future capability. Neither estimates the conditional chance of a named file being held, read and used while it still matters.

**Decision.** [NIST’s October transition guidance](https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography) gives special weight to information requiring long confidentiality. Where the consequences could be serious, give newly created copies earlier protection through an approved transition. Review the retained archive separately. Evidence that the information was already public before the relevant period can narrow confidentiality harm. It cannot settle a later dispute over the authenticity of the public record.

## 3. What is actually in service?

| Public claim | Actual unit of observation | Missing evidence |
|---|---|---|
| [Cloudflare Radar, 16 Dec](https://blog.cloudflare.com/radar-2026-year-in-review) | Nearly 73% of human HTTPS connections to Cloudflare used post-quantum key agreement, up from about 60% at the start of 2026. | Site authentication was still a separate issue. This does not count users, records, organizations, machine traffic or every link in a transaction. |
| [Cloudflare origin report, 11 Dec](https://blog.cloudflare.com/pq-your-domain) | The provider reported over 30% of traffic from its network to customers’ own servers used post-quantum encryption. It also said most origin-bound traffic lacked support. | Connections and traffic have different denominators. Caching and pooling can change how front-end connections map to upstream requests. The two percentages cannot establish end-to-end coverage. |
| [Google Android, 10 Dec](https://blog.google/security/post-quantum-security-on-android/) | Google identifies shipping Pixel 11 hardware with new boot protections and says Google applications are moving to updated signing. | Product support cannot establish what fraction of active devices, applications or replacement equipment has adopted it. |
| [Chrome security team, 3 Dec, clarified 11 Dec](https://blog.google/security/keeping-https-connections-safe-in-chrome/) | Chrome intends to withdraw trust on 15 March 2027 for a specified class of certificate authorities in its public root program. The clarification excludes locally trusted private infrastructures from that change. | Browser warnings at the cutover might indicate an incomplete certificate transition. A warning alone cannot establish fraud, stolen funds or loss of historical confidentiality. |
| [BIS Project Leap, phase 2](https://www.bis.org/project/leap) | The pilot met its stated test criteria for processing incoming payment messages. | Neither completed settlement nor production throughput follows from that result. |

### Can a browser and a network both be right?

**They count different connections.** On [December 3, Mozilla](https://blog.mozilla.org/en/mozilla/post-quantum-transition/) said 52% of the connections Firefox initiated using TLS had post-quantum protection during setup. [Cloudflare’s December 16 review](https://blog.cloudflare.com/radar-2026-year-in-review) reported nearly 73% for human HTTPS connections reaching its network. Firefox connects to many networks. Cloudflare serves many browsers. The dates are publication dates, and the observations can overlap.

Imagine three visits. A Firefox visit to a Cloudflare site might count in both groups. A Firefox visit elsewhere might count only for Mozilla. A human visit to Cloudflare through another browser might count only for Cloudflare. Subtracting the two published percentages cannot measure progress over 13 days. Even with the totals, a weighted average could count some visits twice.

**What about one financial firm?** In [August, Akamai](https://www.akamai.com/blog/security/2026/aug/future-proofing-internet-akamai-achieves-end-to-end-pqc) reported over 450 million post-quantum connections in its first two minutes of general availability and highlighted 99.4% for one financial technology customer. The first figure counts connections. The second describes one customer. At that time Akamai’s table showed two parts of the delivery path enabled by default and a third, connecting to the customer’s server, requiring the customer to opt in.

To evaluate an actual payment service, ask for the same period, users and transaction paths. How many transfers had every required connection confirmed? How many stopped before that could be observed? Ask separately about authentication, the payment instruction and stored records.

### Does a successful tap tell us what protected the sale?

**No.** Suppose a shop reports that every customer could still tap a card after a change by its payment provider. The shop has evidence of continuity. What else can it claim?

| Public evidence | What it establishes | What it leaves open |
|---|---|---|
| [Mastercard, October 2022](https://newsroom.mastercard.com/news/press/2022/october/mastercard-and-partners-deliver-first-contactless-cards-for-quantum-world/) | The company approved cards compatible with newer contactless specifications. They were designed to keep working with existing equipment. | A successful purchase could look the same to the customer on old and new equipment. How many cards actually reached customers? |
| [EMVCo’s guide for merchant devices, p. 2](https://www.emvco.com/wp-content/uploads/2025/10/EMVCo_Testing_Payment_Acceptance_Devices_QRG_FINAL-TAGGED.pdf#page=2) | Level 1 covers communications, Level 2 software behavior and Level 3 integration under the payment system’s plan. | Which combinations of card, device, software and processing service were included? Which ones are installed? |
| [Visa, December 4, 2026](https://corporate.visa.com/en/sites/visa-perspectives/security-trust/post-quantum-cryptography-payment-security.html) | The network describes a transition in online processing and separate work on connections to partners. | The statement supplies no share of this store’s purchases covered across all parties. |

**A tempting shortcut.** [EMVCo reports 97%](https://www.emvco.com/about-us/worldwide-emv-deployment-statistics/) in its card-present statistics for the twelve months through the fourth quarter of 2025. Six networks supplied data on EMV chip use. That count mixes purchases with different features. It cannot establish how often a particular new protection applied.

**What the merchant could measure.** Take all attempts during one week. Reconcile the purchase records with the provider’s confirmation of the feature used, including cases where it cannot say. Track separately which customers received goods and which amounts reached the shop’s bank account. Keep online purchases and [payments completed at the till while offline](recovery.md#the-network-is-up-can-a-customer-buy-groceries) separate. In a dispute over authorization, preserve the order and receipt as well.

### Does an upgrade involving a million machines settle the question?

**Australia provides a useful check.** On December 9, 2026, the [Reserve Bank of Australia](https://www.rba.gov.au/payments-and-infrastructure/regulatory-reviews/review-of-payments-system-regulation-2026/issues-prioritisation/cryptography-in-the-payments-system.html) distinguished the effort to change card payment encryption from the broader transition to post-quantum protection. It urged industry to accelerate the latter. It chose to monitor industry work and left open future intervention.

| Evidence | What to count | What to leave open |
|---|---|---|
| [AusPayNet’s 2025 report, p. 11](https://auspaynet.com.au/sites/default/files/2025-08/2025_Australian_Payment_Fraud_Report.pdf#page=11) | More than 970,000 payment terminals and 25,200 ATMs were in scope. Completion was then expected in 2030–31, subject to approvals. | How many machines had actually changed? |
| [AusPayNet’s August 21, 2026 submission, pp. 15–17](https://www.rba.gov.au/payments-and-infrastructure/regulatory-reviews/review-of-payments-system-regulation-2026/2026-06/submissions/pdf/australian-payments-network.pdf#page=15) | About 970,000 terminals and 25,000 ATMs would need replacement or upgrades. The program was moving toward tests and a pilot. | The newer rounded estimate cannot establish that 200 ATMs had been upgraded. |
| Same submission, different measures | The general cutoff was December 31, 2030, with some milestones extending to June 30, 2032. Only 36% of surveyed issuers and acquirers reported high confidence in meeting the general cutoff. | Confidence measures neither completion nor the fraction of payments at risk. The passage gives no sample size for translating it to a count. |
| [Australian Signals Directorate’s separate recommendations](https://www.cyber.gov.au/publication/planning-for-post-quantum-cryptography) | Refine the post-quantum plan by the end of 2026, start with critical systems and data by the end of 2028 and complete the transition by the end of 2030. | A shared target year cannot show that the same work satisfies both programs. |

**Which decision is still open?** AusPayNet wanted an enforceable standard. The Reserve Bank’s December paper did not propose consulting on regulation at that stage. The submission also set an end-of-year aim for defining the scope of the separate post-quantum work on cards. Ask for that scope, the affected payment functions and measured results across issuers, merchants and their providers. A count of upgraded terminals, even if accurate, would answer only part of the question.

### Did the test payment settle?

**No.** The [December 2025 report, PDF pp. 13 and 19–21](https://www.bis.org/publications/project-leap-phase-2-quantum-proofing-payment-systems.pdf#page=21) describes an isolated test environment for T2, the Eurosystem’s large-value payment system. The team restricted the experiment to incoming instructions. In the positive case the message passed validation. The test setup lacked a separate record needed for final settlement, so processing stopped as expected. All test cases could pass even though that payment never settled. This was an experiment with no reported interruption of live payments.

The timing study measured one validation step systematically. It did not measure the time from a customer submitting an order to a recipient getting usable money. For a provider making a readiness claim, ask which of those steps the test covered, the volume it sustained, and how the operator confirmed completion. [A payment can even settle and miss another deadline](incidents.md#2-a-system-settles-every-payment-but-misses-a-deadline-overseas).

**A commercial example.** [HSBC’s study of tokenized gold](market-access.md#when-does-a-gold-token-mean-you-own-gold) describes simulated transfers. A retail customer can see the purchase before the bank assigns the gold. Check what was tested, what is in service and when ownership changes. In [a Swiss bond pilot](market-access.md#can-a-bond-outlast-its-payment-pilot), real money changed hands at issuance. Repayment uses a different process.

## How to measure a real exposure

Consider a hypothetical patient using a portal. The browser connects to an intermediary, a separate link reaches the hospital, the hospital checks identity, and an archive retains the record. A future confidentiality issue concerns the data and each place a copy could persist. A signature dispute concerns approval of a specific instruction. Neither question is resolved by counting visits to the homepage.

**A coverage calculation needs a common population.** For illustration only, take 100 transfers. Suppose 80 have a documented protection on the first leg and 60 on the second. The number documented on both can range from 40 to 60. The low end arises if each uncovered group is disjoint. The high end arises if all 60 in the second group also sit in the first. Multiplying the shares to get 48 silently assumes independence. Even those bounds cannot be applied directly to the two Cloudflare statistics because they measure different populations.

Ask for an aggregate count of completed business events in a stated period, the number meeting every required control on that same event, the number with exceptions, and the number with missing evidence. Report service availability and customer entitlement separately. Until the provider demonstrates the overlap, label that coverage **unknown**.

### Who still has to act when the cloud provider says it is ready?

[AWS’s service table](https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/) assigns different responsibilities even within one product. For Aurora PostgreSQL it distinguishes the interface used to manage a database from connections carrying the database traffic. AWS can enable support for the first while customers still need compatible software and must opt in for the second. A readiness check for the administrators would miss the patient records moving through an application.

[Google Cloud’s August roadmap](https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap) separates protection of incoming connections from the later work on authenticating services. It describes some capabilities as initially optional and allows for individual product dates to change. Its [December 4 update](https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now) reiterates a 2029 migration target. A customer needs evidence for the application and period being reviewed. Neither provider’s timetable establishes whether an earlier transfer had the intended protection.

**Ask for three counts.** For the same period and business process, how many transfers had the intended protection confirmed, how many had a confirmed exception, and how many lacked enough evidence? Ask separately how many attempts failed before any transfer completed. A rollout can change who gets through.

### Can coverage rise while every group does worse?

**Fictional example.** A hospital counts completed transfers for which it can document the intended confidentiality protection. Each transfer appears once. Neither provider above supplied these figures.

| Source of records | Earlier month | Later month |
|---|---:|---:|
| Patient app | 360 of 400 (90%) | 2,112 of 2,400 (88%) |
| Partner clinics | 300 of 600 (50%) | 288 of 600 (48%) |
| Combined | 660 of 1,000 (66%) | 2,400 of 3,000 (80%) |

More of the work moved through the app. Both groups fell two percentage points, yet the combined figure rose 14 points. Transfers without confirmation grew from **340 to 600**. Neither count tells us how many people suffered a disclosure.

**Keep the earlier mix.** Apply the new rates to 400 app transfers and 600 clinic transfers. That gives 352 + 288 = 640 out of 1,000, or **64%**. This adapts the [direct standardization method used in public health](https://www.cdc.gov/nchs/hus/sources-definitions/age-adjustment.htm). The earlier mix answers a comparison question. The actual count of 600 measures how many transfers still need classification.

**Decision.** Keep the inquiry open even if a supplier’s overall target was met. Resolve confirmed exceptions separately from missing records. Check whether the same clinics participated in both periods, whether the service rejected more requests, and whether each transfer carries one record or a whole archive.

## One conversation can leave several records

Consider two people exchanging a signed agreement. The service delivers the message, its recipients retain copies, and a device may back up attachments. Does an announcement about new message protection settle the status of last year’s contract?

| Documented example | What follows | What still needs evidence |
|---|---|---|
| [Apple’s 2024 iMessage rollout](https://security.apple.com/blog/imessage-pq3/) | Adoption was automatic for eligible conversations between supported devices. The [January 2026 security guide](https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/1/web) confirms deployment in named releases including iOS 17.4 and macOS 14.4. | An announcement about eligible conversations cannot establish what applied to a specific older message, its attachments or a later export. |
| [Apple’s January 2026 iCloud overview, notes 1 and 9](https://support.apple.com/en-us/102651) | The recovery arrangements for Messages in iCloud depend on whether iCloud Backup is used and which protection setting applies. Advanced Data Protection extends end-to-end protection to backups. | Check location and date. [Apple’s September 2025 UK notice](https://support.apple.com/en-gb/122234) said new UK users could no longer obtain that option. Neither document gives the percentage of older attachments under new post-quantum protections. |
| [Meta’s December 21, 2026 update](https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography/) | WhatsApp already uses new protection on connections between apps and messaging servers. The separate rollout for end-to-end protection began with one-to-one messages on mobile and web. | Group chats, earlier messages and [optional backup protection](https://about.fb.com/news/2025/10/making-it-easier-to-encrypt-whatsapp-chat-backups/amp/) need separate evidence. The notice gives no fraction of conversations covered. |
| [Signal’s rollout account](https://signal.org/blog/spqr/) | The provider distinguished starting a rollout from confirming coverage of every existing conversation. | A statement about future completion cannot measure current adoption. Seek a later completion report with the date and population covered. |
| [Signal Secure Backups](https://support.signal.org/hc/en-us/articles/9708267671322-Signal-Secure-Backups) | The optional archive has its own scope. Its base offering covers message history and 45 days of media, subject to exclusions such as view-once messages. | A retained text conversation can outlive an attached agreement in the backup. A missing attachment there does not prove that nobody else has a copy. |

**What if all you have is a screenshot?** In [Apple’s May 2026 guide](https://support.apple.com/en-gb/104972), a green bubble can represent several services. RCS conversations can have end-to-end protection on supported versions and carriers, depending on all participants. SMS and MMS lack it. A cropped image showing only the bubble color cannot distinguish those cases. Even the conversation’s encryption indicator says nothing about the approval of a contract or the later treatment of an exported copy.

**Two questions to keep separate.** End-to-end encryption describes who can read protected material. Post-quantum migration describes a change in the technology used to protect it. A statement about one does not automatically answer the other. These examples are product documentation, with no inspection of anyone’s device, messages or account.

When reviewing an old record, list the relevant periods, services, archives, exports and copies held by other parties. Ask what the service documented for each at the time. Preserve necessary evidence and respect retention requirements. Avoid collecting additional private copies merely to settle a question about possible exposure.

[How long records matter](lifetimes.md) · [Return to briefing](../Briefing.md)
