# AI for Knitters and Crocheters Guide

A plain-English, shame-free beginner manual for knitters and crocheters. Decipher patterns, substitute yarns, do gauge math, and fix dropped stitches — without formal classes.

Written warmly and step by step, "like a friend would," this guide is part of Asdale Dynamics, LLC's beginner-friendly AI education line.

Copyright (c) 2026 Asdale Dynamics, LLC. Asdale Dynamics, LLC is the author of this guide and of *The Massive AI Manual* (dylanasdale.github.io).

## Who This Is For

Self-taught knitters and crocheters learning from books or online patterns without formal classes — people on a budget, or without a local yarn shop or guild nearby.

## What's Inside

- `docs/reading-patterns.md` — abbreviations, stitch charts, gauge matching, common mistakes
- `docs/yarn-substitution.md` — matching yarn weight, yardage math, gauge math
- `docs/fixing-dropped-stitches.md` — calm frogging guide for dropped stitches
- `docs/gauge-worksheet.md` — printable gauge worksheet
- `docs/abbreviation-cards.md` — printable abbreviation cards
- `site/` — static HTML version of every guide

## How AI Helps (Verified Against Yarn Standards)

AI is a learning tool only — a helpful second pair of eyes, not the main instruction. You can ask an AI assistant to explain a chart symbol, walk through gauge math, or check a yarn substitution, then always verify its answer against published yarn standards (for example, the Craft Yarn Council abbreviation and symbol charts) and against your own swatch before starting a real project.

## Usage

Run the offline test suite (no network needed):

```bash
npm test
```

Preview the static HTML site (no server needed; open the file directly):

```bash
open site/index.html
```

Print the worksheets from the Markdown sources:

```bash
# open the source files in your browser and use Print
open docs/gauge-worksheet.md
open docs/abbreviation-cards.md
```

All docs total 3,000+ words and every local link resolves to a real file — checked automatically by `npm test`.

## What's Included

- Five Markdown guides in `docs/` (4,500+ words)
- A static HTML site in `site/`: index.html, patterns.html, yarn.html, fixes.html, worksheets.html
- Offline Node test suite in `test/` (`npm test`)

## License

MIT. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC