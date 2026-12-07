# Website improvement plan — implementation evidence

**Plan:** [`docs/website-improvement-plan.md`](../website-improvement-plan.md)  
**Implemented:** 2026-12-06  
**Scope:** Phase 1 (Home + preview metadata), Phase 2 (Tariffs navigation + Review HTML), Phase 3 (hero media + design/asset notes).

This record separates **source/build evidence** from browser, accessibility and deployment checks. A passing build is not a browser or accessibility sign-off.

## Phase 1 — Home and preview metadata

- Home DOM order is now: hero → four-service grid (CFS → ICD → 4PL → Parks) → compact Locations / Tariffs / Contact shortcuts → captured introduction → remaining captured sections.
- `Explore services` remains the primary hero action. The adjacent hero `View tariffs` link was removed; Tariffs now appears once in the compact shortcut row.
- The Bengaluru announcement’s repeated paragraph renders once. The duplicate opening-status claim is suppressed only because it is identical sourced text; the distinct place-spelling claim and the Bengaluru identity field still render. The multi-modal road-rail claim is also the final sentence of its description, so that sentence now renders once (the claim is shown only when it is not already contained in the description).
- The Bengaluru image slot now shows a truthful “as published on the current website” caption because `asset-new-icd-01` is available. The “No image is shown…” caption remains only for genuinely unavailable media.
- Footprint wording now says the names are “locations listed in the captured source”, not a claim that every site is currently operating.
- The pitch deck (`site/public/pitch-deck/index.html`) and its source copy (`docs/pitch-deck/index.html`) now both carry `<meta name="robots" content="noindex, nofollow">` and the exact 63-character preview banner text. The two files are byte-identical (SHA-256 `36fdc67ffa77349969118503553e0ebf843e1004ecf230300e1e1793f7f70741`).
- Every built HTML page (31 Astro pages + deck = 32 files) was scanned: all have the robots directive and banner text.

## Phase 2 — Tariffs and Review

### Tariffs

- Added a no-JavaScript “On this page” list with 7 links to the existing location group headings.
- The built page still contains all 7 groups and all 13 tariff records, the date/applicability caveats and the original-source-link behaviour.
- Every jump link target exists; the site-wide same-page fragment scan found 0 broken fragments.

### Review HTML

Measurements were taken from `site/dist/review/index.html` before the Review change and after it, both at the root base. The current tree also contains a separately authored animation enhancement, so the absolute “after” number reflects the whole current page, not only the Review edit.

| Measure | Before | After | Change |
| --- | ---: | ---: | ---: |
| Raw HTML bytes | 1,141,634 | 660,624 | −481,010 (−42.1%) |
| Gzip bytes (level 9) | 65,598 | 50,934 | −14,664 (−22.4%) |
| Article/issue IDs | 255 unique | 255 unique | unchanged |
| Issue anchor links | 1,476 (255 unique targets) | 255 (255 unique targets) | no repeated index lists |
| Links to missing issue targets | 0 | 0 | unchanged |
| Issues never linked from an index | 0 | 0 | unchanged |

What changed:

- The Review component’s stylesheet is now global (`.review-*` selectors only), removing thousands of repeated Astro scope attributes from the 255-entry list. No visual rule was removed.
- The redundant “by status” and “by affected route” index lists were replaced by one compact domain index. Every issue ID still links into the authoritative complete list, and each issue entry still carries its status, source references, affected routes, field paths and resolution note.
- Every point-of-use `/review/#<issueId>` reference in the built site was checked: 30 distinct targets, all present in the register.

## Phase 3 — Hero media and design records

