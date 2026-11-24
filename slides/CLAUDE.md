# Slides (reveal-md)

Each lecture folder contains:
- `index.md` - Reveal.js markdown with YAML frontmatter
- `images/` - Lecture-specific images

## Slide Template

```markdown
---
title: "Lecture Title"
theme: white
revealOptions:
  transition: convex
  hash: true
  history: true
---

## Slide Title

Content here

---

# New Section (horizontal)

<!-- vertical -->

## Sub-slide (vertical)
```

## Separators

This project overrides reveal-md's defaults (see `reveal-md.json`:
`separator: "^---$"`, `verticalSeparator: "^<!-- vertical -->$"`):

- `---` (on its own line) creates a new horizontal slide (new topic)
- `<!-- vertical -->` (on its own line) creates a vertical slide (subtopic
  under the current section) — **not** `----`, which is the reveal-md default
  and does nothing here

## Reveal.js Built-in Classes

- `r-fit-text` - Auto-scales text to fit slide
- `r-stretch` - Makes element fill remaining vertical space
- `r-stack` - Centers/layers elements for progressive disclosure

## Markdown Tables — do NOT column-align

Write tables **compact**, one space around each cell — never pad columns to
align them:

```markdown
| Task | Harness |
| --- | --- |
| Project ideation | Claude Web |
```

reveal-md collapses long internal space runs (the alignment padding) into
newlines, which splits a table row across lines and makes the whole table
render as raw `| ... |` text. `js/overflow-check.js` auto-detects this on load
(console warning; dashed orange outline in `?overflow` mode). If a markdown
table still misbehaves, use a plain HTML `<table>` instead — it always renders
and still picks up the design-system table styling. (Note: markdown tables also
do **not** parse inside a raw HTML block like `<div class="split-text">` — use
an HTML `<table>` there.)

## Long one-line commands

A long single-line command gets cut off at the right edge of a code block. A `<!-- .element -->`
style after a fence lands on `<pre>`, but `<code>` keeps `white-space: pre`. Use raw HTML instead:
`<pre><code class="language-bat" style="white-space: pre-wrap;">…</code></pre>` (escape `&` as `&amp;`).
Wrapping is visual only, so copy-paste still gives one line.

## Tests (Playwright)

`npm test` runs `tests/title-slides.spec.ts` and `tests/overflow.spec.ts` against the reveal-md
server on port 1948 (reused if `npm run serve` is already running). CI runs them on every push/PR,
and `npm run deploy` runs them first via `predeploy`.

- The overflow test calls `window.measureOverflow()` from `js/overflow-check.js` — the same rule as
  Shift+O — so change the rule there, not in the test.
- A slide fails if it overflows by more than 4px. `KNOWN_OVERFLOWS` is a shrink-only ratchet
  (keyed `deck::heading`): remove entries when fixed; don't add new ones to dodge a failure.
- `OVERFLOW_STRICT=1 npx playwright test tests/overflow.spec.ts -g "<deck>"` ignores the
  allowlist — use it to confirm a fix.
- Playwright is fine here: the CLAUDE.md "use claude-in-chrome" rule is for interactive checks,
  not for these unattended tests.
