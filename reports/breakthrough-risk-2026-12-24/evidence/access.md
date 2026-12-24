# Who loses access during a transition?

A rushed change can interrupt a service even when no one has defeated its protections. The cases below establish that compatibility, staffing and access to redress can matter. They cannot estimate the size of a future disruption.

## How can 95% renewal coexist with nearly 300,000 revocations?

Estonia’s Information System Authority reported both after an emergency ID-card transition. **The 95% figure referred to cards used electronically.** Someone who only needed a physical identity document could still use it until its printed expiry date. Someone needing to sign online faced a different question.

| Date of official update | What the agency counted | What it tells a decision maker |
|---|---|---|
| [22 December 2017](https://ria.ee/en/news/half-suspended-id-cards-have-been-renewed) | About 800,000 cards affected. About 352,000 renewals, including 84,000 through service points. | Temporary locations helped. Physical identification and collecting medicines remained possible with an unrenewed card. |
| [28 March 2018](https://ria.ee/en/news/id-cards-can-be-renewed-until-late-saturday-night) | 471,000 renewed, including 339,000 remotely and 132,000 at service points. | In-person locations handled about 28% of renewals to that point. A digital-only plan would have needed to account for this group. |
| [3 April 2018](https://ria.ee/en/news/majority-electronically-used-id-cards-were-renewed) | 494,000 renewals by the end of March. The authority reported 95% renewal among electronically used cards. Almost 300,000 certificates were revoked on April 1. | Roughly 30,000 cards used electronically at least once remained unrenewed. This is not a count of people denied services. |

Dividing 494,000 by the earlier estimate of 800,000 affected cards gives about **62%**. That rough comparison asks about all affected documents, including those rarely or never used online. It cannot replace the agency’s estimate for electronic users. The authority also reported no known identity misuse from the incident and described continuity of electronic services. Those observations weigh against assuming widespread disruption.

**A limit in the records.** December’s rounded summary lists 740,000 suspensions. April’s retrospective says 760,000. The releases do not explain the difference or link each renewal to an individual service outcome. Keep the counts attached to their respective dates. Do not subtract them to infer new incidents.

For a future transition, request three counts for the same period and group. How many people need the service? How many still have at least one usable route? How many completed the task before their deadline? A renewal rate alone answers none of these reliably.

## When an important minority changes the decision

**Public health.** In March 2020 [Mozilla reversed a change in Firefox 74](https://hacks.mozilla.org/2020/03/security-means-more-with-firefox-74-2/) to preserve access to government sites carrying COVID-19 information. [Firefox 78 release notes](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/78) subsequently recorded removal of the older protocol versions. A critical site serving relatively few people may outweigh aggregate adoption figures. The release notes establish a decision and a subsequent change. They do not count patients denied care or establish a safe delay in a different emergency.

**Older devices.** In [December 2020, Let’s Encrypt](https://letsencrypt.org/2020/12/21/extending-android-compatibility) announced an arrangement to maintain compatibility with older Android devices. [Its subsequent transition notice](https://letsencrypt.org/2023/07/10/cross-sign-expiration.html) reported an increase from 66% to 93.9% in the share of Android devices recognizing the newer root over three years. The organization subsequently changed its default in February 2024. The share outside that measure fell from roughly one in three to one in sixteen. These are proportions of a changing device population. They do not tell us how many individuals were disconnected or how long another migration will take.

## Can two devices leave someone with one way back in?

On [December 14, 2026](https://fidoalliance.org/why-passkeys-remain-essential-as-cryptography-evolves/), the FIDO Alliance said public information gave it no indication that passkey deployments had been compromised. It continued to recommend using passkeys while urging organizations to speed up preparations for changes in cryptography. This is the standards group’s assessment at that date. It supplies no count of accounts that have completed a transition.

A passkey lets someone sign in to a service. [NIST’s guidance on synchronization](https://pages.nist.gov/800-63-4/sp800-63b/syncable/) explains how a provider can make a credential available across devices. Consider a phone and a laptop that already have it. The laptop could still work if the phone is lost. If **both** need replacement, restoring the same credential to either new device may depend on access to one provider account. Ask what each backup actually covers before counting two independent options.

| Published recovery time | What that clock measures | What may still be missing |
|---|---|---|
| [Apple Account, within 72 hours](https://support.apple.com/en-us/118574) | A message with the expected time of access when using the account recovery process. | Recovery itself may take several days or longer. Apple Support cannot shorten that wait. This wait applies to the account recovery process. |
| [Login.gov, 24 hours](https://www.login.gov/help/manage-your-account/delete-your-account/) | A required wait in its last-resort deletion process after losing all authentication methods. | A new account and access to the agency service. Information saved by the agency survives deletion of the login. |

These examples involve separate services and different events. Neither establishes a recovery deadline after a cryptographic warning. [Login.gov recommends at least two authentication methods](https://login.gov/help/manage-your-account/add-or-change-your-authentication-method/). Check which provider-approved options remain available without the usual device. Never delete an account in response to an unsolicited warning.

**For a deadline today**, contact the organization that owns the deadline through a known channel. Ask how it will accept and acknowledge a timely request during an interruption. A recovery email does not show that a benefits office received a filing. Likewise, proof of sign-in cannot show [permission for a particular payment](approval.md#what-if-everyone-agrees-who-signed).

### Did 36% of people sign in with a passkey?

We cannot tell. The [October 2026 Passkey Index, pp. 3–7](https://fidoalliance.org/wp-content/uploads/2026/10/Passkey-Index-October-2026.pdf) collected confidential data from 15 consumer services. For each measure it gave every service that answered equal weight. Results were compiled on September 21, before the December advisories.

| Measure | Average | Reporting services |
|---|---:|---:|
| Active accounts eligible for a passkey | 90% | 13 |
| Eligible accounts with a passkey enrolled | 42% | 13 |
| Successful sign-ins using a passkey | 36% | 12 |
| Passkey sign-in attempts that succeeded | 93% | 12 |

The 36% includes repeat authentication and **excludes account recovery**. The 93% asks a different question. A person can make many attempts. Neither figure counts people who regained access or accounts that adopted new cryptography.

**Why the weighting matters.** Imagine two services where 12% and 60% of successful sign-ins use passkeys. Their average is 36%. If the first handles 900 sign-ins and the second 100, the combined count is 108 + 60 = 168 out of 1,000. Swap their sizes and it becomes 12 + 540 = 552. Both examples fit the same average. The actual distribution remains unknown.

**The comparison also changed.** The [2025 report, slides 2–4](https://fidoalliance.org/wp-content/uploads/2025/10/FIDO-Passkey-Index-October-2025.pdf), had nine contributors and described 36% enrollment among all accounts. The 2026 retrospective describes that earlier 36% as a share of eligible accounts, with about 34% across all accounts. The later report also describes the earlier 26% use figure in terms of successful sign-ins, where the original slide says all sign-ins. The authors describe the comparisons as directional. Before estimating a change in exposure, ask for matching provider groups, consistent definitions and the count of people who could recover access by their deadline.

## Who gets through after proof of identity?

The [UK National Audit Office’s investigation](https://www.nao.org.uk/press-releases/investigation-into-verify/) reported 48% verification success in early 2019 against a 90% projection. It excluded people who left before choosing a provider. Departments faced extra manual work. The [Verify service has since closed](https://www.gov.uk/government/publications/introducing-govuk-verify/introducing-govuk-verify).

**Two steps in one group.** The [full audit, paragraphs 1.16–1.17](https://www.nao.org.uk/wp-content/uploads/2019/03/Investigation-into-verify.pdf#page=18), gives a more useful calculation for people trying to access the UK driving agency’s services via Verify in 2018. Of that group, 38% created an account. Of those who created an account, 8.3% could not use the service because their information did not match agency records.

For an illustrative 10,000 people at those rates, about 3,800 would create accounts. About 315 of those would fail the subsequent match, leaving roughly **3,485** who cleared both hurdles. This is an upper bound on completions through that route at those assumed rates. Some could still fail later. Others could succeed by a different route. Subtracting 8.3 percentage points directly from 38% would put the second failure rate over the wrong population.

**One identity, several duties.** [Companies House, November 18, 2026](https://www.gov.uk/government/news/identity-verification-is-making-the-uks-company-register-more-trustworthy), reported compliance by about 90% of live companies and more than 12 million appointments verified. Under [its guidance for directors and people with significant control](https://www.gov.uk/guidance/when-you-need-to-verify-your-identity-for-companies-house), a director can have obligations for several companies, and the same person may need to confirm two roles in one company. An appointment count cannot tell us how many distinct people were able to act. The 90% here has no connection to the earlier Verify projection.

For a replacement credential, count people, roles and completed tasks separately. A payroll officer who can sign in but can no longer act for one subsidiary has recovered access to the account while that subsidiary’s payroll may still be at risk.

**A counterexample to assuming every alternative is independent.** [Login.gov’s postal option](https://www.login.gov/help/verify-your-identity/verify-your-identity-in-person/) can help a person who has trouble photographing an ID. It is available only for participating agencies and requires steps online before the visit. It cannot by itself solve loss of online access. A route can be useful for one problem and unavailable for another.

### How much extra work could reach the counter?

The [UK Cabinet Office’s April 2024 reply](https://questions-statements.parliament.uk/written-questions/detail/2024-03-26/20637/) gives successful GOV.UK One Login identity checks from August 1, 2023 through March 26, 2024. The eight monthly columns include a partial March. Summing each route reproduces the published totals.

| Route | Reported successes |
|---|---:|
| App | 1,843,615 |
| Web questions | 53,801 |
| Post Office | 8,556 |
| Sum | 1,905,972 |

**A small shift can more than triple demand on one route.** The Post Office accounted for about 0.45% of the summed successes. Suppose 1% of those successful app checks instead needed a successful branch check over the same interval. Holding existing branch volume fixed, that would add about 18,436 to 8,556, or **26,992** in total. That is **3.15 times** the original volume. This hypothetical measures required successes, without estimating visits, the mix of branches, staff time, spare capacity or a failure rate. The observed mix could be different today.

**What happened at the next step?** In a separate [November 2025 answer about Companies House](https://questions-statements.parliament.uk/written-questions/detail/2025-11-18/92212/), 47,867 people selected the Post Office route and 40,639 attended, about **84.9%**. The difference of 7,228 does not establish permanent exclusion. Some might still have been waiting or used another route. Attendance does not tell us who passed or completed a filing. Applying this percentage to the earlier table would mix different periods, services and outcomes.

**Which interruption can the branch cover?** [Public guidance](https://www.gov.uk/guidance/proving-your-identity-at-a-post-office) describes online steps before the visit and a later sign-in to retrieve the result. A result is usually ready within 24 hours. [Guidance for participating services](https://tech-docs.account.gov.uk/integrate-with-integration-environment/helping-your-users-after-their-in-person-identity-checks/) describes a 16-day window from starting the process through returning online. A branch can help someone without a suitable phone. If the shared sign-in service is unavailable, a successful visit alone cannot finish the task. Check the original filing deadline separately.

### Does an approved purchase mean staff can get into work?

**Consider the credentials of people needed during recovery.** The US General Services Administration [reported in August 2026](https://www.gsa.gov/blog/2026/08/24/gsa-leads-the-transition-to-quantumresistant-technology) that its building access evaluation program was starting to include post-quantum technology. This describes work on the evaluation process. To establish coverage, a facility would need evidence from its own deployment.

| Question for the facilities team | What the public documents establish |
|---|---|
| Can the agency still buy the old cards? | The [FIPS 201 product list, Legacy PIV Cards](https://www.idmanagement.gov/fips201/) tells agencies to stop purchasing listed legacy card stock by June 30, 2027. Its note specifically addresses agencies still upgrading. Check the product’s category and the acquisition rules. |
| Can staff still use existing cards? | The same note calls for use of that stock to end no later than June 30, 2032. The five-year interval separates purchasing and retirement. Neither date establishes the expiration or status of any individual credential. |
| Does the general maximum extend that date? | [NIST FIPS 201-3](https://pages.nist.gov/FIPS201/FIPS201.html) sets a maximum personal identity verification card validity of six years. It supplies no extension of a product-specific retirement date. A card issued later from existing stock may have less time available. |

These legacy dates illustrate procurement and retirement. They are not general post-quantum deadlines. [GAO’s 2018 review and recommendation tracker](https://www.gao.gov/products/gao-19-138) also distinguish a product list from a government-wide measure of implementation. As of May 2026, GAO was awaiting information about its recommendation on the baseline. This says little about any particular facility.

**Evidence to seek.** For each essential shift, ask the service owner how many authorized staff needed access, how many reached their posts on time after the change and whether any exceptions delayed the service. Keep personal records confidential. A successful purchase provides none of those counts.

## When the preferred way to get help disappears

Suppose a change leaves customers with a telephone line as the only alternative to the app. The line may answer promptly while people who cannot use a voice call still miss the deadline. Two questions from the UK Financial Conduct Authority’s [2024 survey, slide 145](https://www.fca.org.uk/publication/financial-lives/fls-2024-financial-inclusion.pdf#page=145) illustrate what an aggregate service report could miss.

| Question for people with specific access needs | Before excluding uncertain answers | Among those who gave a definite answer |
|---|---|---|
| Did withdrawal of a preferred way to communicate cause difficulty? | 17% said yes among 233 respondents. | 20% reported difficulty and 10% were content with another method among 193 respondents. |
| Did the provider make adjustments during the relevant interaction? | 45% reported no adjustment among 131 respondents. | Among 114 respondents, 53% reported none, 39% helpful adjustments and 9% unhelpful adjustments. Rounding explains the extra point. |

The percentages are weighted and the respondent counts are unweighted. The [data tables, volume 18, SpecificAccessibilityNeeds, tables 79–82, XLSX](https://www.fca.org.uk/publication/financial-lives/financial-lives-survey-2024-tables-volume-18-consumers-experiences-financial-services.xlsx) show both bases. The [questionnaire, pp. 577–579](https://www.fca.org.uk/publication/financial-lives/financial-lives-survey-2024-questionnaire.pdf#page=577) includes people who attempted tasks such as contacting a provider, complaining or switching. It does not establish that every person requested an adjustment or that the provider refused one. The two groups differ. Multiplying their rates would be misleading.

**Decision for the hypothetical change.** Keep an accessible alternative for the same task. Verify that people who cannot use the new route can complete it by the deadline, including anyone who needed help before. Look for failed attempts and people who never started. These small survey groups describe ordinary financial services. They cannot predict a failure rate during a cryptographic transition.

## A working app may have lost its next update

Two clinics use the same mobile operating system. One gets an app through the public store. The other receives an internal release. A supplier says the old certificate is expiring. Should both clinics expect the same interruption?

**No.** Ask which certificate, distribution route and function the notice covers. The examples below describe published product policies. Expiry is scheduled. Revocation withdraws trust by a separate decision. Neither by itself establishes misuse or a general failure of cryptography.

| Published example | What may still work | What changes |
|---|---|---|
| [Apple, iOS App Store distribution](https://developer.apple.com/help/account/certificates/certificates-overview/) | Under a valid developer membership, existing store apps are unaffected by expiry or revocation of that distribution certificate. | New submissions and updates cannot use the affected certificate. |
| Apple, in-house distribution under the same guidance | A user may still have an installed copy. | Apps signed with the expired or revoked certificate can no longer run. A replacement release is required. |
| Apple, Wallet passes under the same guidance | Installed passes continue to work on certificate expiry. | New passes and updates require a valid certificate. Revocation also affects existing passes. |
| [Microsoft, Secure Boot certificate expiry](https://support.microsoft.com/en-au/servicing/os/secure-boot/2026/02/when-secure-boot-certificates-expire-on-windows-devices) and [October 2026 transition notice](https://support.microsoft.com/en-au/servicing/os/secure-boot/2026/10/kb5132953-windows-production-ca-2011-expiration-bootloader-updates) | Windows continues to start and ordinary updates can continue. | Future security updates for the early startup process depend on the certificate transition. |

There is a similar difference between **new and existing** products in an actual migration. In [December 2026 Google](https://blog.google/security/post-quantum-security-on-android/) described updated signing as a default for new apps in its Play signing service and a separate transition for existing ones. A count of new releases cannot establish coverage of earlier installations or apps distributed elsewhere.

**Purchasing decision.** For each essential app ask the supplier to document three outcomes separately. Can current users still work? Can they receive the next approved update? Can a replacement device regain the service? Seek evidence for the distribution channel the organization actually uses. A satisfactory answer for all three would narrow the continuity risk for that product.

**If a release is disputed**, retain the approved version, its source history, independent release authorization, delivery records and relevant dates under applicable retention rules. [NIST’s Secure Software Development Framework 1.1, PS.3.1–3.2](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf#page=19) recommends safeguarding release files and records of component origin. Archives can help establish what was distributed. A genuine release can still be [faulty](contagion.md), and preserving a file alone cannot prove who approved it.

### Can an independent rebuild resolve a disputed release?

**One question it can answer.** Can independent teams produce the same file from the stated source code, instructions and build environment? [Bitcoin Core describes](https://bitcoincore.org/en/download/) a process in which contributors separately produce the software and publish signed results. If trust in the signatures themselves has come into question, ask how the people and records behind those statements were independently confirmed. Counting signatures cannot settle that question.

| Observation | What it changes | What still requires evidence |
|---|---|---|
| Two independent teams reproduce the exact file | Greater confidence that the file corresponds to the source they used | Who authorized that version, whether it was suitable and which devices received it |
| Two websites display the same file | Agreement about what was displayed | Whether both relied on a single upstream copy |
| A previously reproducible file no longer matches | Reason to investigate the discrepancy before relying on the result | Its cause. [F-Droid reports](https://f-droid.org/en/2025/05/21/making-reproducible-builds-visible.html) that a change to its build software interrupted reproducibility for its client and that a configuration correction restored it. |

**Which release was measured?** In [a May 9, 2026 Debian presentation](https://reproducible-builds.org/_lfs/presentations/2026-05-09-Reproducing-Debian-in-the-real-world/), Holger Levsen reported 95.6% for the main trixie collection on amd64. A separate trixie-updates slide reported 100% for that architecture, based on just two successful sources. Neither result estimates how many users had a particular release installed or how many files were safe.

For a disputed wallet application, seek the exact release, the independent comparison record, the approval for distribution and evidence of installation. Even perfect agreement on all four leaves [who approved a particular payment](approval.md#keep-the-evidence-separate) as a separate question.

### Does 99.3% completion mean 99.3% installed an update?

**No.** A US vehicle recall shows what a software completion figure can include. In [the owner notice for campaign 22V-702](https://static.nhtsa.gov/odi/rcl/2022/RCONL-22V702-3383.pdf#page=1), Tesla described a remotely delivered software remedy for power window behavior. The recall concerns vehicle safety. It illustrates a reporting question that also arises when a supplier promises to change signing software across a large fleet.

The [fifth quarterly report](https://static.nhtsa.gov/odi/rcl/2022/RCLQRT-22V702-6214.PDF#page=1) includes the earlier quarters. The [sixth](https://static.nhtsa.gov/odi/rcl/2022/RCLQRT-22V702-6663.PDF#page=1) keeps the same population of 1,096,762 vehicles. Each of those reports shows zero removed and zero unreachable in the periods listed. Read the totals as cumulative.

| Reporting period | Reported remedied | Share of original population | Outside that count |
|---|---:|---:|---:|
| Jan–Mar 2023 | 738,655 | 67.35% | 358,107 |
| Apr–Jun 2023 | 1,023,766 | 93.34% | 72,996 |
| Jul–Sep 2023 | 1,042,552 | 95.06% | 54,210 |
| Oct–Dec 2023 | 1,079,075 | 98.39% | 17,687 |
| Jan–Mar 2024 | 1,081,448 | 98.60% | 15,314 |
| Apr–Jun 2024 | 1,083,785 | 98.82% | 12,977 |

**Which clock?** The owner notification date was March 31, the last day of the first quarter shown. The first row cannot measure responses to three months of owner notices. In the following quarter the recorded total grew by 285,111. Between the fifth and sixth reports it grew by 2,337. Neither increment establishes how many owners chose to install an update.

**What changed later?** The [2025 annual list, row 22V702](https://www.nhtsa.gov/sites/nhtsa.gov/files/2026-01/2025-recall-completion-rates.pdf) gives 99.3% for the eighth quarterly report. The year identifies when that report was submitted. [NHTSA’s calculation](https://www.nhtsa.gov/sites/nhtsa.gov/files/2025-01/recall-completion-rates-report-update-01172025.pdf) includes inspections where no remedy was needed and returns to inventory. It can also exclude certain unavailable vehicles from the denominator.

Even if the denominator stayed at 1,096,762, rounding to the nearest tenth of a percentage point permits **7,129 to 8,225** vehicles outside the completion count. That is a conditional calculation, not an observed count of unsafe vehicles. The annual percentage alone cannot recover the exact number or identify the people who relied on them.

**For a security transition**, request separate counts of installations verified on devices in service, units already compliant, removals, unresolved units and owners reached. For an essential service, identify whether any unresolved device has [no substitute](lifetimes.md#when-retiring-equipment-affects-people-who-never-reply). A supplier’s release date does not answer that question.

### Can a missing report change a readiness decision?

Yes. In [Microsoft’s Windows Autopatch guide](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/secure-boot-status-report), **Up to date** and **No Data Observed** can both describe one device. The first concerns the certificates its configuration requires. The second concerns experience updating *similar* devices. Conversely, high confidence in the group cannot establish that this particular machine has received the change.

**A more consequential ambiguity.** The guide says **Not applicable** can appear where the required diagnostic data are missing. Data can take up to 12 hours to appear after the relevant update and restart. After more than 28 days of inactivity recent data may be unavailable. A machine held in reserve for emergencies deserves a separate check. Verify the reason for exclusion against dated inventory records before dropping it from a progress report.

Suppose a service has 100 devices. The following numbers are invented. Its policy requires evidence that at least 90% of applicable devices are current.

| Inventory evidence | Treatment | Reported result |
|---|---|---|
| 85 current, 5 behind, 10 labelled inapplicable | Exclude all ten on the label alone | 85 of 90, or 94.4%. Apparent pass. |
| Only four exclusions confirmed | Keep six unresolved in the count until checked | 85 of 96, or 88.5% confirmed. Insufficient evidence. |
| All six confirmed in scope, two current and four behind | Count each once | 87 of 96, or 90.6%. Pass under the example policy. |

**What to request.** Ask for the last observation date, which devices actually need the change, which completed it, which are still unresolved and whether any support an essential service alone. Even the last row leaves nine behind. This example concerns an ordinary certificate transition. It supplies no population estimate for Windows or for [post-quantum deployments](timing-and-coverage.md#3-what-is-actually-in-service).

## A passport, a passenger and a crossing record

Suppose a border authority questions one source of digital signatures for a specific period. A traveller has an urgent connection. Three different decisions are in play.

* **What did the issuer attest to?** [ICAO’s explanation of passport validation](https://www.icao.int/icao-pkd/epassport-validation) describes checking the origin and integrity of the data on the chip. A question about that evidence leaves the document review open. It does not establish that this traveller presented a false document. Identity and the decision to admit a person remain separate questions for the responsible authorities.
* **Can officials process the queue in time?** During the UK passport-gate outage on May 7, 2024, [the minister told Parliament](https://hansard.parliament.uk/Commons/2024-05-08/debates/4453EA34-02A8-4904-B9B4-AFB7B767ACB6/details) that checks continued, technical work began within six minutes and many passengers waited two to three hours. The Home Office attributed the incident to a network problem. Those waits were neither an average nor a maximum. They demonstrate a cost even when officials maintain checks.
* **Was the crossing recorded correctly?** In a separate jurisdiction, the [European Commission](https://home-affairs.ec.europa.eu/news/entryexit-system-ees-fully-operational-2026-04-10_en) reported more than 52 million entries and exits registered by the time the Schengen Entry/Exit System reached full operation on April 10, 2026. Those are events. One person can make several crossings. [Article 52 of the EES regulation](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A02017R2226-20260612#page=53) and the [official traveller leaflet, p. 3](https://www.government.nl/site/binaries/site-content/collections/documents/2025/09/15/leaflets-entry-exit-system/ees-leaflet-a5-en-digital.pdf#page=3) address requests for access and correction. The existence of a process cannot establish that a particular record is correct or that a decision will come before departure.

**In the exercise**, ask the authority for the review outcome, the person’s actual wait and confirmation that any correction reached the records used for later decisions. Reopening the gate would answer none of those questions by itself. The UK outage and the EU system are separate examples. Neither is evidence of a cryptographic incident.

## A public-service decision

Suppose a beneficiary needs to renew coverage on Friday. The usual sign-in route is unavailable. A service desk reports that appointments are open on Monday. Record the Monday appointment and the Friday deadline separately. Establish whether an authorized person can preserve the claim date, arrange accessible help and confirm the beneficiary’s status in time. Avoid promising an extension that nobody can grant.

| Owner | Ask before changing the service | What would reduce concern? |
|---|---|---|
| Service owner | Which people may lose access even if overall completion looks good? | Results by route, device support and accessibility needs, with small groups protected against identification. |
| Operations lead | Can the alternative handle the extra work without the original service? | Evidence of completions during the disruption, queue age, available staff and deadlines met. |
| Case reviewer | Who can correct a mistaken denial and notify the applicant? | A recorded decision, the time it took, the remedy and whether the underlying service resumed. |
| Privacy lead | Does recovery demand sensitive documents people cannot safely provide? | An approved accessible channel, minimum collection and a documented retention period. |

[NIST SP 800-63A-4, Redress Requirements](https://pages.nist.gov/800-63-4/sp800-63a.html) calls for a discoverable, usable complaints process and assessment of its effectiveness in the identity proofing context. For this exercise, follow the same group of applicants from first contact to receipt of service. Record withdrawals, unresolved cases and missed deadlines. Count a repeat visit as more work, not another person helped. Identify people who may never have been able to start, and state when that number is unknown.

**What would change the priority?** Evidence that the alternative meets deadlines for the affected group reduces the case for delaying a transition on access grounds. A successful average accompanied by persistent failures for one group warrants a specific remedy. Decisions about emergency changes also require the responsible authority’s current security guidance.

[Compare readiness evidence](readiness.md) · [Who authorized the payment?](approval.md) · [Return to briefing](../Briefing.md)
