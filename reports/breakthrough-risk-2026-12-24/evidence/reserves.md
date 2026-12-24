# Does a large reserve mean immediate cash?

**No.** The issuer can report assets worth at least as much as the tokens in circulation while a holder is still waiting for payment. The issuer’s own bank balances, amounts due from other parties and a fund’s payment terms answer different questions.

## What the quarterly filing says

[Circle’s September 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1876042/000187604226000311/crcl-20260930.htm) reports these fair values in its **Composition of USDC Reserves** table. The circulation figures come from the same filing’s operating indicators. Both columns below refer to September 30. All values are **millions of US dollars**, rounded as reported.

| Item | 2025 | 2026 |
|---|---:|---:|
| Cash line in filing | 9,649 | 9,732 |
| US Treasuries held directly | 0 | 1,758 |
| Shares in the Circle Reserve Fund | 64,165 | 62,467 |
| Sum of those three lines | 73,814 | 73,957 |
| USDC in circulation at period end | 73,749 | 73,879 |
| Difference between reported measures | 65 | 78 |

The fund represents about **84.46%** of the 2026 sum, consistent with the issuer’s rounded 84%. Its portfolio includes short-term US Treasuries, overnight Treasury repurchase agreements and cash. Do not add the underlying portfolio to the value of the shares that represent it. Nor can the entire fund balance be treated as an amount of Treasury bills that would have to be sold.

**What explains the difference?** The issuer describes possible timing differences involving income awaiting transfer and deposits awaiting issuance in its broader segregated accounts. It also explains why the balance sheet covers a different population, including EURC and restricted tokens, with separate treatment for company-held USDC. Those passages do not allocate this particular $78 million across causes. Do not count it as a guaranteed loss buffer. These are dated issuer figures. The monthly reports below let us check the arithmetic in more detail. We do not have independent bank confirmations.

## Three detailed snapshots

