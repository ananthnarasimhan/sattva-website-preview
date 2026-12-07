# Sattva website preview — improvement plan

**Status:** Implemented in source and build on 2026-12-06; browser checks completed 2026-12-06 in Chrome at 320/390/768/1024/1440 px, cross-browser checks in Firefox and WebKit, and automated axe checks at 390/1440 px; deployed to GitHub Pages and smoke-checked 2026-12-06. Evidence: [`docs/qa/website-improvement-evidence.md`](qa/website-improvement-evidence.md).
**Goal:** Make the preview easier to scan, navigate, and load without changing the selected Option C design or presenting captured content as current business fact.

## Audit baseline

- `npm run verify` passed with no warnings or errors. The 31 Astro pages and the standalone pitch deck returned HTTP 200 on GitHub Pages; an unknown path returned the expected preview 404. The local build had no broken internal links or anchors.
- The pitch deck was the only published page missing `noindex, nofollow`. Home repeated the Bengaluru announcement and showed an image with a caption saying no image was shown. The Home hero uses a single 782 KB JPEG with lazy loading. The deployed Review page was about 1.15 MB of uncompressed HTML.
- The audit covered source, static output, and deployed HTTP responses. Rendered browser, accessibility, and load behavior were not verified.

## Phase 1 — Fix the homepage and preview metadata

- [x] **Prioritize visitor tasks on Home.** Put the four-service grid directly after the hero, ahead of the captured introduction. Add a compact set of shortcuts to Locations, Tariffs, and Contact. Keep “Explore services” as the primary hero action and avoid repeating the same tariff link in adjacent sections; keep the local-only demo clearly labelled.
- [x] **Remove duplicate and contradictory copy.** In the Bengaluru and multi-modal sections, show repeated sourced text once. Keep distinct facts and all unresolved markers beside the fields they qualify. Show a truthful caption for the Bengaluru image when it is available, and show missing-media wording only when the asset is unavailable. Prefer “locations listed in the captured source” over wording that implies all listed sites are currently operating.
- [x] **Bring the pitch deck under the same indexing policy.** Add `<meta name="robots" content="noindex, nofollow">` to the published deck and keep the matching source copy in sync. Keep the existing preview banner. The directive discourages indexing; it does not restrict access to a public preview.

**Likely files:** [`site/src/pages/index.astro`](../site/src/pages/index.astro), [`site/src/components/home/`](../site/src/components/home/), [`site/public/pitch-deck/index.html`](../site/public/pitch-deck/index.html), [`docs/pitch-deck/index.html`](pitch-deck/index.html).

**Done when:** All four services appear immediately after the hero in CFS → ICD → 4PL → Parks order, and all shortcuts point to existing routes. Duplicate passages are gone, captions match the rendered media state, and every built HTML page has the preview banner and both robots directives.

## Phase 2 — Improve navigation on Tariffs and Review

- [x] **Tariffs:** Add an “On this page” list linking to the existing location sections. Keep all 13 source records, date and applicability caveats, and deliberate original-source links. The jump list must work without JavaScript.
- [x] **Review:** Keep one complete issue list as the authoritative source. Replace redundant full-detail indexes with compact links to the existing issue entries. Before and after the change, capture raw and compressed HTML sizes and compare the issue and backlink inventories.

**Likely files:** [`site/src/pages/tariffs/index.astro`](../site/src/pages/tariffs/index.astro), [`site/src/components/review/ReviewRegister.astro`](../site/src/components/review/ReviewRegister.astro).

**Done when:** Every tariff jump reaches its labelled location group, Review ships less HTML, and existing issue IDs and point-of-use backlinks still work in both directions. No issue requires JavaScript to find.

## Phase 3 — Optimize media and reconcile the design spec

- [x] **Optimize the Home hero first.** Serve local responsive renditions with `srcset` and `sizes`, retain dimensions to reserve layout space, and let the hero load eagerly. Keep below-the-fold images lazy. Compare the selected image and transferred bytes on narrow and wide screens with a cold cache; do not treat file size alone as proof of faster rendering.
- [x] **Preserve image provenance.** Keep the stock image visibly labelled as illustrative and not a Sattva facility. Retain attribution and licence information, including derivative notices where required. Swap in original Sattva photography only after reuse rights and the depicted subject are confirmed.
- [x] **Record what changed.** Reconcile `DESIGN.md` and `EXPERIENCE.md` with the owner-directed preview use of the published logo and clearly labelled illustrative photography. Record the specific exceptions with the [asset register](asset-register.md); do not treat preview use as blanket asset approval.

**Likely files:** [`HomeLead.astro`](../site/src/components/home/HomeLead.astro), the [shared media renderer](../site/src/components/media/ResponsiveAsset.astro), the [asset registry](../site/src/content/assets/), and the [Option C design contracts](ux-designs/ux-sattva-2026-12-05/).

**Done when:** Mobile loads a smaller rendition than the old 782 KB JPEG, the desktop image is still legible, the media slot remains stable during load, and image credits and approval gaps are documented. Keep shared component interfaces intact.

## Verification and release

- [x] Run `npm run verify` in `site/`. Verify the root and `/preview-fixture/` builds: 31 Astro pages plus the deck, preview metadata on every page, and base-aware internal links and assets with no broken fragments.
- [x] Browser review was approved. Checked Home, Tariffs, Review, and the deck in Chrome at 320, 390, 768, 1024 and 1440 px, including 320px reflow, the 1024px navigation breakpoint, keyboard focus and target navigation, no-JavaScript anchor journeys, print readability, and hero image loading. All 32 built HTML pages were also checked for 320/390px horizontal overflow. Review's long field paths exposed a narrow-screen overflow, fixed with a constrained `.spec-rows` column. Firefox and WebKit then passed 14/14 rendering, navigation, Review reflow, demo and deck checks at 320/1440 px, and axe-core 4.11.0 found 0 violations on five key routes at 390/1440 px after moving the preview banner into a landmark. Results and limitations are recorded in the evidence file. This is not a screen-reader or manual accessibility sign-off.
- [x] Deployed with authorisation and smoke-checked the changed public routes. The `Pages` workflow for commit `b44018a` passed validation and deployment; the live Home, Tariffs, Review and deck were checked, including the deck metadata, base-aware hero renditions and preview 404. Actual shipped state is recorded in the evidence file.

**Out of scope:** A rebrand, shipping animation, live tracking or quote submission, new business claims, or changes to repository visibility. Keep the eight Option C colours, system typography, existing route IDs, and visible review markers.
