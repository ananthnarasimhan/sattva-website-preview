# Home Section Differentiation Plan

**Status:** Plan only — no code changes yet. Owner selected **Route B**
on 2026-12-09; the detailed Route B plan is
`home-section-route-b-plan.md`. This document remains the Route A
comparison.
**Scope:** Home page (`site/src/pages/index.astro`) sections only.
**Date:** 9 December 2026

## 1. Problem

Every Home section currently renders on the same white ground with the
same grey supporting text, so sections blur together while scrolling:

| # | Section | Component | Current treatment |
|---|---------|-----------|-------------------|
| 1 | Hero / lead | `home/HomeLead.astro` | Blue module + white media module (already distinct) |
| 2 | Logistics services (4 cells + secondary list) | `home/ServiceGrid.astro` | White/panel checkerboard cells, divider borders |
| 3 | Shortcuts (Locations/Tariffs/Contact) | inline in `pages/index.astro:78` | Plain underlined links, no ground |
| 4 | Captured introduction | inline in `pages/index.astro:92` | Plain paragraph, no ground |
| 5 | Bengaluru announcement + Multi-modal | `home/BengaluruMultimodal.astro` | Plain narrative text + media slots |
| 6 | Sustainability + Our Focus | `home/SustainabilityFocus.astro` | Narrative text; focus items on panel cards |
| 7 | Statistics + Clients | `home/StatsAndProof.astro` | Spec rows + bordered item; no band |
| 8 | Industries we serve + Our footprint | `home/IndustriesFootprint.astro` | Label + gap panels; candidate text list |
| 9 | Allied services + Corporate presentation | `home/AlliedCorporate.astro` | Canvas/panel cards; video-poster gap panel |

Goal: each section recognisable at a glance by ground colour, imagery,
and one restrained motion cue — without hiding the review markers
(`EvidenceText`/`MissingData`) or inventing data/media.

## 2. Constraints found in the current contracts (read first)

These govern what "add colours/images/animations" may mean today:

1. **Colour is frozen to 8 tokens** — `site/src/styles/global.css:14-33`
   (brand blue `#275AA9`, ink, header charcoal `#383847`, canvas white,
   panel `#FBFBFB`, divider, supporting ink, data-required red).
   "No tints, gradients, alpha variants, or extra palette colours."
   DESIGN.md:210,254 (flat modules; hierarchy from blue/white blocks,
   typography, whitespace, divider rules).
2. **Ambient motion is banned** — EXPERIENCE.md:220: "No ambient
   autoplay/counters/parallax; the explicitly requested demo/three-
   header-link illustration is the only scoped motion exception."
   DESIGN.md:198 repeats this. The existing shipping animation
   (`components/animations/`) is the *only* approved motion.
3. **Most Home photography is unresolved** — media renders only via
   `ResponsiveAsset` (`components/media/ResponsiveAsset.astro:89-97`):
   available local records render; everything else shows a white
   gap panel with a `DATA REQUIRED` marker. Clearance inventory in
   `content/assets/assets.ts` / `docs/asset-register.md`.
4. **No animated counters, sliders, logo walls, fictional maps**
   (`pages/index.astro:24-25`, `StatsAndProof.astro`, DESIGN.md:302).
5. **Accessibility floor** — EXPERIENCE.md:216,220-221: reduced motion,
   forced colours, 320px/400% reflow, print must all still work;
   colour never the only carrier of meaning.

### Decision needed: Route A (recommended) vs Route B

- **Route A — differentiate *within* the frozen system.** Alternate
  full-width bands using only existing tokens (white / panel / brand
  blue / header charcoal), stronger typography and spacing rhythm,
  photography only from already-available registered assets, SVG
  motifs instead of missing photos, hover-only transitions. No
  contract amendment needed; ships fastest; keeps the Option C look.
- **Route B — expand the system.** New colours (e.g. a green for
  Sustainability), photographic background sections, scroll-triggered
  animation. Requires amending DESIGN.md frontmatter (`colors:`) and
  the EXPERIENCE.md:220 motion rule, plus contrast testing on image
  overlays. Do this only if Route A still feels too plain after
  review.

This plan details Route A, with Route B items marked **[B]**.

## 3. Colour/band system (Route A)

Introduce semantic band utilities in `global.css` (existing tokens
only, no new hex):

```css
.band            { padding-block: var(--space-8); }       /* full-bleed ground */
.band--canvas    { background: var(--color-canvas); }
.band--panel     { background: var(--color-panel);    border-block: 1px solid var(--color-divider); }
.band--brand     { background: var(--color-brand-blue); color: var(--color-canvas); }
.band--ink       { background: var(--color-header);     color: var(--color-canvas); }
```