The [issuer’s report index](https://www.circle.com/transparency) links to the [September](https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/USDCAttestationReports/2026/2026%20USDC_Examination%20Report%20September%2026.pdf), [October](https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/USDCAttestationReports/2026/2026%20USDC_Examination%20Report%20October%2026.pdf) and [November](https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/USDCAttestationReports/2026/2026%20USDC_Examination%20Report%20November%2026.pdf) examination reports. Each has two observation dates. We use the **later** one in each, at 11:59 p.m. UTC. October’s is the 30th. The November report is dated December 22.

The [independent accountants](confirmation.md) examined management’s assertion about the value of the reserves relative to circulation under the stated criteria. Their opinions support that assertion at the specified times. The reports do not demonstrate continuous coverage between observations, same-day repayment to all holders or the cause of any change in supply.

The table shows **millions of dollars**, rounded to the nearest $1,000 after calculating in dollars. Parentheses in the source indicate deductions.

| Reported item | Sep 30 | Oct 30 | Nov 30 |
|---|---:|---:|---:|
| Treasuries in the fund | 25,361.578 | 25,400.521 | 18,860.437 |
| Overnight Treasury repurchase agreements | 36,654.000 | 32,442.000 | 36,353.000 |
| Fund cash | 1,003.848 | 1,003.465 | 1,003.347 |
| Fund timing and settlement adjustment | −552.000 | +121.670 | +251.171 |
| **Fund subtotal** | **62,467.426** | **58,967.656** | **56,467.955** |
| Direct Treasuries outside fund | 1,757.678 | 1,888.539 | 2,228.158 |
| Cash at regulated financial institutions | 9,502.194 | 10,631.263 | 8,900.650 |
| Circle timing and settlement adjustment | +229.389 | −955.593 | +500.904 |
| **Total reserve assets** | **73,956.688** | **70,531.865** | **68,097.666** |
| USDC in circulation | 73,878.861 | 70,453.808 | 68,019.310 |
| Assets less circulation | 77.826 | 78.058 | 78.356 |

**The cash line needs a qualification.** September’s $9,502,194,346 held at financial institutions plus $229,389,308 of net adjustments equals $9,731,583,654. That rounds to the $9,732 million line in the quarterly filing. Note 4 in the examination reports lists timing differences, transfers, unsettled purchases and sales, interest and valuation changes. The adjustment switches sign in October. Treating it as money already available for payment in every month would be incorrect.

**The two differences have distinct meanings.** September’s assets exceeded reported circulation by $77,826,387. That is the precise counterpart of the quarterly table’s rounded $78 million. It is not the $229,389,308 adjustment. The arithmetic reconciles. The reports do not separately attribute the $77.8 million balance to specific causes or establish which portion could absorb a loss.

**An observed decline is not a flow report.** Between September 30 and November 30, measured circulation fell by about $5.86 billion. The issuer’s fund balance fell by about $6 billion. The composition changed, with direct Treasury holdings outside the fund increasing. A difference between two snapshots cannot tell us gross redemptions, forced sales, how quickly requests were processed or why balances changed.

## A one-week fall in circulation that needs more than a redemption story

The [October examination report, p. 2](https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/USDCAttestationReports/2026/2026%20USDC_Examination%20Report%20October%2026.pdf) gives enough detail to reconcile the two Fridays. The table below uses **USDC units**. Each deduction is a positive balance removed from the supply figure in that column.

| Item | October 23 | October 30 |
|---|---:|---:|
| Supply on the networks covered by the report | 73,784,285,417 | 73,525,235,142 |
| Less tokens allowed but not issued | 2,087,611,998 | 1,758,217,803 |
| Less tokens subject to access restrictions | 145,158,012 | 1,313,066,837 |
| Less pending burns | 230,847 | 142,702 |
| **Reported circulation** | **71,551,284,560** | **70,453,807,800** |

Circulation fell by **1,097,476,760 units** while the initial supply measure fell by only **259,050,275**. The restricted category rose by 1,167,908,825 units. A reduction in the other exclusions offset part of its effect. The report defines these restrictions in relation to legal or government authority. It does not provide a transaction history or identify the cause of each change.

The change in circulation cannot by itself measure a run, a bank payment, a forced sale or a failure of cryptographic protection. For evidence of a run, seek gross eligible redemption requests, cancellations, fulfilled requests, normal volumes and the elapsed time to payment. For a legal restriction, ask which entity imposed it, what it covers and whether an appeal process exists.

## From a fund to a customer

**Whose redemption clock?** The [BlackRock prospectus, payment of redemption proceeds, and September 2026 supplement](https://www.blackrock.com/gls-download/literature/prospectus/pro-crf-us.pdf#page=17) concern Circle entities redeeming fund shares. Qualifying wire requests received before 5 p.m. Eastern on a business day normally pay that day if the custodian is open. The fund reserves the right to wire proceeds within seven days when earlier payment could harm the fund, with separate provisions for emergencies. These are terms at the fund level. A USDC holder has a [different relationship](claims.md) with an issuer or intermediary.

For an EEA holder, [the actual processing route and any formal plan](claims.md#why-could-usdc-holders-on-two-networks-wait-for-the-same-reason) can change the timing or claims procedure even when the last reserve report is unchanged.

### A conditional funding comparison

Assume $10 billion of eligible requests become due together. Take only the September amount reported as held at financial institutions outside the fund, with no adjustment. If all of that cash were usable by the cutoff and no other resources had arrived, another **$497.806 million** would be needed on time. Using the rounded, adjusted filing line instead would give $268 million. That smaller number assumes immediate availability the disclosure does not demonstrate.

Suppose another $500 million in previously uncounted fund proceeds reached the issuer by the cutoff. The comparison would then show about **$2.194 million remaining**. The same transfer arriving later would not close the original timing gap. If some cash were unavailable or already committed, the need could be greater. This is an illustration with no other costs or obligations. It predicts neither a reserve deficit nor an actual sale.

To change the assessment, seek the amount due at each cutoff, accepted redemptions, fund and bank confirmations, amounts available to each entity and actual recipient credits. The [March 2023 example](incidents.md) illustrates why those timestamps matter.

## Could a bitcoin price shock also affect stablecoin reserves?

**Yes, even if every coin stays in custody.** A change in price affects the value of an issuer’s existing holdings. A holder who needs cash faces a separate question about eligibility, liquidation time and payment.

At **11:59 p.m. UTC on September 30, 2026**, the same observation time as the September USDC report, [Tether International’s report, pp. 3–4 of the financial figures](https://assets.ctfassets.net/vyse88cgwfbl/7nQYtcoP9GxIUFSyro2dGK/8d0521470b9e99c8c0831019cabea4ee/ISAE_3000R_-_Opinion_Tether_International_Financial_Figure_30-09-2026.pdf) showed the following amounts. They cover the company issuing fiat-denominated tokens. The [October 30 announcement](https://tether.io/news/tether-generates-1-5-billion-in-q3-net-operating-profit-as-reserve-buffer-doubles-to-almost-8-billion/) summarizes that same report.

| September 30 measure | US dollars |
|---|---:|
| Assets included in reserves | 191,451,091,374 |
| Liabilities related to issued digital tokens | 183,469,787,261 |
| Other liabilities, by subtraction | 26,673,643 |
| Total company liabilities | 183,496,460,904 |
| Assets less total liabilities | 7,954,630,470 |
| Bitcoin already included in assets | 8,367,170,264 |

**One price moves.** Direct bitcoin holdings represented **4.37%** of reported assets. A hypothetical 1% fall in their dollar price with units, other assets and liabilities fixed would reduce the excess by about **$83.7 million**, or **1.05%** of the starting excess. The report also mentions indirect bitcoin exposure within public equities, without separating the amount. The calculation ignores that exposure and all other market and management responses. It estimates neither total sensitivity nor the probability of any loss.

**Two cash figures.** The broad short-term category was $139,578,392,166. It included $122,839,738,995 of US Treasury bills and $20,427,407 in the cash and bank deposits line. None of these balances measures how much could reach a holder by a particular deadline. Look for settled proceeds, any prior commitments and [the holder’s own redemption route](market-access.md).

**Why the two issuers’ excess figures cannot rank their safety.** Tether includes all company assets and subtracts all company liabilities. The USDC comparison subtracts defined circulation from a specified reserve pool. BDO’s September opinion addresses the figures at that instant under the report’s criteria. It flags normal trading assumptions and excludes the separate notes from assurance. The [annual audit announcement in August](https://tether.io/news/tether-completes-the-largest-inaugural-financial-audit-in-history/) concerns the year ended **December 2025**. None of those documents establishes December 2026 positions or repayment during disruption.

[How financial stress spreads](contagion.md) · [From trading to bank receipt](market-access.md) · [Return to briefing](../Briefing.md)