- Home hero (`asset-hero-02`) now serves five local resized renditions with `srcset` and `sizes`; the original 782,414-byte JPEG is no longer the transferred size.
- `width`/`height` are present on the `<img>`, so the media slot reserves space. The hero uses `loading="eager"` + `fetchpriority="high"`; all other images remain `loading="lazy"`.
- Renditions: 480 px 28,549 B · 768 px 73,130 B · 1024 px 133,729 B · 1280 px 210,327 B · 1600 px 329,648 B (1600 px is the fallback).
- Illustrative-stock labelling, Wikimedia attribution and CC BY-SA 4.0 licence text are unchanged. The derivative resize-only change is recorded in the hero record’s `sourceRefs` and in `docs/asset-register.md` §12.
- `DESIGN.md` and `EXPERIENCE.md` now record the owner-directed, preview-only use of the published logo and clearly labelled illustrative photography, explicitly not blanket reuse/brand approval. The corresponding issues stay open.

Selections implied by the emitted `srcset`/`sizes` (not browser-verified):

| Context | Requested width | Rendition selected | Bytes vs old 782,414 B |
| --- | ---: | ---: | ---: |
| 360 px viewport, DPR 1 (`sizes` 100vw) | 360 px | 480 px | 28,549 B (−96.3%) |
| 390 px viewport, DPR 2 (`sizes` 100vw) | 780 px | 1024 px | 133,729 B (−82.9%) |
| 1440 px viewport, DPR 1 (`sizes` 37vw) | 533 px | 768 px | 73,130 B (−90.7%) |
| 1440 px viewport, DPR 2 (`sizes` 37vw) | 1,066 px | 1280 px | 210,327 B (−73.1%) |

These are arithmetic selections from the markup, not cold-cache browser measurements.

## Verification run

| Check | Result |
| --- | --- |
| `npm run verify` in `site/` (root base) | 0 errors, 0 warnings, 0 hints; 31 Astro pages built |
| `ASTRO_BASE=/preview-fixture/ npm run verify` | 0 errors, 0 warnings, 0 hints; 31 Astro pages built |
| Preview metadata on every built HTML page | 32/32 have both robots directives and the banner |
| Base-aware internal links/assets | Shortcuts and hero `src`/`srcset` all prefixed with `/preview-fixture/` in the fixture build |
| Broken same-page fragments (all pages) | 0 |
| Review issue IDs / point-of-use targets | 255 issue IDs; 30/30 point-of-use targets resolve |
| Tariff jump links | 7/7 resolve to existing group IDs; 13 records remain |

## Browser checks (2026-12-06)

Browser review was approved and run against the local root-base build using the system Google Chrome (headless, Playwright) with a local static server. This section is Chrome only; the cross-browser and axe runs follow.

| Check | Result |
| --- | --- |
| Scripted checks at 320/390/768/1024/1440 px | 25/25 passed |
| Page-level horizontal overflow, all 32 built HTML files at 320 and 390 px | 64/64 page/width combinations pass after fix |
| Navigation breakpoint | Mobile “Menu” disclosure at 320/390/768; desktop nav at 1024/1440 |
| Hero load | `loading="eager"`, `fetchpriority="high"`, 5-item `srcset`, dimensions present, image complete |
| Hero rendition selection | 480 px below 1024 wide, 768 px at 1440 DPR1, 1024 px at 390 DPR2, 1280 px at 1440 DPR2 |
| Hero transfer (local, `transferSize`) | 28,849 B (480), 73,430 B (768), 134,029 B (1024), 210,627 B (1280) |
| Keyboard | First Tab stop is “Skip to main content”; 14 home Tab stops all show a visible outline/shadow |
| No JavaScript | Home H1/services/shortcuts/intro render; all 7 Tariff jump links resolve and move to the target; Review keeps 255 issue entries with 298 anchor links and 0 broken targets |
| Print | Preview banner remains `display:block` and visible; Home print PDF generated |
| Deck | Loads 200 with `noindex, nofollow` and the preview banner; 11 slides |

**Issue found and fixed.** Review’s long field-path values (for example `logistics.homeDescriptions.cfs.claims.bondedWarehousingOnPremises`) forced the single-column `.spec-rows` grid track to their full unbroken width, producing a 700 px document at a 320 px viewport. Adding `grid-template-columns: minmax(0, 1fr)` to the shared `.spec-rows > div` base rule keeps the track at container width so `overflow-wrap` can break the paths. After the fix, all 32 built pages pass 320/390 px reflow.