Full-bleed requires breaking sections out of the centred content
column (`PreviewLayout` `main.site-main`, `layouts/PreviewLayout.astro:324`):
either a `.band` wrapper with `margin-inline: calc(50% - 50vw)` +
`width: 100vw`, or moving the band ground onto a full-width element
with an inner `--content-max` container. The breakout must not create
horizontal scroll at 320px and must keep the skip-link/focus order.

Universal section-header pattern (all bands, gives rhythm without new
colour): blue bold eyebrow label → H2 → framing sentence in supporting
ink (white/70% on dark bands must be checked — use canvas white at
full opacity on brand/ink bands) → 3px brand-blue rule or divider.

### Proposed band rhythm (top → bottom)

| # | Section | Band | Why it works |
|---|---------|------|--------------|
| 1 | Hero | Existing blue lead + white media pair (`HomeLead.astro:53`) — keep | Already the strongest block; anchors the page |
| 2 | Services | **panel** band, cells become canvas-white cards with divider borders | Inverts today's checkerboard-on-white; grid pops as one object |
| 3 | Shortcuts | **ink (charcoal)** slim band, white links | `--color-header` is currently only used in the masthead; reusing it creates a strong "wayfinding" beat and breaks the white run |
| 4 | Introduction | **canvas** with oversized pull-quote type + left brand-blue rule | Typography-only differentiation, zero asset risk |
| 5 | Bengaluru + Multi-modal | **panel** band; Bengaluru cell gets the real photo (see §4), Multi-modal gets an SVG mode diagram | Two sub-sections split: photo vs diagram |
| 6 | Sustainability + Focus | **canvas**; sustainability gets blue eyebrow + leaf-line SVG motif, focus items become numbered white cards on a panel sub-band | Numbered cards (01–04) differentiate without a green token **[B: green accent]** |
| 7 | Statistics + Clients | **brand blue** band, white oversized numerals, divider columns | Mid-page climax; blue already means "brand/action" in this system. No counter animation (contract) |
| 8 | Industries + Footprint | **panel** band; industry cards white with SVG icons; footprint as candidate index list | Consistent with services band language |
| 9 | Allied + Corporate | **canvas** cards with brand-blue top rule; corporate presentation becomes an **ink** module | Ends the page on the dark note, bookending the shortcuts band |

Net rhythm: blue → panel → ink → white → panel → white → blue →
panel → white/ink. No two adjacent bands share a ground.

## 4. Imagery plan

### Available now (registered `available`, local files) — usable in Phase 2

| Asset | File | Current/planned use |
|-------|------|---------------------|
| `asset-hero-02` | `public/assets/stock/hero-container-terminal.jpg` (1920×1173, CC BY-SA stock) | Already in hero media module (`HomeLead.astro:78`); can enlarge / bleed to module edge. Caption must keep "illustrative stock — not a Sattva facility" |
| `asset-new-icd-01` | `public/assets/originals/asset-new-icd-01.jpg` (1000×646, as-published Sattva photo) | Already slotted in Bengaluru (`BengaluruMultimodal.astro:108`); promote to a larger framed photo within its new panel band |
| `asset-service-cfs-01`, `-icd-01`, `-4pl-01`, `-logistics-parks-01` | `public/assets/stock/{cfs-container-ship,icd-container-terminal,transport-cargo-trucks,parks-warehouse-forklift}.jpg` | Registered for the service cards but **not yet used by the Home `ServiceGrid`** — add as a short image strip at the top of each cell (keep the "illustrative stock" framing once per grid, not per cell, to avoid clutter) |
| `asset-bg-01` + facility originals (`asset-vichoor-01`, `asset-arakkonam-01`, …) | `public/assets/originals/` | Not Home slots today; candidates only if a background-texture phase is approved **[B]** |

### Unresolved (gap panels stay until cleared — `DATA-ASSETS-PERMISSION-GENERAL-IMAGES`)

`asset-multimodal-01`, `asset-sustainability-01`, `asset-focus-background-01`,
`asset-industry-01…04`, `asset-footprint-map-01` (no fictional map),
`asset-allied-agro-card-01`, `asset-allied-it-card-01`,
`asset-video-poster-01` (no Vimeo embed/poster without clearance),
`asset-hero-01/03`. For these, differentiate with **flat inline SVG
motifs** (decorative, `aria-hidden`, brand-blue/ink strokes) drawn
new: container/ship/rail/truck line icons, industry icons
(factory, vehicle, retail, chip), dotted route line for Multi-modal.
SVG keeps the flat Option C language and needs no permission.

