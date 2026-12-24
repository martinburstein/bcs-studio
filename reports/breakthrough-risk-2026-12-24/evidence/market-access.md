# “Trading is back” leaves several questions open

A person may see a price, complete a trade and still have no way to pay a bill with the proceeds by its due date. To judge a disruption, separate the service, legal entity, location, transaction status and deadline.

## Two examples from exchanges

**A plan to keep trading open during a transfer pause.** [Kraken’s notice ahead of the 2022 Ethereum transition](https://blog.kraken.com/news/what-you-should-know-about-the-ethereum-merge-on-kraken) said its ETH trading markets would stay open while the exchange temporarily suspended certain deposits and withdrawals. This was an announced policy for a planned change. It does not establish the actual pause duration, what a customer could complete or how the exchange would respond to an emergency.

**A restoration that depended on location.** On [19 February 2025, Binance.US announced a phased return of dollar services](https://blog.binance.us/usd-services-return/) for eligible customers. On [9 November 2026, the company separately announced dollar services for Kansas](https://blog.binance.us/kansas-usd-services/). It said residents had access to selected crypto services, including trading, since 2023. The two notices show why eligibility matters. The interval between the announcements cannot be interpreted as a single user’s waiting time, or as evidence that any assets went missing.

| Question | What to verify | What it would not settle |
|---|---|---|
| Can the customer trade? | Order status and executed quantity on the specified venue. | Whether proceeds can leave the platform. |
| Can they transfer an asset? | Confirmed debit, receipt at the intended destination and ability to use the asset there. | Whether a financial institution will convert it into bank money. |
| Can they redeem directly? | The correct issuer, accepted request and eligible holder under the applicable terms. | Whether the bank has credited usable funds. |
| Was the obligation met? | Full amount available to the intended recipient by the agreed time. | Whether other transactions succeeded or every instruction was authorized. |

These are distinct questions. A direct redemption and an exchange sale are alternatives, and a particular transaction may involve only some of the steps.

## Which orders survived a reopening?

Suppose an account shows a sale of six units against an order for ten. The venue later cancels open orders. It matters whether four units were still waiting, six completed units were reversed, or a payment for the six is due later. Ask for a dated match report, any corrections, the remaining order and the actual settlement entry.

**Crypto venue rules.** For the central order books available through Coinbase Advanced Trade and Coinbase Exchange, [sections 2.1, 2.12 and 2.3](https://www.coinbase.com/legal/trading_rules) allow broad cancellation of open orders. The rules treat a fill, the executed part, as final subject to legal compulsion or a serious technical error that makes orders or fills depart from the rules. Section 4 describes a possible sequence after scheduled downtime, including a period for cancellations and an auction. It also allows the venue to skip that sequence. These rules alone cannot establish what happened to the six units. They do not describe a transfer on a public network.

### An open market with a missing auction

On January 24, 2023, NYSE missed the opening auctions for 2,824 securities. Continuous trading began anyway. Auction-only orders were automatically cancelled. Other orders could execute. The [SEC’s March 2026 order, paragraphs 27–37](https://www.sec.gov/files/litigation/admin/2026/34-104934.pdf#page=1), reconstructs the discrepancy.

| Time in the SEC account | What investigators established |
|---|---|
| 9:30 a.m. | The opening process failed. Price movements triggered market-wide pauses in 84 securities. Reopening auctions for the paused securities subsequently succeeded. |
| 9:48 a.m. | The exchange reported normal operations. It monitored whether trading was open without verifying that each auction had run. |
| About 10:09 a.m. | Staff recognized that some auctions had been missed. The exchange warned members at 10:21. |
| 10:53 a.m. | Staff knew the problem extended beyond the 84 securities. They were still determining its reach. |

More than 4,000 trades were ultimately undone. The SEC separately reported more than $5.77 million paid to member organizations that filed claims. Trades, securities and claimants have different denominators. The order settled the matter without a general admission of the findings. This operational incident shows why a normal status report deserves less weight than evidence of the particular step in question.

### A cancelled trade and a deferred delivery

During the March 2022 nickel disruption, the London Metal Exchange made three distinct announcements.

* [March 8, notice 22/053](https://www.lme.com/-/media/Files/News/Notices/2022/03/22-053-Nickel-Suspension---Further-Information---Delivery-Deferral-and-Trade-Cancellation.pdf#page=1). The exchange cancelled specified physically settled trades on two markets from midnight UK time. It described how the corresponding clearing cancellations would follow member action.
* [March 15, notice 22/068](https://www.lme.com/-/media/Files/News/Notices/2022/03/TRADING-22-068-NICKEL-MARKET-UPDATE-FURTHER-DEFERRAL-ARRANGEMENTS-REVISION-TO-MARKET-OPENING-HOURS-C.pdf#page=1). The exchange moved deliveries due March 16–22 to March 23, including contracts newly entered. The obligation could survive with a different due date.
* [March 16, notice 22/071](https://www.lme.com/-/media/Files/News/Notices/2022/03/TRADING-22-071-Nickel-Trading-Update---Resumption-of-Trading.pdf#page=1). After a further interruption on LMEselect, the exchange announced a 2 p.m. restart there. Other trading channels continued. The notice cannot confirm a particular delivery on March 23.

**What would change the call?** A reconciled fill and clearing record can resolve a dispute over the executed quantity. An amended due date changes the test for late delivery under that contract. A separate obligation to pay a supplier may still fall due earlier. Neither securities nor metals rules establish a crypto customer’s rights. Use the agreement for the actual venue, product and date.

### Did the cancellation come first?

Suppose a customer disputes a sale after a warning about the service that approved instructions. Even if two records prove genuine, their order can remain open. Separate the customer’s request, its arrival at the venue, the venue’s decision and any execution. [Coinbase rule 1.24](https://www.coinbase.com/legal/trading_rules) discusses cancellation of certain open orders before a fill. A customer’s screen showing a request cannot establish that the venue acted in time.

**A US securities example.** [FINRA Rule 6860](https://www.finra.org/rules-guidance/rulebooks/finra-rules/6860) calls for timestamps in milliseconds or finer for many electronic events. [Rule 6820](https://www.finra.org/rules-guidance/rulebooks/finra-rules/6820) separately gives most covered industry member clocks a 50-millisecond tolerance relative to NIST time. Some dedicated clocks have a one-second tolerance. A record can show more decimal places than the clock can reliably distinguish across systems. [SEC Commissioner Kara Stein](https://www.sec.gov/newsroom/speeches-statements/stein-statement-open-meeting-cat-042716) raised this concern in 2016 about the proposed audit trail. Her remarks do not measure today’s errors.

First suppose the broker and the operator of an alternative trading system both use electronic clocks subject to the Industry Member standard. Assume each clock actually stayed within 50 milliseconds of the same reference. Assume no other timing errors. Times below are milliseconds into the same second. The numbers illustrate the limits of the evidence, without assuming that firms routinely use the full tolerance.

| Event | Recorded time | Possible reference time |
|---|---:|---:|
| Broker receives the request | 400 | 350–450 |
| Venue records the execution time | 470 | 420–520 |
| Alternative case for the same match | 530 | 480–580 |

A recorded gap of 70 milliseconds allows the match to occur **30 milliseconds before** receipt or **170 after**. At 130 milliseconds the match must follow the broker’s receipt by at least 30 milliseconds under the assumptions. Even that leaves open whether the venue received and accepted the cancellation in time.

**Now change just the second clock.** [FINRA Rule 6810(u) and (hh)](https://www.finra.org/rules-guidance/rulebooks/finra-rules/6810) distinguishes an Industry Member from a Participant in the US Consolidated Audit Trail plan. Suppose the match instead occurs at an exchange acting as a Participant. Under the [February 2026 alert, sections 2–3](https://www.catnmsplan.com/sites/default/files/2026-02/02.13.26-CAT-Alert-2020-02-v1.4.pdf#page=3), the standard for that electronic clock is 100 microseconds, or 0.1 millisecond. If it met the standard, a reading of 470 places the execution between 469.9 and 470.1. Even the latest possible broker receipt is 450. The same 70-millisecond gap now puts the execution **19.9 to 120.1 milliseconds after** receipt. This resolves the order of these two observations. It still leaves a missing step between them, the venue’s receipt of the cancellation.

**Why ask for the logs?** The alert separately defines when deviations must be reported. For example, a single 70-millisecond error on a covered Industry Member clock exceeds the 50-millisecond tolerance but falls below the 100-millisecond large-deviation threshold. Assume no other errors in the relevant period. Absence of a required report cannot prove the 50-millisecond assumption. [The plan’s guidance on records](https://www.catnmsplan.com/faq/r5) describes what firms should log.

**Evidence that would help.** Check contemporaneous clock logs for tighter error bounds and any drift outside tolerance. A documented limit alone cannot establish actual accuracy that day. Match the same order and quantity to acknowledgments and corrections. [Rule 6830](https://www.finra.org/rules-guidance/rulebooks/finra-rules/6830) distinguishes modification or cancellation from execution. The [March 2026 technical specification, §3.1.3](https://www.catnmsplan.com/sites/default/files/2026-03/03.06.26_CAT_Reporting_Technical_Specifications_for_Industry_Members_v4.1.0r15_CLEAN.pdf) describes sequence numbers from a US alternative trading system’s matching engine. Where available, a common sequence can settle order inside that engine. It cannot by itself date a message at a different firm or establish who authorized it. These US securities examples impose no assumed clock standard on the crypto venue.

**Where was the time checked?** The UK National Physical Laboratory’s [service comparison, page 1](https://www.npl.co.uk/getattachment/6e8fc4c0-98a5-4fef-ad26-c5732e174b48/NPLTime-Data-sheet.pdf?lang=en-US#page=1) quotes one microsecond in each direction for two services. For Access the figure applies at the laboratory’s service node. For Certified it applies at the point of presence, farther along the delivery route. In the [UBS case study](https://www.npl.co.uk/case-studies/delivering-trusted-time-for-ubs-infrastructure), the laboratory describes a GPS-independent service certified at the customer’s premises. This shows an alternative source of time is possible. Even a precise reading there leaves the link to the application open. Check how the firm mapped that reference to the records of the two events in dispute.

## When could the public see the missing reports?

**A market can keep trading while the public loses a view of who holds positions.** The 2023 disruption at ION affected firms processing exchange-traded derivatives. [The Futures Industry Association, p. 6](https://www.fia.org/sites/default/files/2023-09/FIA_Taskforce%20on%20Cyber%20Risk_Recommendations_SEPT2023_Final2.pdf#page=6) dates the start of reconnection to February 6. Firms still had to recover trade records and satisfy different requirements for assurances before reconnecting. A single statement of recovery could not satisfy every party.

On February 2, the [US Commodity Futures Trading Commission](https://www.cftc.gov/PressRoom/SpeechesTestimony/cftcstatement020223) asked affected daily large-trader reporters without complete data to use their best estimates in coordination with staff, then revise them. The public weekly Commitments of Traders series had to wait for data and validation. A regulator could therefore have preliminary information that a member of the public could not see.

**Seven delayed editions.** The [CFTC’s historical announcements for 2023](https://www.cftc.gov/MarketReports/CommitmentsofTraders/HistoricalSpecialAnnouncements/index.htm) give both the intended publication date and the eventual release. The delay is in calendar days from scheduled publication. Positions can refer to an earlier date still. The report issued on February 24 had been due on February 3 and covered January 31, making its positions 24 days old at release.

| Scheduled publication | Actual release | Days late |
|---|---|---:|
| 3 Feb | 24 Feb | 21 |
| 10 Feb | 3 Mar | 21 |
| 17 Feb | 8 Mar | 19 |
| 24 Feb | 10 Mar | 14 |
| 3 Mar | 14 Mar | 11 |
| 10 Mar | 16 Mar | 6 |
| 17 Mar | 21 Mar | 4 |

**An empty queue lasted one day.** By the end of March 16, all six reports due by then had appeared. On March 17 staff delayed the new report for further review. It appeared March 21. The notices also identified estimates in certain markets, including one-month SOFR futures in the March 8 release. They do not establish an error in bitcoin positions or a failure of cryptography. The six previous reports arriving late did not prove the next one would be late either.

**For a future custody dispute.** Keep the date a position describes, the date someone expected to see it, the publication time and any later correction. A report issued today about holdings from last week cannot resolve a claim about this morning. If an announcement reopens transfers, ask each provider which counterparties have accepted the evidence to reconnect and what remains to reconcile. [UK financial firms’ observations on reconnection, topic 1](https://www.fca.org.uk/publications/good-and-poor-practice/fca-cyber-coordination-group-insights-2024) highlight differences across jurisdictions. Seek an on-time new cycle as well as [clearance of older work](recovery.md).

## Three ways that a dollar quote can mislead

**1. Prices can move in opposite directions.** During the March 2023 Silicon Valley Bank episode, USDC fell below a dollar while USDT traded slightly above it for much of the episode. [Federal Reserve staff’s description of Figure 6](https://www.federalreserve.gov/econres/notes/feds-notes/in-the-shadow-of-bank-run-lessons-from-the-silicon-valley-bank-failure-and-its-impact-on-stablecoins-accessible-20251217.htm) reports a USDT high just over $1.01 on March 12. A premium in a particular market can accompany concern elsewhere. It cannot establish that an issuer can pay every holder. Do not subtract separate highs and lows to claim a simultaneous price difference.

**2. Different holders face different terms.** Under [Tether’s February 26, 2026 terms](https://tether.to/en/legal/?tab=terms), direct redemption is personal to a verified customer. The terms generally exclude US persons, with a narrow exception for eligible contract participants accepted by Tether. The [redemption guide](https://tether.to/en/redeem-tethers-to-fiat-currency/) and [fee schedule](https://tether.to/en/fees/) list a $100,000 equivalent minimum and a fee equal to the greater of $1,000 or 0.1% per redemption.

| Hypothetical face amount | Scheduled fee if eligible | Dollars after that fee alone |
|---|---:|---:|
| $90,000 | Below the minimum | Direct redemption unavailable for this amount |
| $100,000 | $1,000 | $99,000 |
| $1,000,000 | $1,000 | $999,000 |
| $2,000,000 | $2,000 | $1,998,000 |

The illustration assumes an already verified and eligible customer, supported tokens, acceptance and dollar redemption at face value before fees. It excludes bank costs and timing. The 1% difference at the minimum is fully explained by the stated fee. It is no evidence of a reserve loss. [USDC has separate arrangements](claims.md), including different rules by jurisdiction. Never assume a particular holder has either route.

**3. Transfer can survive the end of redemption.** In a [July 11, 2025 announcement](https://tether.io/news/tether-to-wind-down-usdt-support-for-five-legacy-blockchains-as-part-of-strategic-infrastructure-review/) Tether proposed both a freeze and an end to redemption on five named networks. An [August 29 revision](https://tether.io/news/tether-provides-update-on-transition-plan-for-legacy-blockchains/) removed the freeze plan and said transfers between wallets would remain possible. The terms record the end of direct redemption there on September 1. A reader relying on July’s notice would have predicted a wider restriction than the final policy. No observation here verifies a particular transfer or a buyer’s willingness to accept the tokens.

For a future transition, preserve each dated notice and identify which one controls. Track transfer, trading, eligibility for redemption, cost, settlement and final bank credit separately. These precedents concern banking stress and changes to product support. Neither establishes a cryptographic event.

## If two records of the same balance survive

Imagine a dispute after which two versions of a ledger continue separately, often called a fork. Each shows 100 units under a familiar label. The issuer has made one promise. A second display provides no evidence that someone has promised to pay twice.

| Decision maker | What published terms say | What would resolve the uncertainty? |
|---|---|---|
| Token issuer | [Circle, non-EEA USDC terms, §8](https://www.circle.com/legal/usdc-terms), allows a pause and reserves discretion over which version, if any, it supports. | A dated issuer statement identifying the recognized asset, followed by actual settlement under the applicable terms. |
| Custodial platform | [Coinbase US individual agreement, §2.6](https://www.coinbase.com/legal/user_agreement/united_states), leaves support for operating changes and newly created assets to Coinbase’s discretion. | An account-specific reconciliation and confirmation of what the customer can actually withdraw. |
| Fund sponsor | [IBIT’s 2025 annual report](https://www.sec.gov/Archives/edgar/data/1980994/000143774926006058/bit20251231_10k.htm) describes the sponsor determining which asset the trust treats as bitcoin and committing to abandon associated additional rights and assets classified as incidental. | The governing documents and sponsor decision for that event. Holding shares is different from holding the underlying coins directly. |

**Which asset was borrowed?** In the [Hut 8 loan agreement, §§IV–V and term sheet](https://www.sec.gov/Archives/edgar/data/1964789/000110465926055891/hut-20260331xex10d2.htm), the borrower received dollars and pledged bitcoin. Section V has provisions for new tokens when the borrowed asset itself is digital currency. Applying them to the pledged coins would reverse their role. Section IV separately provides for delivery of new tokens to the borrower at termination in the stated case of a fork while the lender holds the digital collateral. The [quarterly report](https://www.sec.gov/Archives/edgar/data/1964789/000119312526446146/hut-20260930.htm) describes third-party custody. Check the custody terms, actual support and which party held what at the time. The clause alone cannot establish immediate access or value. See [the collateral example](contagion.md#when-the-bitcoin-is-pledged).

### When the customer may have a right despite the platform’s announcement

For a custody relationship covered by [EU MiCA Article 75(2), (4) and (5)](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-75-providing-custody-and), start with the client’s position when the event occurred. The custodian must immediately record events likely to create or change rights. The client generally has a claim to new assets or rights arising from that position, to the extent of the holding, unless a valid prior signed agreement explicitly changes the result. A general support announcement alone cannot answer that question.

In [Q&A 2290, answered June 17, 2025](https://www.esma.europa.eu/publications-data/questions-answers/2290), ESMA explains that standard terms alone do not demonstrate the necessary consent. The custodian needs evidence of the client’s specific affirmative agreement to the exception in advance. That creates a second question if signatures are disputed. Can the parties independently establish the wording, time and scope of that earlier consent?

**Worked example.** A client has a statement from March 31, a disputed transfer in April and a rights-changing event in May. The March statement is a starting point. Article 75(5) also provides for a statement on request. Reconcile movements up to the May event and preserve the earlier consent record separately. If the disputed transfer changes the balance, leave the disputed portion open. A later service notice cannot by itself resolve either the earlier transfer or the exception.

This analysis concerns the custodian’s obligations. It cannot make a second token redeemable by an issuer, give it a market price or apply the EU custody rule to a US fund. [Liability for a loss](claims.md) is a further question under Article 75(8).

### Two precedents with different results

**Cash distributed.** According to the [Grayscale Bitcoin Trust 2019 Form 10-K, p. F-11](https://www.sec.gov/Archives/edgar/data/1588489/000119312520080084/d840811d10k.htm), the agent for holders of record on November 6, 2017 reported selling Bitcoin Cash over 32 days and remitting proceeds after expenses on December 12. The trust was reporting what its agent told it. That evidence does not verify each investor’s receipt.

**Rights abandoned.** The [Grayscale Ethereum Trust 2023 Form 10-K](https://www.sec.gov/Archives/edgar/data/1725210/000095017024019125/ethe-20231231.htm) records a distribution of rights relating to approximately 3,059,976 ETHPoW tokens on September 26, 2022. It assigned the rights zero fair value at that date, citing practical limits on trading and custody. The [agent’s September 18, 2023 announcement](https://www.sec.gov/Archives/edgar/data/1725210/000095017023048481/ethe-ex99_1.htm) reported that it abandoned the rights because custodial support and meaningful trading liquidity were lacking. The announcement and filing cover the same outcome. A zero carrying value for the rights does not price every token everywhere.

These products, dates and decisions differ. Neither event arose from a confirmed cryptographic breakthrough. They show why a governing agreement, a record date, a recognized claim, a valuation and a cash distribution each need separate proof. Preserve unresolved claims separately from funds available for a deadline. Do not assume either a second payment or a total loss.

### Which record controls a tokenized fund share?

Suppose a fund’s transfer agent shows 100 shares in an account. A second record attributed to the holder shows 80. A notice has called the approval process into question. **The difference is 20 disputed shares.** Neither the arithmetic nor a signature by itself can establish a loss, a right to reimbursement or even which balance should change.

[SEC staff’s January 2026 statement](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities) describes several arrangements. A digital record may form part of the issuer’s official register, notify the agent of a transfer, represent an indirect entitlement through a third party, or track the value of a different security. The statement is staff guidance. Identify the issuer, share class and effective terms before interpreting a balance.

| Dated example | Role of the records | What to establish about the 20 shares |
|---|---|---|
| Fidelity Treasury Digital Fund, OnChain class FYOXX. [July 2025 prospectus](https://www.sec.gov/Archives/edgar/data/917286/000113322825007435/ftdf-efp16749_485bpos.htm) and [June 29, 2026 summary, Use of Blockchain](https://www.sec.gov/Archives/edgar/data/917286/000091728626000093/filing12075.htm) | Both describe the transfer agent’s book entries as official. The blockchain record is secondary. Normal reconciliation occurs at least daily on business days. | Obtain the official account history and next reconciliation. Check for a pending entry and evidence of the instruction. A daily review schedule gives no guaranteed resolution time. |
| Franklin OnChain U.S. Government Money Fund, FOBXX. [August 1, 2026 summary](https://www.sec.gov/Archives/edgar/data/1786958/000165558926001138/c497k.htm) | Its official system combines conventional book entries and public network records. The agent can correct mistakes and unauthorized transactions and restrict transfers. | Ask the agent whether it recognizes the entry, what evidence it needs and whether it has posted a correction. Authority to act does not prove that a correction occurred. |
| Federated Hermes Money Market Management Digital Treasury Fund, OnChain shares. [December 7, 2026 preliminary filing](https://www.sec.gov/Archives/edgar/data/856517/000162363226001807/mmot2827-form.htm) | **Proposal only.** The proposed register combines both sources. If investigation cannot reconcile a difference that is more than a timing issue, the blockchain record would control ownership. The agent could still make corrections through later entries. | Establish whether final terms took effect and retained this rule. The filing proposed February 19, 2027. It cannot establish a launch, an entitlement today or the validity of a disputed instruction. |

**How large is the class?** Fidelity’s [October 31 unaudited statement of assets and liabilities](https://www.sec.gov/Archives/edgar/data/917286/000091728626000110/filing13666.htm) lists $25,790,161 for OnChain and $38,288,958 for Liquidity. Together they match the fund’s $64,079,119. The OnChain class represents **40.25%** of net assets, even though the entire fund has “Digital” in its name. That share measures class size. It gives no amount lost, no share of holdings in crypto assets and no estimate of the number of investors affected.

**Decision.** Reconcile the same holder, share class, time and pending transfers. Preserve any dispute over consent even after two records agree. Check [authority to transact](approval.md#did-the-person-who-signed-have-permission-to-sell) separately from ownership and receipt of cash.

### Can a bond outlast its payment pilot?

**Yes.** Take World Bank bond CH1353258168. The [May 15, 2024 pricing announcement](https://www.worldbank.org/en/news/press-release/2024/05/15/world-bank-partners-with-swiss-national-bank-and-six-digital-exchange-to-advance-digitalization-in-capital-markets) described how it would settle. The [issuer’s subsequent case study, pp. 1–2](https://thedocs.worldbank.org/en/doc/61850daab4ddc23cbbcd7653c32e842f-0340022024/original/World-Bank-Swiss-Digital-Bond-wCBDC-Case-Study-June-2024-final.pdf#page=2), confirms that real central bank digital money for financial institutions changed hands. The CHF 200 million bond settled on June 11, 2024. The buyer and seller exchanged the bond and money together. This was a live pilot. [Other payment experiments](timing-and-coverage.md#did-the-test-payment-settle) stopped at message validation.

| Question | What the evidence supports | What to request during a trust dispute |
|---|---|---|
| Did the bond settle? | The issuer confirmed the original exchange. | The investor’s subsequent transactions and dated holding records. |
| How does income reach the investor? | The case study describes tokenized Swiss francs converted for interest and repayment. At 1.1575% a year, the original principal implies CHF 2,315,000 for a full year. | Confirm the outstanding amount, who qualified for that payment and the cash actually credited. The calculation cannot prove receipt. |
| Does the pilot cover the full term? | The [Swiss National Bank](https://www.snb.ch/en/the-snb/mandates-goals/payment-transactions/projekt_helvetia) committed to the pilot through at least June 2028. The bond matures June 11, 2031. | Check arrangements for servicing and repayment through maturity. The pilot could continue. Even if it ends, interest and principal already have a distinct payment process. |

**Who has the records now?** [SIX announced merger approval on May 5, 2026](https://www.six-group.com/en/newsroom/media-releases/2026/20260505-custody-consolidation.html). [Its legal adviser reported on May 8](https://www.baerkarrer.ch/en/news/baer-und-karrer-advises-six-in-three-consecutive-mergers-involving-sdx-web3-ag%2C-sdx-group-ag%2C-six-digital-exchange-ag-and-six-sis-ag) that the digital and conventional depositories had combined on April 30. Two descriptions in older documents can now refer to one legal entity. Neither announcement establishes whether record systems or recovery processes are independent. Check which custodian can reconcile the investor’s claim across the change.

The [November 24 Swiss Financial Ledger announcement](https://www.snb.ch/en/publications/communication/press-releases/2026/pre_20261124_2) concerns feasibility work within the same broader program. The 2024 bond establishes neither the readiness of that new platform nor protection against a future cryptographic event.

### Who could correct a tokenized securities transfer?

**Start with the operator.** On [October 28, 2026, DTCC announced](https://www.dtcc.com/press-releases/2026/dtcc-tokenization-service-goes-live) that the Depository Trust Company (DTC) had launched a service for converting certain securities entitlements between conventional and tokenized form. Twenty participants had signed access agreements. The release also put DTC’s overall custody business above $114 trillion. Neither number measures actual use of the new service.

**There is evidence of actual use.** On [July 15](https://www.dtcc.com/press-releases/2026/dtcc-turns-tokenization-into-reality), before the broader launch, DTCC reported several hours of selected production transactions, including a pledge of collateral, securities lending and trades involving payment against delivery. More than 30 firms took part in that initiative. The July group included different roles. Comparing it with October’s 20 access agreements cannot measure a decline in adoption.

[DTCC links the launch](https://www.dtcc.com/products-and-services/digital-assets/tokenization/hub) to a [December 2025 SEC staff letter, pp. 3–7](https://www.sec.gov/files/tm/no-action/dtc-nal-121125.pdf). The staff described a limited enforcement position for an initial service under specified conditions. It expressly reserved legal conclusions. Three distinctions matter if a participant disputes a transfer.

* **Which record?** The underlying securities would remain registered to DTC’s nominee. A separate tracking record would serve as DTC’s official record of the tokenized entitlements in participants’ registered wallets. An individual investor would still need evidence of their position with the intermediary.
* **Who can intervene?** The design calls for DTC to be able to address erroneous entries, lost tokens and misconduct. The letter supplies no assurance that DTC will reverse a particular instruction, resolve a dispute about consent or compensate the investor by a deadline.
* **What could outsiders see?** The quarterly package described for SEC staff includes actual transfer volumes, balances at quarter end, use of reversal powers and periods of unavailability. The public disclosure list covers standards, approved networks and fees. It does not promise a public copy of that quarterly package.

**A date with a different audience.** Under the letter’s timetable, the report for the quarter ending December 31, 2026 would go to staff by the third following Friday. January 1, 8 and 15 are the three calendar Fridays. January 15 is also [a provider’s public target](watchlist.md#provider-milestones-in-2027). A lack of public DTC figures that day would tell us little about either compliance or service reliability.

This is an institutional arrangement for selected securities. It gives no general right to reverse a transfer of native cryptocurrency or to obtain payment through a [wallet registry](claims.md#does-a-wallet-registry-guarantee-recovery).

### Could voting rights survive while instructions go missing?

On [December 7, DTCC and Broadridge](https://www.dtcc.com/press-releases/2026/DTCC-and-Broadridge-to-Enable-On-chain-Asset-Servicing-and-Governance) reported testing a voting service and targeted the first half of 2027 for launch, subject to regulatory review where necessary. A production securities transfer cannot demonstrate that an investor’s vote was counted. A conventional shareholder meeting illustrates what to check.

**PayPal’s 2026 meeting.** The [proxy statement, questions 9–16](https://www.sec.gov/Archives/edgar/data/1633917/000119312526145721/d59508ddef14a.htm), sets March 25 as the record date. Advance internet and phone voting ran until 8:59 pm Pacific on May 18. Eligible shareholders could also vote online during the May 19 meeting. A broker without client instructions could vote on the auditor appointment. It could not vote on executive pay. The [filed results, proposals 2 and 4](https://www.sec.gov/Archives/edgar/data/1633917/000163391726000076/pypl-20260519.htm), reconcile as follows.

| Proposal | For | Against | Abstentions | Broker non-votes | Shares accounted for |
|---|---:|---:|---:|---:|---:|
| Executive pay | 489,234,017 | 51,332,440 | 1,993,271 | 146,472,262 | 689,031,990 |
| Auditor | 628,102,059 | 59,185,483 | 1,744,448 | Not applicable | 689,031,990 |

Broker non-votes represented about 21.3% of the shares accounted for on executive pay. The results cannot tell us whether any particular investor tried to provide instructions or how many auditor votes reflected broker discretion. There is no claim of a voting failure or a link to DTC’s later service.

**In a dispute**, identify the position on the record date, the intermediary’s authority for that particular question, the latest valid instruction and the tabulator’s confirmation. A later account balance cannot reconstruct the record date. A tally that balances cannot identify a missing instruction.

### When does a gold token mean you own gold?

[HSBC’s 2024 announcement](https://www.hsbc.com/news-and-views/news/media-releases/2024/hsbc-pilots-quantum-safe-technology-for-tokenised-gold) describes a successful quantum security trial for tokenized gold. Its [study, section 4](https://www.business.hsbc.com/-/media/media/assets/pdf/articles/asset-tokenisation-in-the-quantum-age-future-proofing-gold-tokens-with-post-quantum-security.pdf?download=1), says an asset manager created and transferred **simulated tokens**. That result leaves open whether the same protection covers a particular customer’s purchase. To see why that matters, follow one fictional trade under the bank’s Hong Kong retail terms.

**Check the edition first.** The [change notice](https://www.hsbc.com.hk/content/dam/hsbc/hk/docs/investments/gold-token/principal-brochure.pdf) moved normal settlement from two business days to one for qualifying instructions from February 4, 2026. The [issuer’s document list](https://www.hsbc.com.hk/investments/products/gold-token/) identifies the February brochure and September 9 terms. The cutoff still matters.

Suppose the bank receives both instructions and payment on a Friday in Hong Kong. Assume London banks are closed Monday and the banks and foreign exchange markets in London, Hong Kong and New York are open Tuesday and Wednesday. Weekends do not count. Assume no further interruption.

| Friday receipt in Hong Kong | Rule in the [revised brochure, diagram 1](https://www.hsbc.com.hk/content/dam/hsbc/hk/docs/investments/gold-token/principal-brochure-v2.pdf) | Expected settlement |
|---|---|---|
| 16:59 | First eligible day after the trade | Tuesday |
| 17:00 | Second eligible day after the trade | Wednesday |

**What can a Tuesday statement prove?** The [key facts statement, pp. 8–9](https://www.hsbc.com.hk/content/dam/hsbc/hk/docs/investments/gold-token/key-facts-statement-v2.pdf), says the balance appears immediately. Fractional ownership begins on allocation to specific gold. Until then the buyer bears the bank’s credit risk. Both purchases could appear identical on a screen while only the first has settled. Confirm actual allocation for each.

Two decisions in the [September terms, conditions 2–4 and 11(a)](https://www.hsbc.com.hk/content/dam/hsbc/hk/docs/investments/gold-token/terms-and-conditions-v2.pdf), would matter if a trust warning interrupted service.

* **Which record controls?** Normally the ledger does. The operator determines whether a disruption prevents it from supporting the product. During such an event the issuer must maintain separate records. Those become definitive only in the extreme circumstances described in the terms. A customer’s screenshot cannot trigger the change.
* **Will the purchase settle?** The issuer separately decides whether a settlement disruption occurred. If it prevents settlement on the expected date, the terms move settlement to the first day it can happen. If it persists, the issuer may cancel an unsettled purchase and refund the amount paid. That amount may differ from the cost of buying the gold then. This example assumes no gift transfer.

Establishing an existing owner’s rights would leave a pending buyer’s outcome open. Neither holder can demand delivery of a physical bar under these terms. Other products can use different records and remedies.

## A trade can settle on time while a payment arrives late

Suppose a customer needs money in a bank account on Monday morning, December 28, 2026. They expect it to come from a US exchange-traded fund sale. Use the published holiday calendar as the ordinary baseline. **The person, sale and deadline are fictional. No halt is alleged.**

| Stage | Evidence for that stage | What is still unknown? |
|---|---|---|
| Trading status | [Nasdaq’s resumption codes](https://www.nasdaqtrader.com/Trader.aspx?id=tradehaltcodes) distinguish when quotes can be entered from when trading can resume. | A displayed price does not prove a customer order executed. |
| Execution | Assume a covered, regular-way sale executed Thursday, December 24 at 12:45 p.m. Eastern, before the [scheduled 1 p.m. day-session close](https://www.nasdaqtrader.com/TraderNews.aspx?id=ETA2026-79). | A confirmation would establish the quantity, price and trade date. A submitted order alone would not start the settlement clock. |
| Settlement | The [SEC’s T+1 bulletin](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin) describes one business day for covered transactions. December 25 is a holiday on the [Depository Trust Company’s 2026 schedule](https://files.dtcc.com/download/assets/23034-25/9b596298cea411f0815f62cd3fe05a01#page=1), followed by the weekend. The expected settlement date is Monday, December 28. | This is the expected date. Actual settlement needs confirmation and says nothing about receipt at an outside bank that morning. |
| Cash available to withdraw | [Fidelity’s balance definition](https://www.fidelity.com/products/stocksbonds/content/cash-available-to-withdraw.shtml) counts sale proceeds in the withdrawal balance on settlement date. | Verify the actual account’s available amount, timing and restrictions. An amount displayed for trading can have a different meaning. |
| Bank receipt | For an outbound electronic funds transfer submitted by its stated cutoff, [Fidelity’s processing guide](https://www.fidelity.com/customer-service/processing-and-hold-times) gives a typical interval of one to three business days. | If accepted Monday afternoon, that suggests Tuesday through Thursday, December 29–31, under ordinary processing. That example is specific to one provider and method. Confirm actual usable credit. |

**What changes the assessment?** A Monday-morning obligation can be missed even if every institution follows its ordinary schedule. If the sale never executed, settlement timing remains open. If a confirmed trade did not settle as scheduled, seek a clearing or broker explanation. If it settled but the promised bank credit did not arrive, check the transfer separately. A different funding source could satisfy the original obligation without resolving any of these delays.

A securities sale, a fund’s own redemption process, a direct crypto transfer and a stablecoin redemption follow different rules. The dates above cannot be applied to the other three. [Compare the legal relationships](claims.md).

## What happens if the news breaks on Saturday?

Imagine a disputed announcement on a normal Saturday. Someone points to heavy trading as proof that people could raise cash immediately. Look separately at what traded, who could trade, when the obligations settled and which resources were already committed.

* **The market operated.** CME [reported more than 7,200 contracts](https://investor.cmegroup.com/news-releases/news-release-details/cme-group-announces-launch-247-cryptocurrency-futures-and) during the first weekend after its May 29, 2026 launch of expanded crypto futures and options hours. For [August 21–23](https://www.cmegroup.com/newsletters/quarterly-cryptocurrencies-report/2026-q3-cryptocurrency-highlights.html) it reported 69,600 contracts and $554.7 million in notional volume. The latter measures the value represented by traded contracts. It gives neither losses nor the cash required from participants. These are selected weekends across products.
* **Access varied.** [CME’s description](https://www.cmegroup.com/education/lessons/24-7-crypto-trading-overview) distinguishes five-day and seven-day access and lists maintenance windows. It assigns ordinary weekend trades to the following business day. A trade confirmation cannot tell a customer how soon their intermediary will release money.
* **Preparation came earlier.** Under [CME’s April 2026 guidance, pp. 1–2 and 6–8](https://www.cmegroup.com/clearing/files/cryptocurrency-guidelines.pdf), participating clearing members post collateral for expected activity by 2 pm Central on a normal Friday. They separately report liquidity for amounts that may come due as prices change and for option premiums. The guidance provides for weekend monitoring and immediate review of an excess. It schedules no Saturday or Sunday clearing settlement cycle. These are clearing member requirements. A customer’s agreement can set different obligations.

**What would change the assessment?** An open venue weakens a claim that all trading stopped. A clearing alert merits review. Evidence of cash actually due, unavailable funding and missed obligations would support a stronger conclusion. Check separately for [pressure to sell other assets](contagion.md#could-a-margin-call-spread-the-shock).

### Why might a bitcoin price be missing on Christmas Day?

**A calendar check before drawing conclusions about an outage.** The dates below follow published rules and schedules. They do not confirm any particular execution, settlement or price publication.

| Pacific time | Scheduled event | What it tells a reviewer |
|---|---|---|
| December 24, 8 am | The December CME Bitcoin futures contract reaches its normal expiry under [Chapter 350, §§35002.F and 35003](https://www.cmegroup.com/content/dam/cmegroup/rulebook/CME/IV/350/350.pdf#page=1). | December 25 is the last Friday. Both [London](https://www.londonstockexchange.com/en/resources/markets-products/business-days?language=en) and the [US Federal Reserve](https://www.frbservices.org/about/holiday-schedules/) observe Christmas. The rule consequently points to the prior business day at 4 pm London time. |
| December 24, 10 am | [CME’s Christmas schedule](https://www.cmegroup.com/tools-information/holiday-calendar/files/2026/christmas-holiday-settlement-times-2026.pdf#page=1) lists noon Central for the equity and crypto product group. | The group schedule and a particular contract’s final price serve different purposes. The December contract uses the London bitcoin reference rate at expiry. |
| December 25 | CME schedules no settlement prices for its four named exchanges. | [CME’s trading FAQ, questions 4–6](https://www.cmegroup.com/articles/faqs/frequently-asked-questions-cryptocurrency-futures.html), describes holiday trading for crypto futures and options with maintenance windows and an exception for Spot-Quoted futures. A missing daily settlement price can coexist with trading. |

**A different contingency.** If the expiry reference rate is unavailable and CME cannot determine the final price, Chapter 350 permits the exchange to defer final settlement for up to 14 consecutive calendar days. A scheduled holiday without settlement prices is insufficient evidence that this happened. Check the exchange’s actual decision. The London rate and the [New York benchmark](claims.md#is-todays-bitcoin-reference-price-new) are separate.

**Which instrument did the fund hold?** In [Simplify’s MAXI holdings dated December 23](https://www.simplify.us/etfs/maxi-simplify-bitcoin-strategy-etf), 38 CME Bitcoin futures were labeled **January 2027**. Each contract represents five bitcoin for pricing. That is 190 bitcoin in contract units, settled in cash. The snapshot also listed IBIT options dated December 24 and 217,550 IBIT shares. Applying the December futures expiry to those January contracts would misidentify the obligation. The 190 units cannot establish direct custody, the fund’s net exposure or changes after the snapshot. The issuer updates this page.

## What would change the conclusion?

A service announcement narrows the uncertainty about announced scope. Evidence of ordinary completions in the affected region, including old requests and typical amounts, narrows the risk of continuing disruption. Recipient-level proof resolves the individual payment question. A confirmed custody shortfall or a dispute over authority remains a separate issue even after routine withdrawals resume.

[Compare the backlog](recovery.md) · [How financial stress spreads](contagion.md) · [Return to briefing](../Briefing.md)
