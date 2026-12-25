# External control · design recorded after seeing the selected replays

A first qualifying firm appeared to be a perfect week-ahead warning on eight hand-selected histories. The cases were chosen for illustration. This narrower test looks for counterexamples, using a separate public table.

Use all FDIC failed-bank closing dates in 2001–2025, inclusive. Each distinct date is one observation. Use complete years and keep seven calendar days of follow-up within 2025. Remove multiple closings on the same day from the forward target. Does a different bank certificate appear on a strictly later closing date within seven calendar days, including exactly day seven? Report the always-yes (first failure alerts) and always-no counts, and a simple rule that flags a date only if a failure occurred in the preceding 28 calendar days, excluding the index date. Compare 2008–2012 with the rest. Check against the first date then the first date strictly beyond each prior seven-day window. Also report the same-day-inclusive version separately and change the forward horizon to six days to show how a weekly calendar might matter.

This is an after-the-fact test of a narrower outcome. It is not a validation sample for the multi-sector packet rule. The unit is a certificate, not an ownership group. Closing dates are not notification times. No claim about common cause, announcement order within a date or what the desk actually knew. No application of these frequencies to crypto events. The index is already conditioned on a bank closing.

## Secondary checks chosen after inspecting the date counts

The six-day and seven-day totals differ sharply. Compare every eligible Friday with a closing to Fridays without one, first pooled, then holding the origin year fixed. For each year with both types of Fridays, weight the two rates by that year's share of eligible closing Fridays. Count any subsequent closing from Saturday through the next Friday. Report separately by era. These are descriptive checks with calendar dependence and small cells. They do not isolate contagion. The same-year comparison uses the whole year in hindsight and cannot serve as a live baseline.

Verify the count against a second implementation which searches strictly later unique dates and a separate public agency series if available. Do not add a date to the source merely to achieve agreement.