The shared build used for these checks also contained the separate shipping-animation work. That animation is verified separately in its own handoff and spec; these checks cover the website improvements.

## Cross-browser and automated accessibility (2026-12-06)

Firefox 1572 and WebKit 2388 (Playwright builds) were run against the same local build at 320 and 1440 px.

| Check | Firefox | WebKit |
| --- | --- | --- |
| Home renders at 320 px, one H1, 3 shortcuts, hero loaded, no overflow | pass | pass |
| Home renders at 1440 px with desktop nav and loaded hero | pass | pass |
| Allowlisted header navigation lands normally | pass | pass |
| Review reflows at 320 px with 255 entries | pass | pass |
| Valid demo keeps the exact unsent message and starts the illustration | pass (`playing`) | pass (`playing`) |
| Deck loads with `noindex` and banner | pass | pass |
| No uncaught page errors | pass | pass |

Result: **14/14** cross-browser checks passed. In Firefox and WebKit the header navigation still landed at `/logistics/` with feedback state `idle`; those engines did not expose a running native cross-document transition in this headless run, so ordinary navigation was used as intended.

Axe-core 4.11.0 was run on Home, Tariffs, Review, Request quote and the deck at 390 and 1440 px, with the WCAG 2.0/2.1/2.2 A/AA and best-practice rule sets.

- First run: **one moderate `region` finding on all 10 runs** — the preview banner sat outside any landmark.
- Fix: the banner now sits inside the existing `<header class="site-header">` banner landmark; the deck’s banner is wrapped in a labelled `<aside>` so its full-bleed layout is unchanged.
- Re-run: **0 violations across 10 page/width runs.**

This is automated rule checking, not a screen-reader or manual accessibility audit.

## Deployment (2026-12-06)

- Commit `b44018a` (this work) was pushed to `main`; GitHub Actions run `47684613814` passed both the validate and deploy jobs.
- The animation owner’s centred-overlay follow-up `2ccd15a` was then pushed; Pages run `47723511617` passed validation and deployment.
- The landmark fix and this verification record were committed as `aa3e45b`; Pages run `47724185900` passed validation and deployment.
- Live preview: <https://ananthnarasimhan.github.io/sattva-website-preview/> (`last-modified` 2026-12-06 18:20:47 GMT at the earlier check).
- Live smoke checks: Home returns 200 with five base-prefixed hero renditions; shortcuts are `/locations/`, `/tariffs/`, `/contact/` under the repository base; the Home main content has exactly one Tariffs link (the shortcut). The hero selected the 480 px rendition at 320 and 390 px and 768 px at 1440 px, with `loading="eager"` and `fetchpriority="high"`.
- Live Review at 320 px: 255 issue entries, 0 broken anchors, no page-level horizontal overflow. Live Tariffs: 7 jump links, 0 broken targets. Live deck: 200, `noindex, nofollow`, preview banner.
- Live after `aa3e45b`: the banner is inside `header.site-header`; the deck banner is inside `aside[aria-label="Preview notice"]`; axe-core reports 0 violations on the same five routes at 390/1440 px; the valid demo shows the exact message, plays a fixed centred overlay and reaches `completed`; an eligible mobile header link lands on `/logistics/` and plays the feedback.
- The preceding animation commits `da4583b` and `2ccd15a` were already deployed. The interaction results for that feature are recorded in [`ANIMATION_HANDOFF.md`](../../ANIMATION_HANDOFF.md) and its implementation spec.

## Not checked (and therefore not claimed)

- Screen-reader behaviour and physical-device readability. Axe is automated rule checking only.
- Real-device cold-cache transfer; the byte figures above are local resource-timing measurements, not a network benchmark.
- Frame-by-frame rendering of native cross-document transitions. The checks confirm that eligible navigation lands and the feedback state runs; they do not certify every transition frame in every engine.

The separate animation work is now committed; it was not modified by the website-improvement implementation, and its own records cover its verification.
