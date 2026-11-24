import { test, expect, type Page } from "@playwright/test";
import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

// Every slide in every deck must fit the 960x700 canvas.
// The measurement is NOT reimplemented here: it calls window.measureOverflow()
// from js/overflow-check.js, the same code behind Shift+O / ?overflow, so the
// test and the in-browser tool cannot disagree about what "overflow" means.

const SLIDES_DIR = join(__dirname, "..");

type OverflowResult = {
  h: number;
  v: number | undefined;
  overflow_px: number;
  heading: string;
};

// Discover decks from disk so a new week can't be silently left untested.
function discoverDecks(): string[] {
  const lectures = readdirSync(SLIDES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^\d{2}_/.test(d.name))
    .map((d) => d.name);

  const workshopDir = join(SLIDES_DIR, "workshop");
  const workshop = existsSync(workshopDir)
    ? readdirSync(workshopDir, { withFileTypes: true })
        .filter((d) => d.isDirectory() && /^session\d+$/.test(d.name))
        .map((d) => `workshop/${d.name}`)
    : [];

  return [...lectures, ...workshop]
    .filter((deck) => existsSync(join(SLIDES_DIR, deck, "index.md")))
    .sort();
}

// Wait until the deck is laid out the way the audience will see it.
async function waitForStableLayout(page: Page) {
  await page.waitForFunction(() => (window as any).Reveal?.isReady?.());
  // Late-loading Playfair/Lato changes line wrapping -> flaky heights.
  await page.evaluate(() => document.fonts.ready);
  // mermaid-init.js marks each diagram data-mermaid-done once it settles.
  await page.waitForFunction(
    () =>
      Array.from(document.querySelectorAll(".mermaid")).every((el) =>
        el.hasAttribute("data-mermaid-done")
      ),
    undefined,
    { timeout: 20_000 }
  );
}

/**
 * Policy: which measured overflows should fail the build?
 *
 * 1. Tolerance: up to TOLERANCE_PX passes. A few pixels is usually descender /
 *    sub-pixel font rounding, not visibly clipped content.
 * 2. Ratchet allowlist: KNOWN_OVERFLOWS records slides that already overflowed
 *    when this test was introduced, with their overflow at that time. They pass as long as they don't get WORSE. Any other slide fails.
 *    Fix a slide -> delete its entry; the test annotates entries that no
 *    longer overflow so the list only ever shrinks.
 *
 * Keys are "deck::heading", not slide indices: inserting a slide shifts every
 * index after it, but headings stay put. Renaming a heading drops the slide
 * off the list, so it must then actually fit.
 */
const TOLERANCE_PX = 4;

const KNOWN_OVERFLOWS: Record<string, number> = {
  // Empty: all 18 slides found on 2026-11-24 were fixed in the same change.
  // Add an entry only with the instructor's approval, e.g.
  // "12_Agent_Architectures::Pattern 2: Routing": 30,
};

const keyOf = (deck: string, r: OverflowResult) => `${deck}::${r.heading}`;

// OVERFLOW_STRICT=1 ignores the allowlist: use it to confirm a slide is fixed.
const STRICT = process.env.OVERFLOW_STRICT === "1";

function isFailure(deck: string, r: OverflowResult): boolean {
  if (r.overflow_px <= TOLERANCE_PX) return false;
  if (STRICT) return true;
  const known = KNOWN_OVERFLOWS[keyOf(deck, r)];
  return known === undefined || r.overflow_px > known + TOLERANCE_PX;
}

for (const deck of discoverDecks()) {
  test(`${deck}: no slide overflows the 960x700 canvas`, async ({ page }) => {
    await page.goto(`/${deck}/index.md`);
    await waitForStableLayout(page);

    const { total, results } = await page.evaluate(() =>
      (window as any).measureOverflow()
    ) as { total: number; results: OverflowResult[] };

    expect(total, "deck rendered no slides").toBeGreaterThan(0);

    // Allowlist entries for this deck that now fit: surface them for removal.
    const stillOver = new Set(
      results.filter((r) => r.overflow_px > TOLERANCE_PX).map((r) => keyOf(deck, r))
    );
    for (const key of Object.keys(KNOWN_OVERFLOWS)) {
      if (key.startsWith(`${deck}::`) && !stillOver.has(key)) {
        test.info().annotations.push({
          type: "fixed-overflow",
          description: `${key} now fits; remove it from KNOWN_OVERFLOWS`,
        });
      }
    }

    const failures = results.filter((r) => isFailure(deck, r));
    const report = failures
      .map(
        (r) =>
          `  #/${r.h}${r.v ? `/${r.v}` : ""}  +${r.overflow_px}px  "${r.heading}"`
      )
      .join("\n");

    expect(
      failures,
      `${failures.length}/${total} slides overflow in ${deck}:\n${report}`
    ).toEqual([]);
  });
}
