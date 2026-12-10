# Home Section Differentiation — Route B Plan

**Status:** Plan only — no code changes yet. Owner selected Route B on
2026-12-09 (see companion `home-section-differentiation-plan.md` §2 for
Route A, which this plan supersedes for Home).
**Scope:** Home page (`site/src/pages/index.astro`) first; other pages
inherit tokens/utilities only after Home review.
**Date:** 9 December 2026

## 1. Goal

Differentiate every Home section at a glance using three levers that
the current Option C contract forbids — which is why Phase 0 amends
the contract first:

1. **New colours** beyond the frozen eight tokens.
2. **Photographic backgrounds** (full-bleed image + scrim + solid text panel).
3. **Scroll animation** (one-shot reveals, line-draws, image settle).

Truthfulness rules do **not** relax under Route B: sourced copy still
renders via `EvidenceText`, unresolved fields still show
`MissingData` markers at point of use, stock photography is still
labelled "illustrative — not a Sattva facility" (DESIGN.md preview
media exception), and no section may invent data, a map, counters as
live proof, or a fake video.

## 2. Phase 0 — Contract amendments (before any code)

Route B is not implementable until these are amended and dated.
Owner sign-off required on the palette in §3 and motion scope in §5.

| Document | Location | Current rule | Amendment |
|----------|----------|--------------|-----------|
| DESIGN.md | frontmatter `colors:` (lines 26–34) | Exactly 8 colours | Add Route B tokens (§3); update `updated:` date and `palette_status` |
| DESIGN.md | §Brand & Style, user-requested exception (line 198) | Shipping illustration "does not authorise ambient motion… extra colours" | Add second dated exception for Route B Home differentiation; keep shipping-animation limits unchanged |
| DESIGN.md | §Colors (lines 210, 221, 223) | "Use exactly the eight… Do not create hex variants, gradients, tinted/alpha surfaces" | Replace with token table + permitted scrims/gradients (§3 rules); keep contrast targets ≥4.5:1 normal, ≥3:1 large/UI |
| DESIGN.md | §Elevation & Depth (line 254) | "Flat modules; no shadows, glow, blur, parallax…" | Permit photo scrims and the §5 reveal motion; keep shadows/glow/blur banned; parallax remains excluded unless separately approved (§5) |
| DESIGN.md | §Layout (line 245) + EXPERIENCE.md Responsive (line 225) | Service grid "twelve tracks: CFS 7, ICD 5, 4PL 5, Parks 7" | Already stale — code was symmetrised to equal 2×2 (9 Dec 2026). Record that decision here so contracts and code agree again |
| EXPERIENCE.md | Accessibility Floor (line 220) | "No ambient autoplay/counters/parallax; [shipping illustration] is the only scoped motion exception" | Add Route B scroll-reveal exception scoped to Home sections, with the §5 guardrails; counters/parallax/autoplay stay banned unless the owner explicitly lifts them (§5.3) |
| EXPERIENCE.md | Accessibility Floor (line 217) | "Visual contrast uses DESIGN.md's approved pairings" | Point at the new Route B pairing table (§3); forced-colours/no-CSS behaviour unchanged |
| DESIGN.md | `.decision-log.md` (referenced line 20) | — | Add dated Route B decision entry: who chose it, palette, motion scope, Home-only first |
| `site/src/styles/global.css` | Header comment + `:root` (lines 1–33) | "exactly the eight DESIGN colours… No tints, gradients, alpha variants" | Mirror the amended token set and scrim rules; this comment is the implementation-side copy of the contract |

Exit criteria for Phase 0: amended DESIGN.md + EXPERIENCE.md +
decision-log entry committed; every new token has a calculated
contrast pair in the palette-evidence style of `.working/palette-evidence.md`.

## 3. New colour tokens (proposed — verify before adopting)

Only tokens with a defined job. Ratios below are *calculated*
(white text on token), not browser certification — Phase 0 verifies
each pairing actually used, including over-photo scrims.

