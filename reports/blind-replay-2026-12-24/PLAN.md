# How the monitor scores were calculated

The question for the monitor was whether a price would fall by a stated amount. Evaluating whether a report is authentic or whether another firm is under financial stress requires different evidence. The monitor never saw the case deck.

## Two separate samples

For the completed one-hour challenge, the original audit checked 131 recorded forecast pairs against their starting and ending Coinbase BTC/USD observations. A qualifying decline was at least 1% at the first eligible observation 60 to 70 minutes later. The reference uses 64 qualifying changes in 718 historical one-hour intervals, smoothed to 65/720. The 720 observed bars contain one gap. Starting at the first forecast, each subsequent retained forecast begins at or after the prior settlement. Repeating this calculation from the 12 possible starts during the first hour illustrates sensitivity to the starting time.

For the 24-hour comparison, the cohort was fixed before settlement on December 24, 2026. It included all 11 still-pending observations with displayed origin minutes from 22:45 through 23:45 UTC on December 23. The event was a drop of at least 5% at the first eligible observation 24 hours through 24 hours and ten minutes after the forecast. The original review matched displayed origin minutes, starting values and forecast percentages. It checked the published binary labels against the reported errors. The export did not contain the settlement prices needed to reconstruct these labels independently.

The opening, 15-minute, one-hour and closing figures are cumulative observations of the same cohort. Only the opening and closing selection was specified initially. Two intervening checks were added before the first follow-up to show which outcomes could already be scored. The closing check came after the final grace period. Most of each price window had already elapsed at selection. The constant 10% and zero estimates were chosen as illustrations before the final labels arrived. Just one non-overlapping observation remains when allowing for the grace period and displayed minute precision.

## Public calculation

[The inputs](public-data/monitor-aggregates.json) contain counts and sums. Each group has a total, pending count, missed count and number of events. Only settled calls contribute to the sums. For a group with N scored forecasts, E events and forecast percentages q on a 0–100 scale, the mean squared probability error is

```text
(sumSquaredPercent − 200 × sumPercentOnEvents + 10000 × E) / (10000 × N)
```

The second term uses percentages summed over event rows only. With a constant probability p, the mean error is (E × (1 − p)² + (N − E) × p²) / N. Leave the score blank when N is zero. Lower values indicate less error in that sample.

[The calculation](monitor_audit.py) reproduces the aggregate scores without the underlying forecast records. These inputs cannot independently verify row selection, price observations or the timing of individual settlements. Neither sample establishes prediction skill.
