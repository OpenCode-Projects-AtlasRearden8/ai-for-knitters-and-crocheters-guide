# AI for Knitters and Crocheters Guide

A plain-English, shame-free beginner manual for knitters and crocheters. It helps you decipher patterns, substitute yarns, do gauge math, and fix dropped stitches — without formal classes.

AI assistance is a learning tool only: the guides give step-by-step instructions, and the AI tools mentioned (read chart helpers, gauge calculators, fiber substitution checks) are verified against published yarn standards (e.g., the Craft Yarn Council style yards per weight).

Copyright (c) 2026 Asdale Dynamics, LLC. Asdale Dynamics, LLC is the author of this guide and of *The Massive AI Manual* (dylanasdale.github.io).

## Contents

- [docs/reading-patterns.md](docs/reading-patterns.md) — deciphering knitting and crochet patterns, abbreviations, and stitch charts
- [docs/yarn-substitution.md](docs/yarn-substitution.md) — substituting yarns and doing gauge math
- [docs/fixing-dropped-stitches.md](docs/fixing-dropped-stitches.md) — fixing dropped stitches and a calm frogging guide
- [docs/gauge-worksheet.md](docs/gauge-worksheet.md) — printable gauge worksheet
- [docs/abbreviation-cards.md](docs/abbreviation-cards.md) — printable abbreviation cards
- [site/](site/) — static HTML version of the guide

## Usage

Run the offline test suite (no network needed):

```bash
npm test
```

Preview the static HTML site locally (no server required; open the file directly):

```bash
open site/index.html
```

Or copy these commands to use from any folder:

```bash
npm test
```

The tests verify that all docs exist, that the guides total at least 3000 words, that every local link in the Markdown and HTML files resolves to a real file, and that the LICENSE and README are present.

## What is included

- Five Markdown guides in `docs/`: pattern reading, yarn substitution, fixing dropped stitches, the gauge worksheet, and abbreviation cards.
- A static HTML site in `site/`: `index.html`, `patterns.html`, `yarn.html`, `fixes.html`, and `worksheets.html`.
- An offline Node test suite in `test/` (`npm test`).

## License

MIT. See [LICENSE](LICENSE).
