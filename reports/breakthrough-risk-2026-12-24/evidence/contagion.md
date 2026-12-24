# What would turn a trust shock into a financial crisis?

**Conditional analysis · 24 December 2026**

A serious service failure can stop at one provider. Conversely, several institutions can come under funding pressure before anyone establishes why a payment was disputed. To judge whether the problem is spreading, follow the obligations and consider alternative explanations at each step.

## How can $20 million at closing hide a $45 million gap at noon?

**Fictional payment schedule.** A provider pauses a $75 million transfer while reviewing a dispute about approval. Its counterparty starts the day with $30 million and expects that money at 09:30. Three payments are due, $25 million at 10:00, $50 million at noon and $30 million at 15:00. A separate $20 million comes in at 16:30. All times use the same local clock.

If the first receipt arrives at 09:30, the counterparty can cover all three payments. If it arrives at 14:30, the counterparty has only $5 million before the $50 million noon payment. It needs another **$45 million by noon** to meet every deadline. Both schedules end at $20 million if all transactions eventually settle.

**What the calculation measures.** At each cutoff, subtract all amounts due so far from opening cash and receipts already usable. The largest deficit is the temporary funding required to pay everything on time. Give a backup facility credit only to the extent it is available when needed. A facility using the same paused route might be unusable. The exercise assumes a single currency and account, no fees or other obligations and credit that can be drawn from its stated start time and repaid after the last receipt. Closing cash excludes borrowing and assumes all payments have been completed, including late ones.

**Why timing can spread trouble.** If a supplier counts on the noon payment for its own 13:00 payroll, a delay can reach employees. Payroll can still clear if the supplier has independent cash. Counting the supplier’s entire payroll as a loss just because the first receipt was late would skip that question. A missing receipt, an unmet deadline and an unrecoverable loss need separate evidence.

The [Basel Committee’s liquidity monitoring framework, SRP50.65–74](https://www.bis.org/committees/bcbs/basel-framework/standard/srp/50/inforce/2019-12-15/published/2019-12-15) uses cumulative payments and highlights obligations with specific deadlines. Its measures use actual transaction records. This example instead asks what funding a hypothetical schedule would require. [New York Fed economists](https://libertystreeteconomics.newyorkfed.org/2024/10/the-dueling-intraday-demands-on-reserves/) describe how banks may wait for incoming funds before sending payments. In a [historical Fedwire study, p. 9 of the PDF](https://www.newyorkfed.org/medialibrary/media/research/epr/02v08n2/0211mcanpdf#page=9), researchers reported unusually high intraday overdrafts on September 11–13, 2001 as payment timing became less coordinated. The disruption had a different cause. It illustrates a financing need, without calibrating this example or a future crisis.

## What if only one currency arrives?

Suppose an institution pauses outgoing payments to verify disputed instructions. In an exchange of two currencies, the other party may already have committed its payment. The full amount can be at stake even when the exchange rate hardly moved.

**The historical case.** The [Bank for International Settlements (BIS), June 2026, pp. 1–2](https://www.bis.org/publications/uncovering-fx-settlement-risk-new-measures-2025-bis-triennial-survey_1.pdf), describes Bankhaus Herstatt’s closure on June 26, 1974. Counterparties had paid German marks in Frankfurt. Herstatt’s correspondent in New York suspended outgoing dollar payments. The example concerns a bank failure. The common question for a trust disruption is when a payment can still be stopped with certainty.

**Fictional trade.** A bank sells €9 million for $10 million. All times are on one clock. At 09:00 it loses the guaranteed ability to cancel the euro payment. A warning arrives at 09:10. The bank owes a separate customer $10 million at 11:00.

| Arrangement | What happens at 09:10? | What could still go wrong at 11:00? |
|---|---|---|
| Separate payments | Even if the euro account still shows the money, cancellation is uncertain. If the euros leave and dollars never arrive, the full amount sent may be lost. | The bank may need $10 million from another source. |
| Payment versus payment | Assume the service makes each final transfer conditional on the other. If no dollars arrive, the bank does not permanently give up its euros through that exchange. | It still lacks the dollars. Replacing the trade may also cost more. |

[Basel Committee guidance, §§20.26–31 and glossary](https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/rma/20), starts the exposure at the loss of assured cancellation. For measuring that exposure, establish final credit and reconcile it to the particular trade. If final credit occurs at 10:30 but staff cannot match it until 11:15, record both times. The bank needs separate evidence of whether its customer received dollars by 11:00. The possible principal loss and the funding need describe the same missing exchange proceeds from different perspectives. Adding them would overstate loss.

### How often do institutions use linked payments?

The [BIS survey, Table 2 and Graph 2](https://www.bis.org/publications/uncovering-fx-settlement-risk-new-measures-2025-bis-triennial-survey_1.pdf), covered actual settlement involving two-way payments reported across 49 jurisdictions. It uses average daily gross obligations settled in April 2025. Values are in billions of US dollars.

| Method | Daily amount | Remaining concern |
|---|---:|---|
| Payment versus payment | 5,157 | A trade can fail to complete, leaving a funding need. |
| Within a banking group | 4,950 | Entities can have different legal obligations. |
| Obligations offset before settlement | 2,167 | $337 billion remained to settle after offsetting. It is already represented in the gross figure. |
| Bank accounts with controls on timing | 496 | The protections can differ for the two parties. |
| Gross bilateral settlement | 1,416 | The full payment can be exposed if the other side fails to deliver. |
| Total | 14,186 | Activity over a day, without a measure of simultaneous loss. |

Of the $1,416 billion in the last category, $347 billion was eligible for payment versus payment. That is **24.5% of the category**, or **2.4% of the whole** using the published dollar figures. The study mentions missed processing cutoffs among possible explanations. It does not attribute the full amount to delays. Neither percentage measures losses or the likelihood of a cryptographic event.

**What to ask about a new service.** [BIS Project Agorá](https://www.bis.org/project/agora) demonstrated linked settlement across currencies in a prototype and described plans for transactions using real value. Check actual participation, legal finality, value settled, exceptions during interruptions and access to the required currency by the deadline. An FX survey cannot establish how a particular stablecoin exchange handles either payment.

### Did six currencies have six separate failures?

On February 27, 2025 a single disruption in Europe reached the foreign exchange market. The [ECB’s review, §6.1](https://www.ecb.europa.eu/press/intro/publications/pdf/ecb.miptopical251107.en.pdf), reports that CLS suspended payouts for several hours in euros, Canadian and US dollars, Swiss francs, pounds sterling and Swedish kronor. The two other systems it discusses, EURO1 and STEP2, settled later without rejecting payments or files. That assurance applies to those systems.

**Check two records.** Under the [July 2025 CLS Bank rules, §§5.3 and 7.3](https://www.cls-group.com/media/cwzk1bjy/cls-bank-international-rules_21_july_2025.pdf), settlement on the bank’s books and payout to the member’s designated account are separate events. Ask when the exchange became final, then when the member could spend the proceeds elsewhere. A firm can need temporary funding even after the first step.

The rules illustrate the distinction using an edition published after the incident. The ECB account establishes a common disruption and delayed payouts. It leaves the status of particular trades and any loss of principal unresolved. [Margin calls during the same incident](contagion.md#when-the-margin-calls-went-through) show why the next deadline matters.

## Could a margin call spread the shock?

When prices move, a participant may have to deliver cash or other collateral at short notice. That protects its counterparties. If many participants need the same cash at once, it can also force sales in other markets. The [Financial Stability Board’s 2024 guidance](https://www.fsb.org/2024/12/liquidity-preparedness-for-margin-and-collateral-calls-final-report/) asks nonbank participants to prepare for those demands.

**A case where it happened.** In September 2022 a jump in UK government bond yields forced funds that manage pension risks to find collateral quickly. Selling more bonds put further pressure on prices. [Bank of England staff, December report §5 and notes 13–14](https://www.bankofengland.co.uk/financial-stability-report/2022/december-2022) estimated calls of **more than £70 billion** for the relevant funds and pension schemes from September 23 through October 14. Staff put gilt sales at about £23 billion for liability-driven investment funds and £14 billion for defined-benefit pension schemes. The estimates have incomplete coverage. Existing cash and sales of other assets also helped.

The [Bank’s review of its intervention](https://www.bankofengland.co.uk/quarterly-bulletin/2023/2023/financial-stability-buy-sell-tools-a-gilt-market-case-study?sf183860239=1) records **£19.3 billion** of purchases, split between £12.1 billion conventional and £7.2 billion inflation-linked gilts. The Bank subsequently sold the holdings. Do not subtract purchases from calls to infer an unpaid balance. A central bank buying securities in the market and a participant meeting a demand for collateral are different transactions.

**Apply it to the fictional noon gap.** The schedule above needs $45 million of temporary funding with the late receipt and $30 million of opening cash. Suppose the provider reports $30 million of undrawn credit and $20 million it could borrow against securities.

| Assumption for noon | Independent resources | Unfunded amount |
|---|---:|---:|
| Two distinct facilities can both pay on time. | $50m | $0 |
| The $20m is part of the same $30m facility. | $30m | $15m |
| The credit line is independent, but the securities cannot generate funds until 2 pm. | $30m | $15m |

The last two cases look the same at noon. Only the third gains $20 million of additional borrowing capacity at 2 pm. To reproduce the comparison, reset the schedule, set the first line to $30 million and change only when the second line is available. Verify the lender, pledged assets, limits and usable time before combining sources. A delay alone does not prove forced selling. To apply the UK example to [a weekend crypto-market shock](market-access.md#what-happens-if-the-news-breaks-on-saturday), look for actual demands for collateral, depleted resources and linked sales that impair market functioning. The historical figures cannot predict the scale.

### When the margin calls went through

On February 27, 2025 a hardware failure disrupted the Eurosystem’s large payments service T2 and its securities settlement service T2S. **Timing protected clearing houses.** According to the [ECB’s incident review, §§6–7](https://www.ecb.europa.eu/press/intro/publications/pdf/ecb.miptopical251107.en.pdf), participants had met initial margin calls before the outage. They met intraday calls through contingency arrangements or in other currencies. Some retail recipients had to wait until the next day even though their banks settled with one another that afternoon.

**Large transactions tell a different story.** The number of securities transactions settled looked much like previous days. The share of eligible activity that settled by day’s end showed the disruption more clearly.

| T2S settlement measure | 2024 average | February 27 | Decline in percentage points |
|---|---:|---:|---:|
| By transaction count | 94.4% | 90.1% | 4.3 |
| By transaction value | 97.7% | 83.5% | 14.2 |

The [ECB’s annual report, Chart 29 and note 16](https://www.ecb.europa.eu/press/targetservar/html/ecb.targetservar2025.en.html), gives **97.3%** by value for February as a whole. Even a monthly report can hide the worst day. These rates compare settled activity with eligible activity. The differences from last year’s averages cannot isolate the effect of the outage or measure permanent loss.

**Who could cancel the penalties?** On March 14, [European securities supervisors](https://www.esma.europa.eu/sites/default/files/2025-03/ESMA74-2119945926-3232_Statement_on_non-application_of_cash_penalties_due_to_major_incident_affecting_T2S_and_T2.pdf) said cash penalties for failed settlement under the relevant rule should not apply for February 27 and 28 at any European Economic Area central securities depository. Delayed reports had complicated reconciliation beyond the initial outage. The ECB could not make that decision as system operator. Its review records the removal of the affected T2S penalties during March 17–21. Compensation claims followed a separate process.

**Apply the counterexample.** If a clearing service pauses to verify approvals, establish which calls had already settled, which alternatives the clearing house actually accepted, and how much remained unpaid at each deadline. An alternative currency helps only if the participant can deliver it and the recipient accepts it. Check separately for late securities deliveries, [charges to customers](recovery.md#what-remains-after-a-late-payment-arrives) and evidence of forced sales. A subsequent waiver alone answers none of those questions.

## A run can outrun the investigation

Silicon Valley Bank announced a securities loss and plans to raise capital on March 8, 2023. By March 10 it had failed. To measure how quickly customers moved money, separate instructions, executed transfers, changes in balances and expectations about the next day.

### How much actually left Silicon Valley Bank?

The [Federal Reserve inspector general, pp. 15 and 29](https://oig.federalreserve.gov/reports/board-material-loss-review-silicon-valley-bank-sep2023.pdf), reported about $42 billion withdrawn on March 9 and described $100 billion as pending for March 10. The [Federal Reserve’s review, executive summary](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf), describes the latter as management’s expectation. A [May 2026 FDIC staff study, pp. 16–17 and 34–35](https://www.fdic.gov/center-financial-research/staff-studies-may-2026.pdf#page=38), examined bank and wire records, including what happened to the queue.

| March 2023 observation | Amount | What the number means |
|---|---|---|
| March 9 wire requests | About $54bn | Instructions submitted that day. About $41bn went out and about $1bn was cancelled that day. The published amounts are rounded. |
| March 9 net outbound wires | About $28.2bn | $41bn sent less $12.8bn received. That accounts for roughly 93% of the domestic deposit decline. |
| March 9 domestic deposit decline | $30.2bn | End-of-day balances fell from $150.7bn on March 8 to $120.5bn. The wire figures alone leave about $2bn of the change unexplained. |
| March 10 opening wire queue | $12.1bn | Prior-day requests awaiting execution in the systems the FDIC examined. Those requests were subsequently cancelled. |
| March 10 management expectation | About $100bn | Broader anticipated outflow. The FDIC notes that other systems could have held requests at earlier stages. No complete reconciliation is available here. |

The roughly $42bn headline is closer to gross outgoing wires than to the net balance decline. The published measures do not establish exact equivalence. Treating $142bn as completed transfers would combine a historical withdrawal estimate with prospective demand.

**Cancellation did not end demand.** Of depositors whose wires were cancelled on Friday, 55% sent new wires on Monday and 36% on Tuesday. The share sending on either day was 73%. The overlap was therefore about **18%** of the original group. Counting the two days separately would count some depositors twice. The new transfers totaled $8.3bn and $5.1bn, or **$13.4bn**, compared with $10.6bn previously requested by those senders. A later payment by the same depositor need not settle the same obligation.

**What to verify during a trust shock.** Ask the operator which systems and cutoffs are covered. Distinguish an early request from a payment ready for execution, a cancelled instruction from a new one, and an outgoing payment from the day’s net funding need. The urgency of each decision depends on the [next actual deadline](recovery.md#four-payments-out-four-receipts-back-one-person-still-waiting).

The [Financial Stability Board’s review](https://www.fsb.org/2024/10/depositor-behaviour-and-interest-rate-and-liquidity-risks-in-the-financial-system-lessons-from-the-march-2023-banking-turmoil/) found that technology made deposit transfers easier and faster and that social media influenced some runs. It supplies no reliable multiplier for the effect of an alarming post. People can react to a shared funding problem, learn from one another or repeat an incorrect report. All three can look similar in a news feed.

## What kept other banks operating?

[New York Fed researchers, Staff Report 1104, revised June 2026, §6](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr1104.pdf) used unusual interbank payment flows to identify 22 banks that experienced runs during March 9–14, 2023. Two banks failed during that window. The study excluded Silvergate’s earlier voluntary liquidation. The [companion analysis](https://libertystreeteconomics.newyorkfed.org/2024/12/anatomy-of-the-bank-runs-in-march-2023/) describes how large depositors contributed to the flows.

In the short run, surviving banks generally replaced deposits through borrowing, including from Federal Home Loan Banks and the Federal Reserve’s discount window. Over time, replacing lost funding could be more expensive. **The availability, timing and cost of substitute funding change the outcome.** For an exchange, fund or unregulated intermediary, require evidence of its own borrowing eligibility, usable collateral and settlement access. Those bank facilities cannot be presumed available.

The numbers describe a particular episode, detection method and time window. Dividing two by 22 would not estimate the probability of failure during a future trust shock. Some institutions can fail later, and an observed outflow is not an audited diagnosis of its cause.

## Do four bitcoin funds provide four independent routes?

**A shared name is a reason to investigate.** It cannot establish that a disruption reached every customer. A provider can perform separate functions for multiple funds. A fund can name more than one custodian without disclosing how quickly the other could take over.

The table uses four US trusts selected to contrast a named additional custodian, a sponsor affiliate and arrangements with one or several bitcoin custodians. It is a deliberately chosen sample. Each link leads to the September 30, 2026 Form 10-Q, using the unaudited investment schedule for quantities and the service disclosures for roles. BTC means units of bitcoin. The dollar figures show the investment at financial statement fair value, before other assets and liabilities.

| Trust at quarter end | BTC as displayed | Fair value in US dollars | Who was named for bitcoin custody? |
|---|---:|---:|---|
| [iShares IBIT](https://www.sec.gov/Archives/edgar/data/1980994/000143774926035539/ibit20260930_10q.htm) | 801,033 | $67,044,294,946 | Coinbase Custody. The sponsor reported no plans at that time to move bitcoin to additional custodian Anchorage. |
| [Fidelity FBTC](https://www.sec.gov/Archives/edgar/data/1852317/000119312526451451/ck0001852317-20260930.htm) | 183,167 | $15,330,573,000 | Fidelity Digital Assets, an affiliate of the sponsor. |
| [Bitwise BITB](https://www.sec.gov/Archives/edgar/data/1763415/000119312526451777/bitb-20260930.htm) | 37,926.1475 | $3,168,989,000 | Coinbase Custody. The filing notes pending trades can leave custody quantities temporarily different from reported investment quantities. |
| [ARK 21Shares ARKB](https://www.sec.gov/Archives/edgar/data/1869699/000121390026116875/ea0309786-10q_ark21shares.htm) | 34,578.4206 | $2,889,089,000 | Coinbase Custody, BitGo Bank & Trust, BitGo New York and Anchorage. The schedule gives a trust total, without a split between them. |

**Avoid counting the same trust twice.** The [December filing](https://www.sec.gov/Archives/edgar/data/1869699/000121390026129288/ea0315308-8k_21shares.htm) reports the name change to 21Shares Bitcoin ETF and a ticker change from ARKB to TBIT on December 14. The [December 15 prospectus](https://www.sec.gov/Archives/edgar/data/1869699/000121390026129389/ea0315225-424b3_21shares.htm) again names four custodians. The new ticker adds no fund to the September sample.

**How much does the choice of funds matter?** The four schedules sum to approximately **1,056,705 BTC**. The three funds that named Coinbase Custody held about **873,538 BTC**, or **82.7%** of this sample. Remove IBIT from numerator and denominator and the share becomes **28.4%**. The figures describe whole funds with that relationship. They cannot tell us Coinbase’s share of custody, the market share of these funds or the amount that would be lost or unavailable.

### Why compare units first?

The September investment schedules use different display precision. IBIT and FBTC show whole BTC. The other two show four decimal places. Three schedules report dollars in thousands. The table above expands those dollar amounts without adding precision. The reported principal market prices of **$83,697.25** for IBIT and FBTC, **$83,556.83** for BITB and **$83,551.79** for ARKB reconcile with the displayed schedules within rounding. That check cannot establish custody.

**Two valuation choices nearly cancel.** [Fidelity’s September 10-Q, Part I, Item 2, Selected Operating Data](https://www.sec.gov/Archives/edgar/data/1852317/000119312526451451/ck0001852317-20260930.htm) gives three values for its bitcoin investment. Start with the 4 p.m. principal market value of $15,304,852,517.

| What changes? | Value after the change | Difference from the starting figure |
|---|---:|---:|
| Keep the time, use the 4 p.m. index | $15,331,574,748 | +$26,722,231 |
| Keep the principal market basis, use the financial reporting cutoff just before midnight | $15,330,572,825 | +$25,720,308 |

Comparing the two end figures directly leaves only **$1,001,923** between them. Their near agreement conceals the effect of changing both basis and time. Neither difference establishes missing coins. In an incident, keep the valuation time, source and currency fixed for the comparison, then reconcile the units independently.

### When is a new custodian actually available?

A charter announcement can matter for a fund’s options. To count a replacement in a disruption, follow the application through to the named customer’s agreement and assets.

| Public record | What can be counted | What remains unproven |
|---|---|---|
| Payward National Trust Company | The [OCC register](https://apps.occ.gov/CAS/home/details?FilingID=MK7r1nVmRY1L&FilingSubtypeID=1093&FilingTypeID=2) records approval on December 3, 2026. The [decision letter, page 1](https://occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2026/cd1399.pdf#page=1), makes it preliminary and conditional, with final authorization required before business begins. [Kraken Prime’s announcement](https://blog.kraken.com/product/kraken-prime/kraken-prime-to-add-federally-chartered-custody-through-payward-national-trust-company) describes an option once operational. | Those documents alone cannot establish an operating alternative or any transfer from a customer’s current custodian. |
| BitGo Bank & Trust, N.A. | The [OCC letter](https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-125c.pdf#page=1) granted conditional approval for a conversion. The [application record](https://apps.occ.gov/CAS/home/details?FilingID=41LYO1wg5oje&FilingSubtypeID=1117&FilingTypeID=23) records both approval and effectiveness on December 12, 2025. [BitGo’s prospectus](https://www.sec.gov/Archives/edgar/data/1740604/000162828026003180/bitgoholdingsinc424b4-janu.htm) confirms completion. | The [ARKB filing](https://www.sec.gov/Archives/edgar/data/1869699/000121390026116875/ea0309786-10q_ark21shares.htm) names this entity and a separate BitGo New York entity among four custodians. Neither the conversion nor that list gives a balance for the national bank. |
| Fidelity Digital Assets, N.A. | The [OCC decision](https://occ.gov/news-issuances/news-releases/2025/nr-occ-2025-125d.pdf#page=1) links a conversion, a temporary bank and a merger. Charter 25365 refers to the conversion and 25398 to the resulting bank. [FBTC’s September filing](https://www.sec.gov/Archives/edgar/data/1852317/000119312526451451/ck0001852317-20260930.htm) identifies the provider by its new and former names, assigning custody of the trust’s bitcoin to it. | Counting both names as operating alternatives would double-count one relationship. Actual performance during an interruption is a separate question. |

The Payward example concerns a new bank. BitGo’s involved conversion of an existing institution. Their dates cannot estimate the duration of a future switch. The BitGo decision also specifies that the bank would take no deposits and would lack FDIC insurance. Check the particular institution and product before treating a bank charter as evidence of coverage.

### What could interrupt payment?

**A second dependency.** IBIT, BITB and ARKB also identified BNY Mellon for cash custody. A report of delayed cash could therefore merit a separate check even if the funds’ bitcoin balances reconcile. Check which payment actually required the provider, whether it was initiated on time and whether the recipient could use it. The same three funds appearing in both groups means their holdings cannot be added twice.

**What would narrow the risk?** Dated allocations, unsettled items, the affected legal entity, evidence of an independent operating route at the required volume and completion by the recipient’s deadline. For a particular investor, start with [what the share entitles its holder to receive](claims.md).

## Would a company have to sell its bitcoin?

**A price fall, a choice to sell and an obligation to raise cash are three different findings.** A loss of confidence could depress the price of bitcoin, impede a sale and make it harder for an exposed company to issue new shares at the same time. Look for a dated cash obligation, a shortage after other permitted funding, and evidence that a sale could settle in time.

**Example from Strategy.** In its [September 2026 quarterly filing, Liquidity and Capital Resources and Part II, Item 1A](https://www.sec.gov/Archives/edgar/data/1050446/000105044626000060/mstr-20260930.htm), Strategy reported approximately 847,666 bitcoin, all unencumbered at quarter-end. That snapshot supplies no basis for an automatic collateral call against those coins on a price decline. It does not establish later terms or immediate access. The board had authorized some sales at management’s discretion. The company also described a separate possibility of needing to sell if its dollar resources ran out and suitable financing proved unavailable.

**What did the billion-dollar decline mean?** The company distinguishes money reserved for preferred dividends and debt interest from a second pool for broader use. Under the policy in the quarterly filing, other uses of the reserve or reducing it below twelve months of expected dividends and interest required board authorization. Here are the two pools in millions of dollars, preserving each reported balance’s precision.

| As of 2026 | USD Reserve | USD Cash | Sum at printed values |
|---|---:|---:|---:|
| [Nov 15](https://www.sec.gov/Archives/edgar/data/1050446/000119312526462151/mstr-20261116.htm) | 4,750 | 151.2 | 4,901.2 |
| [Nov 22](https://www.sec.gov/Archives/edgar/data/1050446/000119312526470961/mstr-20261123.htm) | 3,730 | 1,090 | 4,820 |
| [Dec 13](https://www.sec.gov/Archives/edgar/data/1050446/000119312526495265/mstr-20261214.htm) | 3,680 | 847.4 | 4,527.4 |
| [Dec 20](https://www.sec.gov/Archives/edgar/data/1050446/000119312526504333/mstr-20261221.htm) | 3,660 | 1,080 | 4,740 |

* **November 15 to 22.** The reserve fell by $1,020m. The two pools together fell by about **$81m**. The November 23 filing says the board authorized moving up to $1bn between them and reports the balances after reallocation. Dividends of $17.6m from the reserve and preferred stock repurchases of $64.8m from USD Cash total $82.4m. The $1.2m difference from the displayed combined decline fits the rounding of balances reported to $0.01bn. For example, assume only these uses and take the printed starting balances literally. Transfers of $999m and $1,000m both reproduce the published ending balances after rounding. That leaves the exact transfer unresolved.
* **December 13 to 20.** The reserve fell while the combined amount rose about **$213m**. The December 21 filing allocates $629.5m of net common stock proceeds to preferred repurchases ($328.3m), bitcoin purchases ($68.3m) and USD Cash ($232.9m). Across both pools, the addition less $14.3m of dividends and $9m of interest from the reserve gives an implied increase of $209.6m, within rounding of the snapshots. Some share sales were unsettled on December 18. Do not count all proceeds as usable cash that day. The company reported holding 855,000 BTC on December 20.

**A date worth checking.** The September filing showed $1.01bn principal of the 2028 convertible notes. Holders could require cash repurchase on September 15, 2027 at principal plus unpaid accrued interest, a year before maturity. Verify outstanding principal, actual elections, other payments due, policy changes and settled financing before inferring any gap. Comparing that principal directly to either December balance would mix dates and ignore restrictions.

**What would change the decision?** If a firm has a shortfall but cannot access the asset, a funding problem can worsen while observed sales stay at zero. If a discretionary sale funds a buyback while obligations are covered, the sale alone is weak evidence of distress. To claim wider pressure, verify executed sales, counterparties and market capacity. This example does not establish present distress or predict a sale.

### When the bitcoin is pledged

**What would a lender actually ask for?** The [Hut 8 loan agreement, §IV(d)–(g) and term sheet](https://www.sec.gov/Archives/edgar/data/1964789/000110465926055891/hut-20260331xex10d2.htm) specifies $200m lent in dollars with bitcoin as collateral. Suppose that loan is outstanding in full and the applicable collateral value is $250m. This is an invented observation using published terms.

| Question | Calculation | Consequence in the example |
|---|---|---|
| Can the lender call for more collateral? | $250m divided by $200m is 125%, below 130%. | The lender may demand more. Verify the notice and the value at the contractual reference source. |
| How much would restore the initial ratio? | 143% of $200m is $286m. | With unchanged principal and valuation, another **$36m** of eligible collateral would restore the ratio. Bringing it back to the $260m trigger alone would leave $26m missing from the target. |
| Has the separate 105% threshold been crossed? | 105% of $200m is $210m. | No. Other defaults remain possible. A missed response and a deeper decline can each change the analysis. |

The agreement provides a 24-hour response period from an emailed margin notice, with conditions for disputing the need, returning borrowed assets or supplying collateral. Below the separate default limit, the contract provides for possible earlier liquidation subject to notice and a conditional waiting provision. Verify what happened. The 24 hours do not guarantee a full day to act in every case.

**How much was available?** [Hut 8’s September filing, p. 27](https://www.sec.gov/Archives/edgar/data/1964789/000119312526446146/hut-20260930.htm) reported 4,850 BTC pledged, valued at $404.6m, against $200m principal. Some of those same coins also backed call options. A simple ratio of 202.3% at one instant cannot establish an amount free for another purpose. The agreement requires a continuous 30-day period above the 163% refund threshold for its ordinary release provision. Verify any other restrictions, actual release and receipt. The figures do not document a call.

**An actual sale with another possible explanation.** [MARA’s September filing, bitcoin-collateralized loans and Note 18](https://www.sec.gov/Archives/edgar/data/1507605/000150760526000028/mara-20260930.htm) reported an initial 18,750 BTC pledged, including 4,253 already held under prior financing. After adjustments, 17,477 were pledged at quarter-end. The company later sold 13,597 BTC for roughly $1.1bn, paid off both loans totaling $750m and reported the collateral returned. Adding pledged units to sold units would confuse a restriction with a disposal. Continuing to count the $750m as outstanding after the reported repayment would overstate exposure. The filing establishes the use of proceeds. It does not establish a forced liquidation.

## Could it reach government securities?

**What the historical data suggest.** [BIS Working Paper 1270, revised June 2026, §§3.2–3.4](https://www.bis.org/publications/working-paper-1270-stablecoins-and-safe-asset-prices.pdf) studies January 2021 through March 2026. Its preferred estimate is that a $3.5 billion stablecoin inflow reduced three-month Treasury bill yields by about 0.71 basis points initially and about 4 basis points within ten days. One basis point is 0.01 percentage point.

**How sensitive is the result?** Figure 7 compares two approaches. With controls alone the estimated decline within ten days was less than one basis point and statistically indistinguishable from zero over that interval. The larger estimate uses an additional statistical method to isolate changes in flows. The paper also compares four events, two with outflows. For that comparison it reverses the direction of the outflow observations to put them on an inflow basis. The comparison cannot establish that a run reverses an ordinary inflow’s effect exactly.

**What a stress model adds.** [IMF Working Paper 26/5, pp. 19–22](https://www.imf.org/-/media/files/publications/wp/2026/english/wpiea2026005-source-pdf.pdf#page=22) illustrates how a cash reserve can absorb withdrawals before the issuer sells bonds. Its authors chose assumptions for comparison. In one scenario they adjusted the cash reserve so the simulated chance of forced sales over 30 days would be 5%. That percentage was a design target. It supplies no observed odds of forced sales by Circle, Tether or any other named issuer. The model also illustrates how redemptions can remain likely while forced sales become less frequent.

**What to check in an incident.** A stressed redemption could use existing cash, maturing assets, new financing or outright sales. The mix, market depth and timing would determine what passes through to prices. Simply reversing the sign or multiplying the estimate for a very large run would imply an unsupported forecast. A [Federal Reserve staff review](https://www.federalreserve.gov/econres/notes/feds-notes/stablecoins-in-2025-developments-and-financial-stability-implications-20260408.html) also highlights the difficulty of seeing through layers of providers. Trace the same dollar once, even when several intermediaries report it.

[The USDC reserve comparison](reserves.md) shows why the amount of any sale is an open question. Three reporting dates distinguish bank balances, net settlement adjustments, direct securities and shares in a separate fund. Counting both the shares and their underlying assets would overstate resources.

## Could the response cause the outage?

In July 2024 a faulty software update affected an estimated 8.5 million Windows devices, less than 1% of the installed population according to [Microsoft](https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/). The disruption was visible across essential services because the affected machines were concentrated in organizations that provided them. The [UK Financial Conduct Authority’s review](https://www.fca.org.uk/firms/operational-resilience/crowdstrike-outage-lessons-operational-resilience) emphasizes understanding downstream providers, testing changes, phasing releases and preparing customer communications.

In a separate [Bank of England exercise, pp. 2–3](https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/letter/2024/thematic-findings-cyber.pdf), some participants chose to stop processing transactions in the scenario because continuing could make later reconciliation harder. This was a simulated response. Pausing can be a protective decision. It may still shift funding pressure to another party.

### Can two operators report the same outage in different ways?

Consider two airlines affected by the July 2024 CrowdStrike outage. The same distinction matters when custodians or banks rely on a common supplier.

* [Delta’s third-quarter filing](https://www.sec.gov/Archives/edgar/data/27904/000002790424000012/dal-20240930.htm) attributed about 7,000 cancellations over five days to the disruption. The company estimated a $380 million hit to revenue and $170 million in additional expenses, partly offset by $50 million in lower fuel costs. Together these imply about **$500 million of adverse operating impact** before any later recoveries.
* [Spirit’s August 1 update](https://www.sec.gov/Archives/edgar/data/1498710/000149871024000195/investorupdate080124.htm) attributed 470 cancellations **on July 19** to the outage and estimated a $7.2 million third-quarter operating income impact. The one-day count cannot tell us when Spirit finished clearing affected customers.

**Put the counts on a common basis.** The [US Department of Transportation’s revised report, pp. 4 and 26–27](https://www.transportation.gov/sites/dot.gov/files/2025-02/September%202024%20ATCR%20revised%202-4-2025.pdf#page=26), covers scheduled domestic flights for **all of July**, across **all causes**. Even with the month fixed, the answer depends on whether a brand includes flights operated by its partners.

| July 2024 scope | Scheduled flights | Cancellations | Share |
|---|---:|---:|---:|
| Delta operating its own flights | 92,296 | 6,053 | 6.6% |
| Delta’s branded partners | 46,130 | 1,682 | 3.6% |
| Delta network, combining those two rows | 138,426 | 7,735 | 5.6% |
| Spirit | 24,769 | 1,278 | 5.2% |

Do not add the Delta network to its components or subtract the company’s outage estimate from a domestic monthly total. The figures leave unresolved which operator recovered faster and how many travelers ultimately got home or received money. [The transportation secretary’s July 30 letter](https://www.transportation.gov/sites/dot.gov/files/2025-08/07.30.2024%20-%20Letter%20to%20Airline%20CEOs.pdf) addressed passenger refunds. It cannot confirm payment to a particular traveler.

**For a shared custody interruption**, request one reporting period, consistent legal entities, the number of instructions due, and results for the same original customers over time. Provider costs, interrupted transactions and customers made whole each need a separate count.

### Does an eight-hour wait remove the first eight hours of loss?

**It depends on the policy.** [Aon’s 2025 report](https://www.aon.com/cyber-risk-report/a-highlight-year-for-systemic-risk-and-single-point-of-failure-events) describes 70 claims from its clients following the CrowdStrike incident. Through January 2025, 90% had closed without payment and 10% remained open. That implies 63 and seven claims respectively. The report does not attribute all closures to a waiting period. The figures cannot tell us how many affected businesses never filed, what those businesses lost or how the open claims ended.

**Fictional interruption.** A supplier suspends a service during an urgent certificate change. Assume a customer has applicable business interruption coverage, $10,000 in otherwise eligible loss each hour and no other limits or deductions. Aon distinguishes two possible treatments of an eight-hour wait.

| Continuous interruption | Eligible loss before the time condition | First eight hours deducted | Whole period counts once the wait is exceeded |
|---|---:|---:|---:|
| 7 hours | $70,000 | $0 | $0 |
| 9 hours | $90,000 | $10,000 | $90,000 |
| 12 hours | $120,000 | $40,000 | $120,000 |

At nine hours, the wording changes the potential recovery by $80,000. Neither figure provides cash for a bill due at hour nine. Check when the interruption began under the policy and when affected operations actually resumed.

**A separate coverage question comes first.** Did the insured’s own systems stop or did a dependent business fail to provide a service? [Coalition’s account](https://www.coalitioninc.com/en-ca/blog/cyber-insurance/crowdstrike-outage) describes separate coverage for some third-party disruptions and possible limitations on widespread events. Check the specific supplier, the reason for suspension and the notice requirements promptly. The waiting period in the example governs loss measurement. It is no reason to delay notifying the insurer.

**What if notifications fall next year?** [Marsh’s US and Canadian client data](https://www.marsh.com/en/services/cyber-risk/insights/cyber-claims-2025-report.html) show 29% fewer notifications in 2025 than in 2024. Even after removing correlated claims from 2024, Marsh reports about 20% fewer events. The comparison depends on which events it grouped, and on its client population. It cannot turn Aon’s closure figure into a market payment rate.

## Would public insurance absorb a common loss?

Suppose a report claims a $300 million decline in the market value of several funds would trigger US government reimbursement. That figure cannot answer the question.

* **What was insured?** Check the event, policyholder, period, covered loss and remaining limit. Even within one policy, different kinds of loss can have different limits. [Treasury’s June 2026 report, Figure 46](https://home.treasury.gov/system/files/311/2026ProgramEffectivenessReportFINAL.pdf), illustrates this for specific types of cyber loss. It gives no limit for a hypothetical breakthrough.
* **Who can receive federal funds?** [Treasury’s description of the Terrorism Risk Insurance Program, under “Insurer Deductible” and “Program Trigger”](https://home.treasury.gov/system/files/311/2026ProgramEffectivenessReportFINAL.pdf), requires certification of terrorism, a qualifying industry loss threshold of $200 million and a separate deductible for each insurer. The threshold concerns aggregate covered losses in a calendar year. A fall in market value establishes none of these conditions. Federal payments under this program would go to eligible insurers.
* **What can the customer spend?** Even confirmed insurer eligibility leaves the underlying policy decision, any customer entitlement and the payment date to be established. [One company’s receipts](reporting.md) illustrate the timing problem.

[GAO’s recommendation tracker, April 2026 updates](https://www.gao.gov/products/gao-22-104256), described an open assessment of whether a separate federal insurance response to catastrophic cyber risk was warranted. A study of possible support provides no commitment of funds. Leave prospective assistance out of the cash available for today’s deadline unless a specific usable source is confirmed.

## Decision table for a future claim

| Proposed conclusion | Seek this evidence | What could weaken it? |
|---|---|---|
| Fear is changing behavior | Independent records of requests, cancellations and completed outflows by time, with normal daily activity for comparison. | Reposts or a few large customers account for the apparent breadth. A rumor can affect prices even if no money leaves. |
| Disruption is spreading | Multiple affected operators, their common dependencies and the actual services interrupted. | One supplier, precautionary stop or change window explains simultaneous symptoms. This narrows attribution while leaving the common dependency important. |
| A liquidity shortage has emerged | Obligations due by time and legal entity, eligible independent funding, binding restrictions and usable receipts. | Alternate cash reaches the recipient before the deadline. A high balance without timely access is weaker evidence. |
| Losses exceed assets | Reconciled claims and available assets at the same time, with disputed items, liens and contractual priorities separated. | A temporary queue clears and the independent reconciliation balances. A missed cutoff alone does not determine insolvency. |
| Forced selling threatens another market | Verified asset sales, their size relative to actual trading capacity, funding terms and price changes across relevant maturities. | Cash buffers, maturities, committed funding or offsetting buyers absorb the pressure. A quoted token discount alone cannot identify sellers of bills. |

**Stopping rule for interpretation.** Report the last link supported by evidence and label the rest as conditional. Confidence effects can skip steps. The board should ask separately whether exposure is concentrated, whether the loss is reversible and whether anyone can still make the next payment.

[Customer claims](claims.md) · [Historical recovery evidence](incidents.md) · [Return to briefing](../Briefing.md)
