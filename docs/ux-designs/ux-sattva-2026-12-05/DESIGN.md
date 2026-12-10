---
name: Sattva Logistics Preview
description: Option C blue-and-white modular visual contract for a static review preview.
status: review-ready
updated: 2026-12-09
visual_direction: selected-option-c
user_selection: option-c
validation_status: not-run
sources:
  - ../../../stories.md
  - ../../../sattva-website-content.md
  - ../../../action_tobe_performed_final.md
  - ../../../action_tobe_performed.md
  - ../../architecture.md
  - ../../../site/src/contracts/components.ts
  - ../../../site/src/config/routes.ts
  - ../../../site/src/lib/base-path.ts
  - .working/source-extract.md
  - .working/palette-evidence.md
decision_log: .decision-log.md
experience_contract: EXPERIENCE.md
selected_home_reference: mockups/home-option-c.html
discovery_provenance: .working/directions.html#option-c
palette_status: source-observed-user-requested-retention
data_required_color_status: earlier-functional-requirement-not-source-brand-color
colors:
  brand-blue: '#275AA9'
  ink: '#272627'
  header: '#383847'
  canvas: '#FFFFFF'
  panel: '#FBFBFB'
  divider: '#EEEEEE'
  supporting-ink: '#4C4C58'
  data-required: '#B91C1C'
  brand-blue-deep: '#1B3A66'
  photo-ink: '#14213A'
  brand-blue-bright: '#2F6FD0'
  sustain-green: '#1E7A4C'
  sustain-green-deep: '#14532D'
  accent-amber: '#C77400'
  sand: '#F5F1E8'
typography:
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif'
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  display:
    fontSize: clamp(2.25rem, 4.8vw, 4.25rem)
    fontWeight: '700'
    lineHeight: '1.12'
    letterSpacing: -0.035em
  page-title:
    fontSize: clamp(2rem, 3.5vw, 3.25rem)
    fontWeight: '700'
    lineHeight: '1.18'
    letterSpacing: -0.025em
  section-title:
    fontSize: clamp(1.5rem, 2.7vw, 2.25rem)
    fontWeight: '700'
    lineHeight: '1.25'
    letterSpacing: -0.02em
  item-title:
    fontSize: 1.25rem
    fontWeight: '700'
    lineHeight: '1.35'
  lead:
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.6'
  label:
    fontSize: 1rem
    fontWeight: '700'
    lineHeight: '1.5'
  small:
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: '1.6'
rounded:
  none: 0px
  sm: 2px
  md: 4px
spacing:
  '1': 0.25rem
  '2': 0.5rem
  '3': 0.75rem
  '4': 1rem
  '5': 1.5rem
  '6': 2rem
  '7': 2.5rem
  '8': 3rem
  '9': 4rem
  margin-mobile: 1rem
  margin-medium: 1.5rem
  margin-wide: 2rem
  gutter: 1.5rem
  section-mobile: 2rem
  section-wide: 4rem
layout:
  content-max: 90rem
  reading-max: 65ch
  breakpoint-compact: 30rem
  breakpoint-medium: 48rem
  breakpoint-wide: 64rem
  target-preferred: 2.75rem
  focus-width: 3px
  focus-offset: 3px
