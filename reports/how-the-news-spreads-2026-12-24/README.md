# How the news spreads

**BCS Studio · AI-assisted public working paper without external peer review · December 24, 2026**

Suppose you hear that AI has broken cryptographic protections. How did the story reach you, what changed in transit, and what would be enough evidence to act? This study examines communication and consequence. It does not evaluate the technical claim.

## Start here

- [Review.html](Review.html) is the self-contained reader. Open it in a browser. No account, server, installation or network is needed to read it, search the notes, change examples or save the embedded PDF. Choose **Explore** to jump between sections. Public references open separately online.
- [Decision-sheet.pdf](Decision-sheet.pdf) contains a four-page guide. Page 1 is the quick decision aid. Page 2 follows the December news. Page 3 compares first exposure and the later reach of corrections. Page 4 is a blank worksheet. Underlined references are clickable.
- [Briefing.md](Briefing.md) is the decision brief. [Channels.md](Channels.md) is the entire channel catalogue in plain Markdown.
- [Evidence and method](evidence/21-method.md) explains the comparisons, exclusions and scope. The reader combines the brief and 21 field notes.

## Four ways to explore

| Question | Where to start |
| --- | --- |
| Can people hear the same facts and act differently? | [Eight ways in](Review.html#cross). Hold one fictional record fixed and change the channel around the red circle. |
| What actually happened in December? | [Published records](Review.html#traces). Compare three corporate endorsements, changes in a wire story, a service provider’s advice and the Canadian response. |
| Where could a correction go missing? | [Channel atlas](Review.html#atlas). Search 87 routes in 11 settings, keep one and compare it with a second. Try the independent [audience overlap](Review.html#audience) and [notification history](Review.html#chronology) examples. |
| What if an announcement is disputed but a payment is late? | [Decision exercise](Review.html#signals). Change the sender, independent review, status and customer outcome separately. Then see [how to measure the effect](evidence/20-outcomes.md). |

The reader sends no analytics, makes no live requests on load and does not retain exercise choices. It copies a displayed review question only when the corresponding button is used. On browsers that disallow clipboard access it selects the text for manual copying. No account information belongs in the exercise.

## Source and build files

- `sources.json` contains 128 publication entries, including different versions of some records. The source key connects a route or comparison to the publisher, date, description and public URL. This is a reference index. It contains no bulk copies of the source publications.
- `routes.json` lists audiences, likely changes of emphasis, possible consequences, verification questions and source keys. The entry count does not describe frequency or independent events.
- `comparisons.json` records observed features of the company statements, AP market snapshots and dated signatory list comparison. [The method](evidence/21-method.md) explains how to check them against the public record. Dynamic pages may change.
- `decision-sheet.py` builds the PDF. `build.cjs` and `extras.cjs` combine the text, PDF, data and reader components and generate `Review.html` and `Channels.md`. Edit source files before rebuilding. A rebuild replaces the generated copies.
- `checks.cjs`, `verify.cjs` and `test-more.cjs` check arithmetic, structural consistency and browser behavior. They do not verify external websites, establish causation or certify accessibility.

## Optional reproduction on macOS

The delivered copies need no rebuild. The original build used Node 26.5.0 with markdown-it 14.1.1 and playwright-core 1.58.2, local Google Chrome, and Python with ReportLab 4.4.9 and pypdf 6.21.4. The PDF uses local Arial, Georgia and Courier New fonts. A different font or library version can produce different bytes.

Use the listed versions of the JavaScript and Python packages outside the report directory. Make the JavaScript modules available to Node and select the Python environment with the listed PDF libraries. With Chrome installed, run these checks in a clean copy of the report directory. The browser check regenerates the HTML and Markdown directory and compares their bytes with the delivered files.

```sh
python3 -B decision-sheet.py --check
node verify.cjs
python3 -B check-backup.py
```

For a new edition, run the PDF program without `--check`, then `node build.cjs` before browser verification. Source and news links can change. The checks cover local structure and reproduction. They cannot determine the truth of a report.

## Recovery

The [recovery guide](RECOVERY.txt) describes full restoration and extraction of the standalone reader on macOS. The backup utilities are optional. Keep the report folder named `how-the-news-spreads-2026-12-24`. Run `python3 -B checkpoint.py` from that folder to make a local copy. Store the guide beside the ZIP and receipt before using `python3 -B check-instructions.py`. Same-device backups cannot protect against device loss. No private archives are distributed with this edition.

[Publication notes](SESSION.md) · [Study limits](evidence/21-method.md) · [Release checksums](../../publication/how-the-news-spreads-2026-12-24.json)
