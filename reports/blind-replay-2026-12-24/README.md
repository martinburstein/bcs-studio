# The Blind Replay

**BCS Studio · December 24, 2026 · AI-assisted working paper without external peer review**

An alarming bulletin appears. Prices fall and a custodian pauses transfers. What can a financial desk establish before it sees the next update?

## Play first

[Download the offline reader](https://raw.githubusercontent.com/martinburstein/bcs-studio/main/reports/blind-replay-2026-12-24/Review.html) and open the saved HTML file in a browser. Alternatively, open [Review.html](Review.html) on GitHub and use **Download raw file**. No server or account is needed. There are no live feeds.

Select **Choose a set** and then **Three fictional cases** for one opening from each family. Each case takes five decisions. Keep the tab open through the final score to export your answers. Refreshing ends the session. The reader hides later updates and answers during play. Inspecting the source or reading the files below reveals them.

## After the exercise

- [Read the findings](Briefing.md) and [inspect the scoring rules](DESIGN.md). The two key questions concern what the evidence supports now and what the record will show by day seven.
- [Compare five delivery patterns](DELIVERY.md) or trace each message through the reader’s **Case files**. The [source register](sources.json) includes 30 public references.
- [Inspect the FDIC comparison](CONTROL.md) and [rolling calendar forecasts](PAPER.md). These checks cover a narrower outcome than the case exercise.
- [Review the monitor audit](PLAN.md), [table guide](Tables.md) and [publication notes](SESSION.md).

The eight historical files are selected reconstructions. The eight invented paths include matched openings. No participant or model has a blind score in this publication. The study offers no technical feasibility estimate, investment recommendation or estimate of how frequently a breakthrough might occur.

## Reproduce the study

From this directory, use Python 3.9 or newer with its standard library. The first command rebuilds the reader, brief and tables. The second checks the evidence cutoffs, cases, score arithmetic and repeatability.

```sh
python3 -B build.py
python3 -B verify.py --final
```

The optional browser check uses Node.js, playwright-core and Chromium. Set CHROME_PATH to a compatible browser executable if Playwright has no bundled browser available. Run `node verify.cjs` with playwright-core available to Node. The checks cover all 80 checkpoints, the score download, a deliberately incorrect submission, source destinations against the register, offline behavior and four viewport widths. Running `node capture.cjs` with an existing output directory saves sample views.

The public rebuild uses the included FDIC snapshots and aggregated forecast statistics. It does not retrieve current records. External references open separately and may have changed.