components:
  PreviewLayout:
    background: '{colors.canvas}'
    foreground: '{colors.ink}'
    noticeBackground: '{colors.panel}'
    maxWidth: '{layout.content-max}'
  MissingData:
    background: '{colors.canvas}'
    foreground: '{colors.data-required}'
    fontSize: '{typography.label.fontSize}'
    fontWeight: '{typography.label.fontWeight}'
    padding: '{spacing.2}'
  EvidenceText:
    foreground: '{colors.ink}'
    fontSize: '{typography.body.fontSize}'
  EvidenceLink:
    foreground: '{colors.brand-blue}'
    focusWidth: '{layout.focus-width}'
  ResponsiveAsset:
    background: '{colors.canvas}'
    border: '{colors.divider}'
    radius: '{rounded.none}'
  SiteNavigation:
    background: '{colors.canvas}'
    foreground: '{colors.ink}'
    target: '{layout.target-preferred}'
  ActionLink:
    background: '{colors.brand-blue}'
    foreground: '{colors.canvas}'
    radius: '{rounded.sm}'
    target: '{layout.target-preferred}'
  PageIntro:
    heading: '{typography.page-title.fontSize}'
    gap: '{spacing.5}'
    measure: '{layout.reading-max}'
  HomeLead:
    background: '{colors.brand-blue}'
    foreground: '{colors.canvas}'
    heading: '{typography.display.fontSize}'
    paddingWide: '{spacing.7}'
  ServiceGrid:
    background: '{colors.canvas}'
    alternateBackground: '{colors.panel}'
    border: '{colors.divider}'
    padding: '{spacing.5}'
  RecordIndex:
    background: '{colors.canvas}'
    border: '{colors.divider}'
    gap: '{spacing.gutter}'
  SpecificationRows:
    label: '{colors.supporting-ink}'
    value: '{colors.ink}'
    border: '{colors.divider}'
    padding: '{spacing.4}'
  TariffRows:
    background: '{colors.canvas}'
    border: '{colors.divider}'
    padding: '{spacing.5}'
  NarrativeSections:
    measure: '{layout.reading-max}'
    gap: '{spacing.6}'
  ContactGroups:
    background: '{colors.canvas}'
    border: '{colors.divider}'
    padding: '{spacing.5}'
  LocalEnquiryDemo:
    background: '{colors.canvas}'
    inputBorder: '{colors.supporting-ink}'
    inputRadius: '{rounded.md}'
    gap: '{spacing.5}'
  TrackingNotice:
    background: '{colors.canvas}'
    border: '{colors.divider}'
    padding: '{spacing.5}'
  ReviewRegister:
    background: '{colors.canvas}'
    border: '{colors.divider}'
    gap: '{spacing.6}'
  NotFoundPanel:
    background: '{colors.canvas}'
    heading: '{typography.page-title.fontSize}'
    padding: '{spacing.6}'
  ContainerShippingAnimation:
    background: '{colors.canvas}'
    foreground: '{colors.brand-blue}'
    outline: '{colors.ink}'
    target: '{layout.target-preferred}'
    padding: '{spacing.4}'
---

# Sattva — Design Contract

## Brand & Style

**Selected Option C:** a white masthead, blue lead module beside a white missing-photography module, structured equal 2×2 service cells (owner symmetric request, 9 December 2026), and explicit specification/tariff bands. Transportation character comes from straight modular divisions and restrained container-like rhythm—not imaginary infrastructure, a map, dashboard, vessel, or operational claim.

**User-requested interaction exception (6 December 2026):** a small unbranded boxes → container → schematic-vessel illustration may respond to valid enquiry-demo input and ordinary primary-header Logistics/Allied/Tariffs navigation. It is explicitly illustrative, not fleet imagery, delivery confirmation or live tracking. This exception does not authorise ambient motion, a standalone Home section, extra colours, a router or browser storage.

**Route B Home-differentiation exception (owner selected Route B, 9 December 2026):** Home sections may be differentiated by the new Route B colours in §Colors, photographic backgrounds behind the scrim/text-panel rules there, and one-shot scroll-reveal motion per EXPERIENCE.md §Accessibility Floor. This is scoped to Home first; other pages inherit the tokens/utilities only after Home review. The 6 December shipping-illustration limits are unchanged — that exception still does not authorise ambient motion for the illustration, and the shipping animation itself is untouched. Truthfulness rules are unchanged: sourced copy still renders via `EvidenceText`, unresolved fields still show `MissingData` markers at point of use, stock photography is still labelled “illustrative — not a Sattva facility”, and no section may invent data, a map, counters as live proof, or a fake video.

