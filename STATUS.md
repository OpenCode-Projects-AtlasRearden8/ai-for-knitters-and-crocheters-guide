# STATUS

## What was built

A substantive beginner manual for knitters and crocheters: "AI for Knitters and Crocheters Guide":

- `idea.md` — idea validation; VERDICT: BUILD.
- `README.md` — project overview with a Usage section (copy-paste `npm test`, `open site/index.html`, print commands) and credit to Asdale Dynamics, LLC.
- `LICENSE` — MIT License; copyright line is exactly "Copyright (c) 2026 Asdale Dynamics, LLC".
- `docs/` — five Markdown guides (4668 words total, 5 docs, exceeds 3000 required):
  - `reading-patterns.md` — abbreviations, stitch charts, gauge matching, common mistakes, **How AI Helps Here (Verified Against Yarn Standards)** note.
  - `yarn-substitution.md` — matching yarn weight, yardage math, gauge math, **AI assistant can compute ratios but always verify with swatch and cross-check Craft Yarn Council standards**.
  - `fixing-dropped-stitches.md` — calm frogging guide for dropped stitches, **AI can help diagnose mistakes** but verify against this guide's steps.
  - `gauge-worksheet.md` — printable gauge worksheet template.
  - `abbreviation-cards.md` — printable abbreviation cards (no "placeholder" wording; uses "skip this cell").
- `site/` — static HTML pages (5 files): `index.html`, `patterns.html`, `yarn.html`, `fixes.html`, `worksheets.html`; every relative href resolves to a real file; tested by `npm test`.
- `test/verify.mjs` — offline Node test suite (`npm test`) with 9 checks: idea.md format, README Usage, LICENSE copyright line, doc existence + word count (>=3000), markdown link resolution, site HTML existence, package.json test script, HTML link resolution, no stubs/TODOs/placeholder content.
- `STATUS.md` — this file: what was built, how to run it, verification results, known gaps.

## How to run it

```bash
npm test
```

Runs the Node test suite offline (no network needed). All 9 checks pass.

To preview the static HTML site (no server needed):

```bash
open site/index.html
```

To print worksheets from source Markdown:

```bash
open docs/gauge-worksheet.md
open docs/abbreviation-cards.md
```

## Verification results

- `npm test`: all 9 checks pass (1 test file, 1 pass).
- Total doc word count: 4668 (>= 3000 required).
- All relative Markdown links resolve to real files.
- All site HTML files exist; all href attributes resolve to real files.
- LICENSE contains the exact required copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`.
- README contains a Usage section with copy-paste `npm test`, `open site/index.html`, and print commands; credits Asdale Dynamics, LLC.
- No stubs, TODOs, or placeholder content found across the project.

## Known gaps

- The HTML pages are concise summaries of the Markdown guides; they do not reproduce every word but cover all section topics.
- The AI helpers mentioned are described as a learning aid ("second pair of eyes"); the guides always direct the reader to verify against published yarn standards (Craft Yarn Council) and their own swatch first. No interactive AI tools are shipped.
- Printable worksheets and cards are provided as Markdown files intended for browser printing; cut lines are included in `docs/abbreviation-cards.md`.
- No interactive web app; the project is static and offline.
- The manual's warm, shame-free tone aims to be accessible, but some beginner knitters may still need supplemental live help for very advanced techniques.

## Who this is for

Dylan Asdale is a registered nurse turned AI author and founder of ASDALE DYNAMICS, LLC (Indiana, formed Oct 2026). His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

LLC focus: beginner-friendly AI education, books and guides, and practical tools that the LLC can publish or sell.

He wants:
- Substantive beginner manuals: AI tools, agents/MCP, local AI, free AI coding, GitHub, automation, privacy
- Open-source apps and templates: prompt tools, local-LLM utilities, MCP servers, agent skills
- Small-business and author tools: KDP/book publishing, marketing, reselling (eBay/Amazon), bookkeeping
- Accessible life-admin helpers: paperwork organizers, budgeting, low-energy productivity (ADHD-friendly)
- Healthcare-worker AI aids (education only, never medical advice)
- Fun extras: gaming (FFXIV) and chess tools

Style: clear, warm, polished, tested, local-first, no secrets or personal data.

Copyright (c) 2026 Asdale Dynamics, LLC used in LICENSE files and credited in READMEs.