"""Generate the public briefing with aggregate scores."""
from pathlib import Path
def num(x):
    return '—' if x is None else f'{x:.5f}'
def write(data):
    m=data['monitor']
    last=m['stages'][-1]
    label='Closing' if m['closed'] else 'Interim'
    text='''# The Blind Replay

**BCS Studio · December 24, 2026 · AI-assisted working paper without external peer review**

[Play without seeing the answers](Review.html) · [Methods](DESIGN.md) · [Evidence tables](Tables.md)

**The most informative update in the four matched cases was the custodian’s explanation of its pause.** In the first hour, every desk saw the same alert, repeated reporting, an 8% decline and a hold on transfers. At minute 89, the institute answered whether it issued the bulletin. Both answers were compatible with both funding outcomes. At minute 220, one version of the custodian reported losing a credit line and running short of cash. The other reopened. The second distressed firm appeared at hour 13 on the adverse paths.

This is a controlled example of what different messages establish. Authorship says who spoke. The provider’s explanation addresses liquidity. A receiver appointment establishes a second intervention. A reconciled ledger establishes what customers received. The cases do not address technical feasibility or estimate the probability of a breakthrough.

## The five decisions

| Desk time | Question | Evidence that would change the answer |
| --- | --- | --- |
| 15 minutes | What can we state right now? | A direct, scoped contradiction or confirmation. If the file has neither, leave the claim open. |
| One hour | Are the reports independent? | Trace the speaker behind each account. One news story can report two institutions. Multiple stories can repeat one message. |
| 24 hours | Which financial groups have acted? | Count a qualifying decision for each distressed firm. Compare this observed count with a separate forecast for the next six days. |
| Seven days | Is acute distress documented at two groups? | Check the identity of the affected firms and the time of each action. An ordinary service interruption remains a separate observation. |
| 30 days | Is money still missing? | Match obligations, receipts and reimbursements for a defined population. The day-30 balance can still change. |

In a false-bulletin version, the 80 recipients were still short $13,000. In an authentic-bulletin version with the same funding shock, all 80 received payment. Both are invented. In the eight historical packets, customer-level evidence is insufficient to settle a day-30 shortfall. “Unresolved” is not zero.

## The warning test

The first three reviews forecast a specific outcome. Will the **supplied record** show acute distress at two financial groups by day seven? The day-seven count is a definition check. A price move, precautionary pause or announced intention to borrow alone cannot establish that outcome. The [action definitions](DESIGN.md) and [alternative readings](results/alternative-calls.csv) make the judgment inspectable.

| 15-minute warning | Caught | False flags | Missed | Correct negatives |
| --- | ---: | ---: | ---: | ---: |
'''
    for r in data['study']['metrics']:
        if r['gate']==15 and r['rule'] in ('price','one','two'):
            text+=f"| {r['kind']} · {data['study']['rules'][r['rule']]} | {r['tp']} | {r['fp']} | {r['fn']} | {r['tn']} |\n"
    text+='''
The first-firm alert caught all three positive histories with no false flags. In the simulations it missed three of four and produced one false flag. One housing case already had two groups at intake. A stricter document clock withholds the Treasury sheet until the day ends, causing one early miss. The apparent perfect record depends on timing and selection.

The [matched openings](results/matched.csv) put a lower bound on binary errors if identical visible evidence always gets the same answer. Across eight fictional cases, at least four calls must be wrong at 15 minutes, three at one hour and one at 24 hours. Those bounds follow from the authored pairings. They describe no population frequency.

## How the message changes the call

In the [delivery experiment](DELIVERY.md), a news desk receives a denial after 119 minutes while missing a custodian’s funding explanation. It sees only one group in distress. Operations sees two at 13 hours, then the denial 29 minutes later. Both desks first sample the denial at 24 hours if restricted to the five review times. Faster review reduces delay only for messages that reach the desk.

In the [SEC chronology](https://www.sec.gov/newsroom/speeches-statements/gensler-x-account), the correction lands on the 15-minute boundary. One minute of extra delivery time postpones recognition to the hour. The [following day’s decision](https://www.sec.gov/newsroom/speeches-statements/gensler-statement-spot-bitcoin-011023) cannot authenticate the earlier post.

The second bank in the [March 12 joint statement](https://www.federalreserve.gov/newsevents/pressreleases/monetary20230312b.htm) enters the bank-reserve packet 42 hours and 3 minutes after intake. A desk reviewing only at 24 hours and seven days waits another 5 days, 5 hours and 57 minutes. In the FTX case, the [second lender’s pause](https://www.theblock.co/news/business/2022-11-10-blockfi-suspends-withdrawals-after-ftx-collapse-185753) enters after 55 hours and 52 minutes. The next review is 4 days, 16 hours and 8 minutes later. The clock measures this exercise's review gaps. It does not measure public reaction time.

## A broader reality check

The [FDIC closing list](https://www.fdic.gov/bank-failures/failed-bank-list) supplies 570 failed-bank certificates during 2001–2025 on 265 distinct closing dates. Of those dates, 15 had another closing in the following six calendar days and 140 within seven. Friday accounted for 245 of the 265 dates. The narrower check counts certificates and calendar proximity. It cannot establish common ownership, causality or a crypto base rate.

Across all eligible Fridays, the next seven days included a new closing after 135 of 245 closing Fridays (55.1%) and 125 of 1,058 other Fridays (11.8%). Reweight the comparison Fridays to the same mix of years and the latter rate becomes 51.3%. The difference falls from 43.3 to 3.8 percentage points. This calculation uses the full year in hindsight. The [calendar audit](CONTROL.md) explains how the comparison was chosen.

A [separate rolling exercise](PAPER.md) used 1,250 Friday forecasts and only earlier observations at each origin. The previous year's weekly frequency, smoothed with two extra observations, scored 0.1052 mean squared error. Looking only at similar Fridays scored 0.1070. The yearly reference missed 85 of 88 event weeks outside 2008–2012 at a 50% threshold. A favorable average score does not guarantee adequate early warning.

## What Man in the Cave actually predicted

For the prior one-hour price challenge, all 131 recorded pairs settled. Six met the 1% decline threshold. Recalculation from start and settlement prices gives 0.04732 mean Brier error for the model and 0.04568 for the fixed reference. Lower is better. With non-overlapping windows from the first origin, only 11 calls and one decline remain. The model has lower error at five of twelve different starting offsets. Those comparisons share observations.

For the 24-hour price target, the [locked selection](PLAN.md) covers eleven forecasts made on December 23. They were pending when selected, with most of the price interval already observed. The table rechecks the same forecasts each time. The event is a decline of at least 5% at settlement.

| Observation on Dec 24 | Scored | Declines | Pending | Missed | Model | 10% guess | 0% guess |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
'''
    for r in m['stages']:
        count=r['events'] if r['scored'] else '—'
        text+=f"| {r['group']} | {r['scored']} | {count} | {r['pending']} | {r['missed']} | {num(r['model'])} | {num(r['reference'])} | {num(r['zero'])} |\n"
    text+=f"""
**{label} check.** The latest copy contained {last['scored']} scored, {last['missed']} missed and {last['pending']} pending outcomes. Removing overlapping windows leaves {m['spaced']['scored']} non-overlapping observation{'s' if m['spaced']['scored']!=1 else ''}. """
    if last['scored'] and not last['events']:text+='With no qualifying decline, zero has no error on this slice. '
    text+='''The reference guesses were chosen for illustration. The exported 24-hour ledger supports a check of the recorded outcome labels and arithmetic. It omits the settlement prices needed for independent price verification. These windows overlap heavily.

The [public aggregate inputs](public-data/monitor-aggregates.json) reproduce the scores. Original row selection, prices and settlement checks are described in the [method](PLAN.md). The live monitor did not read the case deck. Neither price challenge measures recognition of a false report or funding stress. No one’s blind accuracy has been measured. An independent reader can use the exercise before reading the answers and retain the exported decision record.

## Practical conclusion

Record the claim, service and funding judgments separately. When new evidence arrives, update the judgment it actually addresses. If a provider explains a pause, record that immediately. If a second firm acts, name it. If a payment is in dispute, follow the money through to the recipient. Keep unresolved losses open.
'''
    (Path(__file__).resolve().parent/'Briefing.md').write_text(text)