| Token (proposed) | Value | Job | Contrast check |
|------------------|-------|-----|----------------|
| `brand-blue-deep` | `#1B3A66` | Hero/intro dark band, photo scrim base | White on it ≈ 11.4:1 ✅ |
| `photo-ink` | `#14213A` | Scrim/solid overlay colour (alpha permitted only for scrims) | White ≈ 16.1:1 ✅ |
| `brand-blue-bright` | `#2F6FD0` | Accents, eyebrow labels, chart/diagram strokes on dark | White ≈ 4.9:1 ✅ (normal text min.) |
| `sustain-green` | `#1E7A4C` | Sustainability band ground + accents | White ≈ 5.3:1 ✅ |
| `sustain-green-deep` | `#14532D` | Sustainability gradient end / footer-ward bands | White ≈ 9.1:1 ✅ |
| `accent-amber` | `#C77400` | Statistics numerals, small graphic accents only | White ≈ 3.5:1 — **large text/graphics only**, never body copy |
| `sand` | `#F5F1E8` | Warm neutral band (intro, allied) replacing stark panel white | Ink on it ≈ 13.4:1 ✅ |

Scrim/gradient rules (the only gradients allowed):

- Linear scrim only, photo edge → text edge, e.g.
  `linear-gradient(90deg, rgba(20,33,58,.90), rgba(20,33,58,.55) 55%, rgba(20,33,58,.25))`.
- Text never sits directly on the photograph: solid scrim panel or
  ≥ the scrims above, and body text starts where scrim alpha ≥ .75 —
  verified against the actual image region used, per section.
- Print/forced-colours: backgrounds drop, bands fall back to solid
  `brand-blue-deep`/`sustain-green-deep` or canvas with ink text;
  `MissingData` keeps its white backing on every ground (DESIGN.md:274).
- `data-required` red stays reserved for unresolved-data/error ink —
  never a section accent.

## 4. Photographic background system

No new asset pipeline: backgrounds render through the existing
registry. `ResponsiveAsset({ assetId, decorative? })`
(`site/src/contracts/components.ts:52`) is frozen, so a photo band is
a wrapper section containing an absolutely-positioned
`ResponsiveAsset decorative` `<img>` (cropped by CSS `object-fit:
cover`), a scrim layer, and the text content — no interface change.

### Available assets usable as backgrounds/cards today

| Asset | File | Provenance honesty |
|-------|------|--------------------|
| `asset-hero-02` | `public/assets/stock/hero-container-terminal.jpg` 1920×1173 | CC BY-SA **stock** — caption chip "Illustrative stock — not a Sattva facility" stays on the band |
| `asset-new-icd-01` | `public/assets/originals/asset-new-icd-01.jpg` 1000×646 | As-published Sattva Bengaluru announcement photo |
| `asset-service-cfs-01` / `-icd-01` / `-4pl-01` / `-logistics-parks-01` | `public/assets/stock/*.jpg` | CC stock — card headers in Services; one framing line per grid |
| `asset-bg-01` | `public/assets/originals/asset-bg-01.jpg` 1600×900 | As-published section background on source site; subject unidentified — usable only as unidentified decorative texture, never captioned as a named facility |
| `asset-bg-04` | `public/assets/originals/asset-bg-04.jpg` 1600×900 | Same status as `asset-bg-01` (4PL page background) |

### Unresolved — gap panels remain until cleared

`asset-sustainability-01`, `asset-multimodal-01`, `asset-industry-01…04`,
`asset-footprint-map-01`, `asset-allied-agro-card-01`,
`asset-allied-it-card-01`, `asset-video-poster-01` (all
`DATA-ASSETS-PERMISSION-GENERAL-IMAGES` / video-artwork issues in
`content/assets/assets.ts`). Route B does not weaken this: an
unresolved slot inside a coloured band still renders its white gap
panel + marker. Where a section has no cleared photo (§6), it uses
colour + SVG motif instead of a borrowed image.

Performance rules: generate responsive renditions for stock service
photos (as already done for the hero: 480/768/1024/1600w, q78,
registered in `components/media/responsive-sources.ts`); hero band
image eager/high-priority, all below-fold backgrounds lazy; reserved
dimensions to avoid layout shift; target ≤ ~200KB per background
rendition at desktop width.