**Preview media exception (owner decision, 2026-12-05; recorded 2026-12-06):** the published Sattva logo and clearly labelled illustrative stock photographs may render in this preview. Illustrative stock carries a visible “not a Sattva facility” caption and is never presented as Sattva proof. This is narrow preview use only — it is **not** blanket image/reuse/brand approval. `DATA-GLOBAL-BRAND` and the `DATA-ASSETS-PERMISSION-*` issues stay open and must be confirmed before any approved/live use. The Home hero serves responsive local renditions with `srcset`, `sizes` and reserved dimensions; below-the-fold media stays lazy. Credits, licences and the derivative notice are recorded in [asset-register.md §12](../../asset-register.md#12-preview-media-exceptions-and-responsive-derivatives-2026-12-06).

This document owns appearance; [EXPERIENCE.md](EXPERIENCE.md) owns behavior. **Both spines win over mockups/imports; source/story safety, privacy and no-invention rules win over appearance.** Frozen interfaces in `site/src/contracts/components.ts` govern APIs; this contract does not rename them or authorise a schema change. Treat `stories.md` as scope, not live completion status.

The [selected Home reference](mockups/home-option-c.html) illustrates Home composition only; its promotion is owned separately. [Discovery Option C](.working/directions.html#option-c) records selection provenance, not full-site scope. Other route families are spine-only. Do not copy the comparison's fake browser frame, option navigation, sample-only coverage, tiny annotations, or stale “no selection” wording into the site.

Native Astro/semantic HTML/plain CSS, minimal local enhancement, no extra UI library. Typography and breakpoints below are **engineering specifications refined for readability**, not user-approved brand facts. No remote fonts, automatic external assets, analytics, palette beyond the §Colors token table (including the Route B Home tokens), dark mode, or replacement brand identity.

## Colors

Use the fifteen frontmatter values — the eight original tokens plus the seven Route B tokens below (owner-selected Route B, 9 December 2026; see §Brand & Style). The first seven originals retain observed source colors; `data-required` is the existing functional exception. Provenance and calculations for the originals: [.working/palette-evidence.md](.working/palette-evidence.md). Route B ratios are calculated pairings (plan §3), not browser certification; verify each pairing actually used, including over-photo scrims at their worst region.

Original tokens:

- `{colors.brand-blue}`: hero fill, links, selected navigation and structural emphasis. White text on blue is approximately 6.73:1.
- `{colors.ink}`: primary text/headings, approximately 15.08:1 on white.
- `{colors.header}`: optional footer/frame surface or strong neutral detail, approximately 11.51:1 against white. **Not** the selected white masthead. Blue on this charcoal is only approximately 1.71:1; do not combine for small text or essential focus.
- `{colors.canvas}`: main/white modules, every unresolved-data backing, inverse text on blue/charcoal.
- `{colors.panel}`: quiet alternating service cells and secondary bands.
- `{colors.divider}`: decorative grid rules only; not the sole input boundary, focus indicator, selection indicator, or other essential affordance.
- `{colors.supporting-ink}`: supporting text, metadata and input boundaries; approximately 8.46:1 on white.
- `{colors.data-required}`: **only** unresolved-data labels and genuine validation/error ink, on white; approximately 6.47:1. Never marketing buttons, section decoration, or a promotional accent. This reservation is unchanged by Route B.

Route B tokens (Home first; other pages only after Home review):

- `{colors.brand-blue-deep}` `#1B3A66`: hero/intro dark band and photo-scrim base. White text on it ≈ 11.4:1.
- `{colors.photo-ink}` `#14213A`: scrim/solid overlay colour (alpha permitted only for scrims, below). White ≈ 16.1:1.
- `{colors.brand-blue-bright}` `#2F6FD0`: accents, eyebrow labels and chart/diagram strokes on dark. White ≈ 4.9:1 (normal-text minimum); do not drop below normal-text size/weight discipline for it.
- `{colors.sustain-green}` `#1E7A4C`: sustainability band ground and accents. White ≈ 5.3:1.
- `{colors.sustain-green-deep}` `#14532D`: sustainability gradient end and footer-ward bands. White ≈ 9.1:1.
- `{colors.accent-amber}` `#C77400`: statistics numerals rules/dividers and small graphic accents only. White ≈ 3.5:1 — **large text/graphics only, never body copy**.
- `{colors.sand}` `#F5F1E8`: warm neutral band (intro, allied) replacing stark panel white. Ink on it ≈ 13.4:1.

Gradient/tint rules (the only gradients permitted):

- Linear photo scrims only, in `{colors.photo-ink}`/`{colors.brand-blue-deep}`, running photo edge → text edge (e.g. `linear-gradient(90deg, rgba(20,33,58,.90), rgba(20,33,58,.55) 55%, rgba(20,33,58,.25))`). Text never sits directly on the photograph: a solid scrim panel or at least these scrims, with body text starting where scrim alpha ≥ .75, verified against the actual image region used per section.
- Solid-token linear band gradients between Route B tokens for the sustainability/statistics bands (e.g. `sustain-green → sustain-green-deep`, `brand-blue-deep → photo-ink`).
- Alpha is allowed solely for those scrims (and the labelled stock caption chip that sits on a photo band). No other gradients, tinted/alpha surfaces, hex variants or opacity-muted text.
- Print/forced-colours: backgrounds drop and bands fall back to solid canvas/white with ink text (see EXPERIENCE.md); `MissingData` keeps its white backing on every ground.

The legacy source grey recorded in palette evidence fails normal body contrast on white; it is intentionally **not** a token or normal text option.

Normal text target ≥4.5:1, large text ≥3:1; essential UI/focus ≥3:1 against relevant adjacent colors. Verify rendered combinations, including hover/focus/print. These calculated pairs are not browser/compliance certification.

## Typography

Inherit `{typography.body.fontFamily}` throughout; no Raleway request, font import, downloaded font, licence assumption or substituted brand face. Use semantic headings independently of type role.

- Home's single H1 uses `typography.display`; interior single H1 uses `typography.page-title`.
- H2 sections use `typography.section-title`; item headings use `typography.item-title`.
- Intro summaries use `typography.lead`; paragraphs/spec values use `typography.body`.
- Essential navigation, form labels, action labels and all gap messages use `typography.label` or body-sized text. Gaps remain bold at `{typography.label.fontWeight}`.
- Provenance/captions may use `typography.small`; never smaller. Issue IDs may use this size inside a body-sized gap label; do not reproduce the artifact's tiny code labels.

Use relative sizes, natural wrapping and logical DOM order. Keep prose near `{layout.reading-max}`. No line clamp, ellipsis, fixed-height text box, excessive negative tracking, all-cap long paragraphs or forced `<br>` headline breaks. Uppercase is optional for short nonessential eyebrows only; do not transform accessible names or issue wording.

## Layout & Spacing

The spacing scale is 4/8/12/16/24/32/40/48/64 CSS px at the default root size. Shared content max `{layout.content-max}`; margins `{spacing.margin-mobile}`, `{spacing.margin-medium}`, `{spacing.margin-wide}` at narrow/medium/wide. Major section padding changes from `{spacing.section-mobile}` to `{spacing.section-wide}`; internal gap `{spacing.gutter}`. Tokens are implemented by U in shared CSS; page lanes request additions rather than inventing global variants.

Engineering breakpoints, not brand facts:

- Below `{layout.breakpoint-compact}`: one column, stacked actions and labelled specification/tariff values.
- From `{layout.breakpoint-compact}`: short record/service pairs may use two equal columns only when long markers fit; media/gap content may still stack.
- From `{layout.breakpoint-medium}`: Home lead/photo may use **1.7fr / 1fr**, with automatic content height. Service grid is an equal **2×2** grid (owner symmetric request, 9 December 2026; supersedes the earlier 7/5 then 5/7 twelve-track layout, and now matches the implemented code). At narrower widths preserve this DOM order while stacking; never reorder with CSS.
- From `{layout.breakpoint-wide}`: full navigation if it fits; wide section spacing. Secondary record band may use **0.7fr / 1fr / 1fr** (blue heading, white candidate, white tariff). Below wide, heading spans full width; below compact all stack.

Use `minmax(0, 1fr)`, `min-width: 0`, wrapping labels and `overflow-wrap: anywhere` for long IDs/URLs. No page-level horizontal overflow at 320px. Do not force rows to equal heights or shrink text to protect geometry. Specification rows use label/value layout; genuine comparison tables get captions/headers and a named local scroll area only when necessary.

Interior pages use PageIntro → visible source context → primary content → related candidate/tariff/contact/review links. They inherit modular boundaries, not a cloned Home hero. Navigation must collapse earlier if real content or zoom demands it; breakpoint width does not excuse clipping.

## Elevation & Depth

Flat modules; no glow, blur, parallax or floating dashboard cards. Hierarchy comes from blue/white blocks, typography, whitespace and decorative `{colors.divider}` rules. `{colors.panel}` provides quiet tonal separation, never permission/verification status.

Route B exceptions (9 December 2026): (1) linear photo scrims in `{colors.photo-ink}`/`{colors.brand-blue-deep}` may sit between a photograph and its text (§Colors) — scrims are layering for legibility, not depth effects; (2) the shared `--card-shadow` token (with `--radius-lg`) may be used for the owner-requested rounded cards (2026-12-09, e.g. the stat/feature cards) — no other shadows; (3) the one-shot Route B scroll-reveal motion in EXPERIENCE.md is permitted on Home. Glow, blur and parallax remain banned.

A focus outline is the exception to “no extra layers”: `{layout.focus-width}` solid blue, offset `{layout.focus-offset}`, with a white separation ring. On blue/charcoal use a white outline with ink separation. Do not clip focus in grid/overflow wrappers; forced-colors mode must retain a system-visible outline.

## Shapes

Modules/media/spec rows use `{rounded.none}`; actions `{rounded.sm}`; inputs `{rounded.md}`. No pills, bevelled containers or ornamental icon badges. Borders are 1px unless the focus rule requires more. Restrained straight ribs can be CSS decoration marked `aria-hidden`; they carry no labels, routes, numbers, identities or business meaning.

Approved informative assets keep true proportions and known dimensions; avoid crops that remove relevant context. Missing-photo modules are honest white text panels, not skeleton loaders or broken-image icons.

## Components

**Paired inventory: 20 entries.** Names below match EXPERIENCE.md exactly. Only the first five have frozen shared prop interfaces. Other names deliberately identify presentational patterns, not new exported APIs or permission to edit another lane's files.

### PreviewLayout

**U; frozen:** `PreviewLayout({ routeId, title, description? })`, with `routeId: string`, `title: string`, `description?: string`; route ID must exist in the manifest. White canvas/ink text and centered max-width shell use `components.PreviewLayout`. Owns banner, skip link, white header, breadcrumbs, one main landmark, footer and noindex metadata. Keep the exact preview warning visible near the top on every page, including Review/404; persistent means never dismissed, not a fixed overlay. Footer may use header charcoal with white links; public identity/contact gaps remain white-backed.

### MissingData

**U; frozen:** `MissingData({ issueId })`, `issueId: string`. Registry-resolved `<strong class="data-required" data-issue-id="…">`, bold `{components.MissingData.foreground}` on `{components.MissingData.background}`, body-sized, full wrapping and `{components.MissingData.padding}` where needed. Include explicit state prefix and visible issue ID; fit-content/max-width 100%, no fixed height. Every affected slot retains its own occurrence. A gap on a blue module always has white backing.

### EvidenceText

**U; frozen generic:** `EvidenceText({ field })`, `field: EvidenceField<T>`. Plain escaped value in the surrounding text role; unresolved field delegates to MissingData. Keep sourced context distinct with small supporting text; no “verified” badge inferred from a snapshot. Formatting a field never licenses changing its meaning.

### EvidenceLink

**U; frozen:** `EvidenceLink({ field, label })`, `field: EvidenceField<string>`, `label: string`. Allowed sourced links use blue underlined text; white underlined variant only on blue/charcoal. Hover thickens underline, current/focus adds noncolor distinction; unresolved state is MissingData, never disabled-looking anchor or dummy URL. Real-world/external consequences must be visible in link wording.

### ResponsiveAsset

**U renderer / M registry; frozen:** `ResponsiveAsset({ assetId, decorative? })`, `assetId: string`, `decorative?: boolean`. Approved local asset within square-edged media frame, explicit dimensions and accurate alternative. Missing informative media uses a substantial white panel with MissingData and a readable purpose label. Omit genuinely decorative unavailable media only deliberately; never classify the selected missing-photo request as decoration to hide it.

### SiteNavigation

**U presentational pattern within PreviewLayout.** White masthead, text wordmark “Sattva” plus the published logo under the preview media exception above (otherwise its honest logo gap), ink labels with blue current underline and `aria-current`. Desktop separators may use divider grey. Mobile native disclosure occupies document flow with preferred `{components.SiteNavigation.target}` targets; no fixed off-canvas overlay or hover-only submenu. Breadcrumbs and footer destinations use the same link/focus language.

### ActionLink

**U style pattern; page lanes supply real destinations.** Blue/white primary, white/blue outlined secondary; on blue use white/blue primary and white-outlined inverse secondary. Preferred target `{components.ActionLink.target}`, padding `{spacing.3}` / `{spacing.5}`, wrapping label, radius `{components.ActionLink.radius}`. Hover underline/border change, no new shade. Only valid route actions look actionable; unavailable actions show a gap instead.

### PageIntro

**U layout/style pattern; C/A/S/P/T/J/R/U supply content in owned pages.** Breadcrumbs remain in PreviewLayout. H1, source/review qualifier and optional short lead in one reading column with `{components.PageIntro.gap}`; no oversized empty hero on every route. Candidate/demo/Engineering qualifiers remain visible text, not tiny tags.

### HomeLead

**H presentational pattern.** Blue lead with white H1/summary and two real actions (“Explore services”, “View tariffs”); white photo/gap module adjacent. Source-promise confirmations sit directly below affected copy on white. A clearly labelled local-only demo link may follow. Auto height, no carousel, counters or fixed viewport crop. The Route B exception (§Brand & Style, 9 December 2026) supersedes “no background photo” for the Home hero only: a full-bleed photo band behind the §Colors scrims, with the labelled-stock caption chip retained. Selected Home reference governs composition, not the completeness of Home content.

### ServiceGrid

**H/S presentational pattern in their respective owned paths.** Four equal desktop cells in a 2×2 grid (owner symmetric request, 9 December 2026 — supersedes the earlier unequal 7/5 then 5/7 layout; see §Layout) in sourced CFS/ICD/4PL/Parks order; blue short label, ink title, supporting description and explicit destination. Alternate cells use `{components.ServiceGrid.alternateBackground}`. Grid rules remain decorative; section/item gap markers stay in place. Single-column mobile cells preserve order and all content.

### RecordIndex

**U visual recipe; C/A/S/P page lanes own their records/markup.** Semantic list of white records with heading links, brief sourced descriptions and visible review qualifiers, separated with `{components.RecordIndex.border}`. Two/three columns only when readable; plain HTML full list always available. Location candidate labels never become live-facility badges; no map or fake operational totals.

### SpecificationRows

**U visual recipe; S/P and relevant page lanes own markup.** `<dl>` for label/value facts, or true semantic table for comparison. Supporting label, ink value or full MissingData, decorative row rules and `{components.SpecificationRows.padding}`. Long labels/values wrap; mobile stacks label then value. Home metric slots use the same pattern, never giant invented numbers.

### TariffRows

**T presentational pattern; S/P consume T-owned records.** White bounded document records with title/source identity, type, observed date, applicability, local-file/approval states and deliberate action. Label/value lanes on wide screens, stacked labelled values on phones. Keep each document's gaps separate; unavailable binary is visible text, not a grey “Download” button. Do not style the 13-record inventory as proof of current rates.

### NarrativeSections

**C/A/H presentational pattern in owned paths.** Readable sections at `{components.NarrativeSections.measure}` with `{components.NarrativeSections.gap}` between topics; approved media slots can sit alongside on wide screens. History, award identity, leadership, allied-state and Home-claim gaps sit beside the affected paragraph/figure. No fabricated testimonial or client wall.

### ContactGroups

**J presentational pattern.** Visible HQ/division/candidate group headings and labelled rows, using `{components.ContactGroups.padding}`. White-backed field gaps; approved real phone/email links have clear “Call”/“Email” consequence labels. No empty accordion, invented hours, map, pin or anonymous “contact us” action disguising a missing value.

### LocalEnquiryDemo

**J presentational pattern and minimal local script.** White form area with always-visible demo warning; one-column labels/inputs by default, optional paired short fields when readable. Inputs body-sized, 1px supporting-ink border, `{components.LocalEnquiryDemo.inputRadius}`, labels above, errors bold red on white adjacent to fields. Local validation action and reset use the ActionLink visual grammar but real native buttons; no price, genuine delivery state or success-green exception. The scoped ContainerShippingAnimation below may illustrate a valid demo result without replacing the exact unsent wording.

### TrackingNotice

**J presentational pattern.** PageIntro followed by a white requirement panel with portal/support/identifier gap text and clear internal Contact/Review links. No tracking input, live status dot, loading skeleton, container number, timeline or fake result. A future authorised external handoff is outside this static-preview implementation.

### ReviewRegister

**R presentational pattern.** Read-only anchored issue sections with visible ID/state, request, reviewer role, public-safe source-section reference and all affected-field backlinks. Filters, if present, are native labelled controls above the complete list; headings separate issue domains/coverage. Long text/IDs wrap and target sections have visible focus, not red decoration around the entire page.

### NotFoundPanel

**U presentational pattern, inside PreviewLayout.** Straightforward “Page not found” H1, short explanation and genuine base-aware Home link, plus available navigation. No search box, invented redirect countdown or simulated application error. Same banner, noindex, focus and spacing as all other pages.

### ContainerShippingAnimation

**Shared motion pattern, consumed by J and U/F.** Flat local SVG, white `{components.ContainerShippingAnimation.background}` panel, blue container, ink outlines and a clearly unbranded vessel silhouette. Three schematic cartons and approximately 1.4-second choreography are illustration parameters, not capacity/operating data. Caption explicitly separates the illustration from shipment activity. Inline form presentation reserves useful scene space at rest; playback (and the navigation presentation whenever visible) uses a loading-spinner-style centred overlay with a dimmed backdrop, shown only for the ~1.4-second run (dismissible by Skip/Escape) and never replacing the page heading.

Keep SVG decorative/nonfocusable; real status and controls live in HTML. Provide a preferred `{components.ContainerShippingAnimation.target}` Skip/Dismiss target without stealing focus. No opaque backdrop, fake loading percentage, loops, sound, flash, gradients or extra palette. Reduced motion, failed support and print retain meaningful original content without movement. Header animation is progressive native cross-document enhancement only; unsupported navigation remains ordinary and immediate. See [animation plan](../../specs/spec-container-shipping-animation/animation-plan.md) for exact allowlist and lifecycle rules.

## Do's and Don'ts

- **Do** retain white masthead / blue lead / white gap module and flat modular rhythm. **Don't** switch to Option A's dark hero or Option B's directory as the Home direction.
- **Do** retain every needed bold-red point-of-use state and source qualifier. **Don't** hide warnings for a cleaner screenshot, clip markers on mobile, or turn issue counts into business statistics.
- **Do** use source content under its approval/risk rules. **Don't** invent sites, customers, capacities, maps, staff, awards, approval dates, tariff facts or enquiry/tracking results.
- **Do** keep system fonts and authorised local assets only. **Don't** hotlink source assets, silently import a font, add a UI kit, use stock/generated facility proof, or introduce tints/extra colors beyond the §Colors token table and its Route B scrim/gradient rules (Home first).
- **Do** use shared tokens and respect F/U/domain/page ownership. **Don't** edit schemas, dependencies, route activation or another lane's global CSS to make a page match a mock.

**Handoff state:** review-ready, not final. Static token/source/route/component checks are separate from browser rendering, keyboard, assistive-tech, zoom/reflow and print review, which remain pending. Specialist reviewer validation is **not run** and has not been opted into; the parent must offer that gate before dispatching reviewers.

<strong style="color:#B91C1C;">DATA REQUIRED — approved production logo/photography/font reuse rights and exact public-content permissions remain unsupplied. The narrow preview media exception above covers only the labelled preview use; preserve visible gaps where no preview exception is recorded, and do not treat preview display as approval.</strong>