Background-image rules if **[B]** photographic backgrounds are approved
later: image is decorative (`ResponsiveAsset decorative` or CSS bg
with `aria-hidden`), text sits on a solid canvas/brand panel (never
raw text on photo), solid fallback colour = band colour, `object-fit`
crop without fixed text-box heights, and stock is never captioned as
a Sattva facility.

## 5. Animation plan

### Phase 1 (no amendment): hover-only micro-transitions

- Service/industry/focus cards: `border-color` transitions to brand
  blue over 150ms; link arrow `→` nudges 4px. Shadows/glow stay banned
  (DESIGN.md:254).
- All wrapped in `@media (prefers-reduced-motion: no-preference)`;
  forced-colours mode unaffected (colours already system-mapped).

### Phase 2 **[B — requires amending EXPERIENCE.md:220]**: one-shot scroll reveal

- Single reusable controller modelled on the existing
  `container-shipping.controller.ts` lifecycle (WAAPI, cancellation,
  visibility handling), but much simpler: `IntersectionObserver`
  adds `.is-revealed` once per band → content translates up 12px +
  fades in over 300ms.
- Progressive enhancement only: hidden state is applied *by JS*
  (add class to `<html>`), so no-JS/print/reduced-motion always show
  content. Never gate content visibility on animation completion.
- Explicitly still excluded: parallax, autoplay loops, animated
  counters (Stats section), carousels. The Multi-modal route line may
  draw itself once (stroke-dashoffset) under the same controller.
- The header/demo shipping animation is unchanged and untouched.

## 6. Phased work slices

| Phase | Work | Files touched | Risk |
|-------|------|---------------|------|
| **0. Decide** | Owner picks Route A or B; if B, amend DESIGN.md `colors:` + EXPERIENCE.md:220 first | `docs/ux-designs/…/DESIGN.md`, `EXPERIENCE.md` | — |
| **1. Bands + type** (Route A core) | Add `.band*` utilities + full-bleed breakout; apply rhythm in §3; section-header pattern (eyebrow/rule); shortcuts become charcoal band; intro pull-quote; stats become blue band with static numerals | `styles/global.css`, `layouts/PreviewLayout.astro` (wrapper only), `pages/index.astro`, `StatsAndProof.astro`, `HomeLead.astro` (eyebrow polish) | Low — CSS/layout only, no content change |
| **2. Photography** | Service-cell image strips from the 4 available stock assets; enlarge hero + Bengaluru photos; every stock image keeps its "illustrative, not a Sattva facility" caption trail | `home/ServiceGrid.astro`, `home/HomeLead.astro`, `home/BengaluruMultimodal.astro`, `content/assets/assets.ts` (only if a record needs a rendition entry) | Low — assets already registered/local |
| **3. SVG motifs** | New flat icon/diagram set for unresolved slots (multimodal diagram, industry icons, sustainability leaf, numbered focus cards) | New `components/home/motifs/*.astro` (or inline SVG), `BengaluruMultimodal.astro`, `IndustriesFootprint.astro`, `SustainabilityFocus.astro`, `AlliedCorporate.astro` | Low — decorative only |
| **4. Motion** | Hover transitions (Phase 1 above); **[B]** scroll-reveal controller + reduced-motion/no-JS fallbacks | New `components/motion/reveal.ts` + inline script, `global.css`, each home component (add reveal classes) | Medium — needs the §5 guardrails + browser checks |
| **5. Verify** | `npm run verify` (astro check + build); manual matrix: 320/768/1440px, keyboard-only, reduced-motion, forced colours, print; confirm markers still render on dark bands (white backing rule, DESIGN.md:219/274) | — | — |

Each phase is independently shippable and revertible; Phase 1 alone
solves most of the "all-white blur" problem.

## 7. Open questions for the owner

1. Route A (existing 8 colours, flat) or Route B (new colours +
   photographic backgrounds + scroll motion)?
2. Service-cell stock photos: acceptable with the "illustrative stock"
   caption, or wait for approved Sattva photography?
3. Statistics band in brand blue — strong, but the figures are
   snapshot-preview; keep the existing on-page qualifier wording?
4. Corporate presentation: keep the gap panel, or is clearance for the
   existing Vimeo poster/embed being pursued (`asset-video-poster-01`)?