## 5. Scroll animation system

### 5.1 Primitives (the whole toolkit)

| Primitive | Used for | Mechanics |
|-----------|----------|-----------|
| Reveal (fade + 12px rise, 300ms, once) | Every section header/body | `IntersectionObserver`, threshold ~0.15, unobserve after firing |
| Stagger | Service cells, focus items, industry cards | Same reveal, ≤80ms delay steps, capped |
| Line-draw | Multi-modal route diagram, footprint schematic | SVG `stroke-dashoffset` transition, fired once on reveal |
| Image settle | Photo bands only | `transform: scale(1.06 → 1)` 600ms on reveal; `overflow:hidden` wrapper |
| Hover settle | Cards/links | Border to bright blue, image `scale(1.03)`, 150ms — no shadow/glow |

### 5.2 Guardrails (non-negotiable, written into EXPERIENCE.md)

- **Progressive enhancement:** the hidden pre-reveal state is applied
  only after JS adds a class to `<html>`; no-JS, print, and
  reduced-motion users always see final content. Content is never
  gated on animation completion.
- `@media (prefers-reduced-motion: reduce)`: no transitions, no
  transforms, final state immediately; also honoured if the OS
  setting changes mid-page (matchMedia listener cancels pending work).
- One controller, modelled on `container-shipping.controller.ts`
  lifecycle (cancellation, visibility handling, disposal) — no new
  dependencies, no scroll listeners per section, transform/opacity
  only (line-draw dashoffset excepted).
- Sticky header (`global.css` `scroll-padding-top`) must not obscure
  revealed/focused targets; focus order and visible focus unchanged.
- The existing shipping animation (header/demo) is untouched.

### 5.3 Explicitly still excluded under Route B

- **Parallax** — motion-sickness and perf risk; revisit only as a
  separate decision.
- **Autoplay loops / ken-burns** on photo bands.
- **Animated counters** on Statistics — values are snapshot-preview
  figures (`StatsAndProof.astro`); counting up implies live data.
  *If* the owner insists: animate once to the exact sourced value,
  final value as `aria-label`, reduced-motion = final value instantly,
  no invented suffixes. Default in this plan: static numerals.
- Carousels/sliders, logo walls, fictional maps (footprint schematic
  in §6 must be labelled schematic, or not built).

## 6. Per-section design (Home, top → bottom)

| # | Section | Colour / photo background | Animation cue |
|---|---------|---------------------------|---------------|
| 1 | Hero (`HomeLead.astro`) | Full-bleed `asset-hero-02` + `photo-ink` scrim gradient; white headline; stock caption chip bottom-right; CTAs on solid `brand-blue` | Image settle + headline reveal on load |
| 2 | Services (`ServiceGrid.astro`) | `sand` band; each cell gets its stock photo header (`asset-service-*`), white body, bright-blue rule | Staggered cell reveal; photo hover settle |
| 3 | Shortcuts (`pages/index.astro:78`) | `brand-blue-deep` band, three large white tiles w/ SVG icons (pin, tariff doc, contact) linking existing routes | Tile reveal |
| 4 | Introduction (`pages/index.astro:92`) | `sand` continued or canvas; oversized ink pull-quote, amber rule (graphic only) | Reveal |
| 5a | Bengaluru (`BengaluruMultimodal.astro`) | Photo band: `asset-new-icd-01` right/full-bleed + white solid text card; as-published caption kept | Image settle + card reveal |
| 5b | Multi-modal | `photo-ink` band; flat SVG port→rail→road diagram on scrim; `asset-multimodal-01` gap panel stays slotted until cleared | **Line-draw** on scroll |
| 6 | Sustainability + Focus (`SustainabilityFocus.astro`) | `sustain-green → sustain-green-deep` gradient band, white text; focus items as translucent-white cards (**alpha surfaces for cards need the §2 amendment** — fallback: solid deep-green cards); photo only if `asset-sustainability-01` clears | Stagger reveal |
| 7 | Statistics (`StatsAndProof.astro`) | `brand-blue-deep → photo-ink` gradient band; oversized white numerals, amber only as rules/dividers; snapshot qualifier stays visible on-band | Reveal; **no count-up by default (§5.3)** |
| 8 | Industries + Footprint (`IndustriesFootprint.astro`) | `sand` band; industry cards get colour top-bars + SVG icons (photos unresolved); footprint: candidate index list + optional schematic dot diagram labelled "Schematic — not a map" **[owner decision, §8]** | Stagger; line-draw if schematic approved |
| 9 | Allied + Corporate (`AlliedCorporate.astro`) | Canvas→`brand-blue-deep` closing band; agro/IT cards colour-headed (photos unresolved); corporate module: `asset-bg-04` decorative bg + scrim, video-poster gap panel retained inside — **no fake play button, no Vimeo embed** until cleared | Reveal |

## 7. Implementation phases

| Phase | Work | Files | Depends on |
|-------|------|-------|------------|
| **0** | Contract amendments in §2 + contrast verification of every §3 pairing actually used | `DESIGN.md`, `EXPERIENCE.md`, `.decision-log.md`, `global.css` comment | Owner sign-off on §3 palette |
| **1** | Tokens + primitives: new `:root` tokens; `.band*`, `.photo-band`, `.scrim*` utilities; full-bleed breakout for bands; reveal CSS (inert without JS class) | `styles/global.css`, `layouts/PreviewLayout.astro` (wrapper only) | Phase 0 |
| **2** | Pilot: Hero photo band + Statistics band (highest impact, assets already cleared) | `home/HomeLead.astro`, `home/StatsAndProof.astro` | Phase 1 |
| **3** | Services photo cards (+ stock renditions), Shortcuts band, Intro | `home/ServiceGrid.astro`, `pages/index.astro`, `components/media/responsive-sources.ts` (+ generated renditions) | Phase 1; renditions per §4 |
| **4** | Bengaluru photo band, Multi-modal ink band + SVG line diagram, Sustainability green band | `home/BengaluruMultimodal.astro`, `home/SustainabilityFocus.astro` | Phase 2 pattern proven |
| **5** | Industries/Footprint, Allied/Corporate closing band | `home/IndustriesFootprint.astro`, `home/AlliedCorporate.astro` | Phase 4 |
| **6** | Scroll-reveal controller rollout (can land per-section inside Phases 2–5) | New `components/motion/reveal.ts` + small inline bootstrap, per-component `data-reveal` attrs | Phase 0 motion amendment |
| **7** | Verification + records | `npm run verify`; browser matrix below; update `docs/asset-register.md` for renditions/background uses | All |

Verification matrix (per EXPERIENCE.md:229, extended for Route B):
320/360/768/1024/1440px · keyboard-only tab through every band ·
reduced-motion (static final state, no hidden content) · no-JS ·
forced-colours · print (solid fallbacks, markers visible) · 200% zoom ·
contrast spot-checks over each photo scrim at its worst region ·
axe (0 violations target) · root + `/preview-fixture/` builds.

## 8. Open decisions for the owner

1. Approve the §3 palette, or adjust values (Phase 0 cannot start
   without this)?
2. Count-up on Statistics: excluded by default (§5.3) — confirm, or lift?
3. Footprint schematic diagram: build a labelled "not a map" schematic,
   or keep the candidate text list only?
4. Sustainability band: pursue clearance for `asset-sustainability-01`
   photography, or ship colour+SVG only?
5. Corporate presentation: pursue Vimeo poster clearance
   (`asset-video-poster-01`), or keep the gap panel in the new band?
6. Roll Route B tokens to other pages after Home, or keep Home-only?

## 9. Risks

- **Contrast drift over photos** — mitigated by scrim rules + per-section
  worst-region checks (§7); a failed check blocks that section, not the phase.
- **Stock-as-proof misreading** — mitigated by caption chips and the
  existing preview-media exception wording; never call stock a Sattva site.
- **Motion sensitivity/perf** — mitigated by §5.2; one reused controller,
  transform/opacity only.
- **Contract/code drift** — Phase 0 exists precisely because the last
  change (equal service columns) already diverged from DESIGN.md:245;
  each phase updates contract notes in the same commit as code.
