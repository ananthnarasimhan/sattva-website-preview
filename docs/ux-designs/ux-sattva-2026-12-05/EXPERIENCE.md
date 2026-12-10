---
name: Sattva Logistics Preview Experience
description: Behavioral peer contract for the selected Option C static review preview.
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
  - ../../../site/src/contracts/evidence-field.ts
  - ../../../site/src/contracts/data-issue.ts
  - ../../../site/src/contracts/asset.ts
  - ../../../site/src/contracts/tariff.ts
  - ../../../site/src/config/routes.ts
  - ../../../site/src/lib/base-path.ts
  - .working/source-extract.md
  - .working/palette-evidence.md
visual_identity: DESIGN.md
decision_log: .decision-log.md
surface: responsive-static-web-preview
interaction_contracts: contract-v1
selected_home_reference: mockups/home-option-c.html
discovery_provenance: .working/directions.html#option-c
---

# Sattva — Experience Contract

## Foundation

Single responsive web surface: static Astro + TypeScript, semantic HTML/plain CSS, minimal progressive enhancement. No UI library, SPA router, API/backend, CMS, account system, remote font or automatic external asset/fetch/analytics. The implementation uses the frozen contract-v1 APIs, not invented replacements. [DESIGN.md](DESIGN.md) is the visual peer; its Foundation-equivalent choices include the local system font `{typography.body.fontFamily}` and white/blue module system.

Authority and conflict precedence are defined in DESIGN.md. Selected direction is user-confirmed, **not** current-fact, publication, production-release or research approval. `stories.md` supplies requirements and ownership, not live implementation status. Existing files/ongoing work are not reset by this handoff.

Every HTML page, including Review and 404, has `noindex, nofollow` and the exact persistent text: **“Website preview — content requires review; not for operational use.”** It is never dismissible and does not obscure keyboard focus. No production-domain/DNS/CNAME, production sitemap/canonical/business JSON-LD or indexing promises.

Business unknowns are valid visible preview states, not reasons to invent data or block placeholder-driven local implementation. Public deployment is separately blocked by CFG-01–04 until repository boundary, actual Pages visibility/access/origin/base/authority and exact publication-safe content/assets are approved. Only approved `site/dist/` may be uploaded; raw sources, audits, private evidence/contacts, test artifacts and the broad Desktop repository must stay out. Noindex/private repository/obscure URL is not access control.

**Ownership:** F owns contracts/dependencies/helpers/route activation/integration; U owns shared CSS/layout/foundation/media/404; G global content; C company; L logistics/facility data; A allied; T tariffs/local documents; M asset registry/files; H Home; S logistics pages; P candidate pages; J contact/demo/tracking; R review aggregation; Q independent quality. These are source-defined logical lanes, not invented personal assignments or an instruction to spawn agents. One writer per path; page lanes use scoped styling and request shared/API changes from F/U.

## Information Architecture

### Navigation and route coverage

Full-scope inventory: **31 route entries including 404**, in ten families below. Paths are relative to the configured base, not hard-coded production URLs. At skeleton stage, show only F-enabled **and implemented** routes; never dead links, dummy `#` links or inaccessible “coming soon” controls. The full inventory is a target, not a claim all pages currently exist.

Primary navigation: Home, Logistics, Locations, About, Allied, Tariffs, Contact as enabled. Secondary navigation/footer: Tracking, Review and clearly labelled “Enquiry demo — local only”. Each hub provides its children as a visible semantic list; nested pages have real-parent breadcrumbs. Corporate Office is reachable through both About and Contact. Mobile uses a named native disclosure, not hover or a modal menu.

1. **Home — 1 / H.** `/`. Entry to services, candidate records, tariffs, contact and demo; flow 1. Uses HomeLead, ServiceGrid, SpecificationRows, NarrativeSections and RecordIndex. **Mocked visual reference:** [mockups/home-option-c.html](mockups/home-option-c.html), created/promoted by a separate owner; [Option C discovery](.working/directions.html#option-c) is provenance, not full Home coverage.
2. **Company — 6 / C.** `/about/`, `/about/philosophy/`, `/about/founder/`, `/about/management/`, `/about/awards/`, `/about/corporate-office/`. Index → source-backed narrative/people/award/office contexts, with field-specific uncertainty and contact/media links; flow 2. RecordIndex, PageIntro and NarrativeSections. **Spine-only.**
3. **Logistics — 5 / S, data L.** `/logistics/`, `/logistics/4pl/`, `/logistics/cfs/`, `/logistics/icd/`, `/logistics/parks/`. Directory → service context/specifications → shared candidate/tariff/contact records; flow 1. ServiceGrid, RecordIndex, SpecificationRows and TariffRows. CFS must retain all sourced geographic scope, not only Manali/Vichoor. **Spine-only.**
4. **Locations — 9 / P, data L.** `/locations/`, `/locations/manali/`, `/locations/vichoor/`, `/locations/ambur/`, `/locations/visakhapatnam/`, `/locations/arakkonam/`, `/locations/pondicherry/`, `/locations/bengaluru/`, `/locations/gummidipoondi/`. RecordIndex → source context, specs, services, tariff/media/contact/directions states; flows 1 and 4. **Eight geography CANDIDATES, not eight verified active facilities.** Preserve unresolved separate Pondicherry site contexts and Bengaluru/Ambur identity conflicts; no inferred legal/site merger. **Spine-only.**
5. **Allied — 4 / A.** `/allied/`, `/allied/engineering/`, `/allied/agro/`, `/allied/it/`. Hub → source-backed NarrativeSections/contact/media states; flow 2. Engineering remains a **review page pending business/publication decision**, not a restored current offer. Agro project/certification and IT authorisation/store claims stay qualified/marked. **Spine-only.**
6. **Tariffs — 1 / T.** `/tariffs/`. Complete TariffRows source-document inventory grouped by candidate/type; flows 1 and 3. **13 source records, not current tariff proof:** Manali ×3, Vichoor ×3, Ambur ×1, Visakhapatnam ×2, Arakkonam ×1, Pondicherry ×1, Bengaluru ×2. **Spine-only.**
7. **Contact — 1 / J, shared data G/L.** `/contact/`. ContactGroups for sourced HQ/division/candidate structure; safe Corporate Office/demo/review paths; flow 1. No republished private staff contacts or guessed directions. **Spine-only.**
8. **Enquiry demo — 1 / J.** `/request-quote/`. LocalEnquiryDemo only; flows 1 and 5. Proposed interface, no delivery/quote collection. **Spine-only.**
9. **Tracking — 1 / J.** `/tracking/`. TrackingNotice with secure-portal/support requirements and internal Contact/Review fallback; flow 6. No lookup or live handoff. **Spine-only.**
10. **Review/recovery — 2 / R and U.** `/review/` (ReviewRegister; flow 4); `404.html` (NotFoundPanel; flow 7). Read-only public-safe issue/coverage ledger and genuine static recovery, respectively. **Spine-only.**

### Source closure, not duplicated content

All **15 captured source pages** have destinations: content §1 → Home; §§2–5 → Philosophy/Founder/Management/Awards; §§6–9 → 4PL/CFS/ICD/Parks; §10 → Corporate Office; §§11–13 → Engineering/Agro/IT; §14 → Tracking; §15 → Contact. Hubs, candidate pages, tariffs, demo, Review and 404 provide the planned derived organization—not evidence of an exhaustive live crawl.

Home must account for hero/intro, four services, Bengaluru announcement context, multimodal logistics, sustainability/focus, industries, footprint, allied and corporate presentation. Use the appropriate NarrativeSections/SpecificationRows/media state, not only the mock's samples. Quantities/current “new” status/customer proof need approval or gaps. Footprint is an HTML candidate list, not a fictional map. Corporate presentation has a media/publication gap until an authorised local artifact or deliberate safe link is supplied; no automatic video embed.

Exclude Lorem ipsum/Alex Jhon material and the published 4PL editing instruction entirely, recording reasoned source coverage. Do not replace them with fabricated proof. Commented/source-only sections require explicit inclusion/exclusion, not silent restoration. No invented CSR/testimonial/rail/warehousing/transportation routes; useful sourced descriptions stay within the existing service contexts. R exposes public-safe coverage; domain owners retain source/issue ownership.

## Voice and Tone

Microcopy is factual, brief and explicit about consequences; visual brand voice lives in DESIGN.md. Say “Captured source description”, “Geography candidate” and “Tariff source record” where those distinctions matter. Do not say “verified terminal”, “latest tariff”, “enquiry sent”, “tracking live” or promise response times without actual evidence.

Exact state labels, generated from issue status:

- `missing`: **DATA REQUIRED — …**
- `conflicting`: **CONFLICT — …**
- `needs-confirmation`: **CONFIRM BEFORE USE — …**
- `withheld`: **WITHHELD PENDING PUBLICATION APPROVAL — …**

Markers use `{components.MissingData.foreground}` / `{components.MissingData.background}` and `{components.MissingData.fontWeight}`; color is never the only meaning. Wording requests the particular field/document decision, not a fabricated value or owner. Use reviewer **roles**, source section names and supplied dates only; do not invent named assignees, approval references or research findings.

Demo instruction is exactly **“Demo only. Use test inputs. Nothing is sent, stored, or quoted.”** Action: **“Check demo inputs”**; valid result: **“Demo inputs valid. Nothing was sent, stored, or quoted.”** Error summary: **“Check the marked demo fields.”** Reset: **“Reset demo”**. No “Submit”, “Send enquiry”, quote amount or delivery confirmation. Explain separately that browser autofill and hosting-provider logs are outside application control; do not imply the host collects nothing.

External link wording says “Original source — leaves preview” or names the real action (“Call…”, “Email…”). No bare icon/“click here”, no unexpected telephone/email action, and no claim that the original is available, secure or current merely because a URL was captured.

## Component Patterns

**Paired inventory: the same 20 DESIGN.md entries.** Appearance belongs to DESIGN.md; references below resolve to its YAML. No component API extensions are implied by the additional presentational pattern names.

### PreviewLayout

**U / frozen:** `PreviewLayout({ routeId, title, description? })`; strings with optional description, manifest route ID. Owns banner, skip link, metadata/noindex, header/footer, breadcrumbs and main; content remains ordinary static navigation, not SPA history manipulation. Apply `{components.PreviewLayout.maxWidth}`. Disabled routes never enter navigation. Use exactly one project-convention H1 per page supplied by page content, not a duplicate layout H1.

### MissingData

**U / frozen:** `MissingData({ issueId })`, string ID. Resolve public-safe prefix/label/status from registry, not hand-written repeated props. Render semantic strong text, stable `data-issue-id`, visible ID and per-occurrence unique field anchor; link to the `/review/` issue anchor only when enabled. Review links back to **every** affected occurrence. Use `{components.MissingData.fontSize}` with natural wrapping; no tooltip-only explanation or CSS/JS dependency.

### EvidenceText

**U / frozen generic:** `EvidenceText({ field })`, `EvidenceField<T>`. Safely render sourced text or delegate unresolved to MissingData; never injected source HTML or unresolved-value fallback. Snapshot provenance does not approve high-risk content: domain validation must enforce the evidence/risk gate before rendering. Preserve surrounding headings/labels when a value is unresolved.

### EvidenceLink

**U / frozen:** `EvidenceLink({ field, label })`, `EvidenceField<string>` and string label. Only an allowed valid sourced URL is actionable; unresolved fields show MissingData. Base helpers are not URL safety validators. Label external/real-world consequences; no automatic prefetch/preconnect, embedded preview or forced new tab. If a new tab is intentionally used, announce it and use safe relationship attributes. `{components.EvidenceLink.foreground}` is a visual token, not permission to link.

### ResponsiveAsset

**U renderer / M data; frozen:** `ResponsiveAsset({ assetId, decorative? })`, string and optional boolean. Resolve approved local registry asset and meaningful alt; missing/unapproved informative media delegates to a real issue. Only genuinely decorative material may intentionally omit; log that decision in coverage, never conceal a required Home photo/logo gap. Under the recorded preview media exception (DESIGN.md), the published logo and clearly labelled illustrative stock render with their visible labels; that is preview display, not reuse approval. Dimensions/aspect reserve space; the Home hero may emit local responsive `srcset`/`sizes` and load eagerly, while below-the-fold media stays lazy. No remote request or filename-inferred identity. Frame uses `{components.ResponsiveAsset.radius}`.

### SiteNavigation

**U presentational pattern.** Links navigate natively; current route uses `aria-current="page"`. Hubs expose complete enabled children. On narrow screens native `details`/`summary` is labelled “Menu”; opening leaves content/focus in document order, not trapped. Escape is not needed for a nonmodal native disclosure. No hover-only content, icon-only child links or swallowed browser Back. Preferred targets `{components.SiteNavigation.target}`.

### ActionLink

**U style pattern / consuming page lane.** Anchors navigate, buttons act. Use a real enabled route/valid fragment for an anchor, never `#`, `javascript:`, a simulated disabled link or a missing download. Meaningful visible wording and `{components.ActionLink.target}`; touch/keyboard gets the same behavior as mouse. No automatic navigation, animated “progress” or deferred remote request.

### PageIntro

**U recipe / page lanes.** One H1 and short readable source/review scope; `{components.PageIntro.measure}`. Candidate, Engineering-review and local-demo qualifiers occur before detailed content. Title/description metadata must reflect preview scope, not insert unsupported operational claims or fake absolute URLs. Essential qualifiers are not hidden inside a disclosure.

### HomeLead

**H.** Static headline/source context → services/tariffs; visible local-demo link follows when enabled. The photo slot stays adjacent/next in DOM; an unavailable asset keeps its honest gap, and a shown illustrative asset keeps its “not a Sattva facility” label. Any current promise in source headlines is marked beside the copy. `{components.HomeLead.heading}` is a visual role, not an instruction to repeat the mock's sample heading hierarchy.

### ServiceGrid

**H/S.** Semantic four-item service collection with real enabled detail links; order remains CFS, ICD, 4PL, Parks through every layout. No nested interactive card, click-anywhere JavaScript or duplicate tab stops. Shared records supply scope/specs; no independently edited copies. `{components.ServiceGrid.padding}` must accommodate visible full markers.

### RecordIndex

**U recipe / C/A/S/P markup.** All enabled records available as HTML links without JS; filters are optional progressive convenience, not the only access to any candidate. Default complete list; if enhanced filtering is offered, show visible result count, empty message and “Clear filters”, announce only updates, never remove focus. `{components.RecordIndex.gap}` does not require equal heights.

### SpecificationRows

**U recipe / consuming lanes.** Use labelled `<dl>` values for individual facts; real tables only for actual comparisons with caption/header association. Each field independently shows sourced value or MissingData; no blank, `0`, `N/A`, guessed date or chosen conflict winner. Keep related records common across service/candidate pages. Labels use `{components.SpecificationRows.label}`; find-in-page/print/no-JS sees all essential rows.

### TariffRows

**T / S/P consumers.** All 13 distinct source records remain discoverable. Keep source filename/URL and observed document date separate from approved effective date/type/applicability and authorised local binary. Do not add fields to TariffRecord to fit a mock: use its actual properties plus document-specific domain issues for unavailable details. No “old means expired”, no filename-as-effective-date, proxy-failure-as-origin-404 or silent historical redirect. `{components.TariffRows.padding}` supports separate labelled gaps.

Only an authorised, inspected, publication-safe local PDF gets a real file link via `assetPath`; preserve identity/history/bytes, no regenerated lossy-text rates, invented size or empty file. Optional original-source link is a deliberate warned link-out only; do not embed or fetch it automatically. Personal data in PDFs needs publication review independently of HTML noindex.

### NarrativeSections

**C/A/H.** Source-backed readable sections with related context links; uncertain current people/award/project/credential/sustainability claims get adjacent field markers, not a blanket disclaimer substituting for them. No auto-carousel, hidden proof, inferred photo subject or substituted testimonial. `{components.NarrativeSections.measure}` remains readable at zoom.

### ContactGroups

**J.** Reuse G/L records for HQ/division/candidate slots; approved public contacts may be deliberate `tel:`/`mailto:` actions, unresolved/withheld ones cannot be clicked. No raw personal contact in HTML/JSON/source maps/review text. Directions require approved destination evidence; no guessed map pin or automatic map. Corporate Office/demo/Review links remain safe internal paths. `{components.ContactGroups.padding}` is not a reason to collapse essential rows.

### LocalEnquiryDemo

**J.** Proposed fields: name, company, email, optional phone, service/candidate selection, optional message. Display exact demo instruction and `DATA-INTEGRATION-QUOTE` near the action. Engineering bounds: name/company 120 characters each, email 254, optional phone 40, message 2000; require name/company/email/service, candidate optional. Validate select IDs against current registries; a candidate option is not a verified operational site. Limits/required flags are engineering demo choices, not approved business intake requirements.

Native labelled fields; `{components.LocalEnquiryDemo.inputBorder}` remains visible. Action is `type="button"`, disabled until local handlers are ready; guard/cancel any form submit including Enter, omit submission action/transport and prevent native submission with JS off. Show useful no-JS explanation; keep fields disabled until enhancement if needed to guarantee safety. Never make the safety dependent on intercepting a submit button.

Validate synchronously in memory; no genuine pending request/loading spinner. Invalid: inline errors connected by `aria-describedby`, `aria-invalid`, focus an error summary whose links reach fields; retain test inputs. Valid: inline polite status with the exact local-valid wording. Reset clears values/errors/result/application memory; reload clears application state, without promising to erase browser autofill. No endpoint, email delivery/action, SDK, fetch/XHR/beacon, analytics, storage, query/URL payload, upload, clipboard/share or genuine submit.

### TrackingNotice

**J.** Explicit unresolved secure-portal, supported-identifier and support requirements; Contact/Review are the only preview next steps. No input, raw HTTP IP link/embed/request, fake status or invented identifier support/SLA. `{components.TrackingNotice.background}` stays a white requirement panel, not dashboard chrome. Later HTTPS integration requires separate approval/stories, not a hidden enabled state here.

### ReviewRegister

**R.** Deterministic aggregation of domain issues and reasoned exclusions; show ID, request, status, requestedReviewerRole, public-safe source section, affected routes/field links and coverage. Native optional domain/status/page filters retain complete no-JS list and clear/empty behavior. `{components.ReviewRegister.gap}` separates issues; count actual records only. Read-only: no upload/edit/approve/resolve button. Business evidence is supplied through an agreed private process outside this public preview; do not invent that process's recipient or URL.

### NotFoundPanel

**U.** Static `404.html` content with genuine Home/navigation recovery, no SPA rewrite or automatic redirect. Base-aware link works at root/repository subpath. `{components.NotFoundPanel.heading}` and preview shell remain consistent. Hosting determines actual response handling; do not claim the document alone configures server redirects/status rules.

### ContainerShippingAnimation

**User-requested addition, 6 December 2026; J form adapter and U/F shared navigation adapter.** One reusable local illustration shows cartons entering a container, doors closing and the schematic load departing. The current form triggers it only after valid local demo input and after the exact unsent result is rendered. Invalid input/reset cancels decoration. No value, request, storage, actual success or field validation depends on the animation.

Only ordinary same-window primary-header links to route IDs `logistics`, `allied`, `tariffs` qualify, in both menus. Do not intercept navigation or add a delay/router/storage. The native cross-document transition handshake may start the illustration on the revealed destination only if the source authorised an eligible click and readiness succeeds. Initial load, reload/history, current URL, footer/body links, modifiers, downloads, new tabs and external links do not trigger it. Unsupported/skipped transitions navigate without the illustration.

Use one cancellable approximately 1.4-second run, no loop or extra Play click. New events supersede old runs; Skip, invalid/reset, visibility loss, reduced-motion change and disposal cancel safely. Keep original focus/status; do not remove a focused dismiss control on a timer. Static/reduced-motion fallback remains usable; no extra live “shipment” announcement. Styling comes from `{components.ContainerShippingAnimation.background}` and paired DESIGN rules. The [animation plan](../../specs/spec-container-shipping-animation/animation-plan.md) adds no live backend or public-data approval.

## State Patterns

- **Static initial/cold load — all families:** essential HTML is immediately readable; no remote business-data loading, skeleton, fabricated “sync” or app-level cache state. Native navigation may fail offline if the browser lacks a page; no PWA/offline guarantee. Already loaded static content remains readable; do not fake a connection indicator.
- **Sourced — all content families:** `value` + source references and publication state. Ordinary descriptive snapshot text has visible context. High-risk current numeric/commercial/legal/safety/certification/capacity/identity/contact/role/operational/tariff claims require actual approval; otherwise unresolved. Never invent `approvalRef`/capture date.
- **Missing/conflicting/needs-confirmation/withheld — all content, tariff/contact/media/Tracking families:** exact prefix + registry request + issue ID, bold `{colors.data-required}` on `{colors.canvas}` at **each** field occurrence. No public unresolved value/raw alternatives. Resolution of one field never clears a whole issue family.
- **Unavailable media/document — Home/company/allied/service/candidate/tariff:** informative white gap panel, not silent image omission, broken preview or disabled download; decorative omission only with reason. Distinguish absent local binary from unknown applicability; an old/reader-unreadable source is not proved invalid.
- **No related records — service/candidate/index:** show a truthful source-scope sentence, e.g. “No related tariff record is listed in the captured inventory.” Do not imply the business has none. Use an existing missing-data issue only if a field is actually unresolved.
- **Empty filters — RecordIndex/ReviewRegister (TariffRows only if enhanced):** “No matching records.”, visible count and clear control; default/no-JS list is complete, focus retained. No hidden candidate or invented recommendations.
- **Focus/hover/current — all families:** visible outline `{layout.focus-width}` / `{layout.focus-offset}`, underlined links/current text state. No hover-only essential information; sticky elements must not obscure focused controls or fragment targets.
- **Demo uninitialised/invalid/valid/reset — enquiry family:** non-submit/disabled enhancement gate → local errors or exact local-valid result → clean reset; no sending/delivery/persistent history state. Error red `{colors.data-required}` stays confined to real errors; no success color addition.
- **Publication/permission unresolved — company/allied/candidates/contact/assets/documents:** explicit withheld/confirmation marker, no public raw evidence or “sign in to reveal” UI. Business approval is not a user account permission flow.
- **Issue missing, invalid route/data or unsafe URL — implementation fault:** do not substitute guessed facts, `#`, green success or silently omit the gap. Surface to F/U/domain owner; stop affected output/build via existing validation as appropriate. An empty issue registry must not certify complete content.
- **Recovery — 404:** readable not-found text and base-aware Home link. **Review anchors:** visible targeted issue, all field backlinks; disabled Review stage leaves a meaningful unlinked marker rather than dead navigation.
- **Scoped shipping feedback:** idle/static → eligible demo/header event → one optional run → completed/dismissed; hidden/reduced-motion/unsupported/cancelled cases do not replay or change the original interaction. This is decorative feedback, never a sending/delivery/tracking state.

## Interaction Primitives

Native click/tap/Tab/Enter/Space navigation and disclosures; no custom shortcut, drag, swipe, modal, tabs, carousel, infinite scroll or hidden essential specification accordion. Preserve native text selection, find-in-page, print and browser Back/Forward. HTML must remain useful when enhancement fails.

Use actual `sitePath(routeOrPath, options?)` and `assetPath(path, options?)` from `site/src/lib/base-path.ts`; render internal links/assets with the configured base **once**, preserving `%20`, trailing slash, query and fragment. Helpers accept paths, not a manifest ID lookup: resolve route ID to its actual path first. External scheme pass-through is not an allowlist/approval. Verify `/` and test-only `/preview-fixture/`; do not publish that fixture as a guessed Pages URL.

Per-occurrence field anchor IDs must be unique and stable; `data-issue-id` can repeat. Marker → base-aware `/review/#issue-anchor` → every affected field/page, with native fragment scroll and visible target/focus. Use `tabindex="-1"` on noninteractive targets when needed, not positive tabindex; optional local focus enhancement must preserve the no-JS destination.

External original-source links open only on deliberate user action, carry an external-site warning and no availability/currentness guarantee. No prefetch/prerender, external automatic requests, remote fonts/images/PDF/map/video/social widgets, analytics or source/proxy build dependency. No tracking/network permission prompt or simulated operational result.

## Accessibility Floor

Target applicable WCAG 2.2 AA; this is a specification, not a compliance result.

- Semantic header/nav/main/footer, named navigation regions, skip link, logical heading hierarchy and project-convention single H1. Anchor/button purpose is visible; no clickable `<div>`, nested interactive target or icon-only essential information.
- Preserve logical DOM/focus order when modules stack; no focus trap or positive tabindex. Native disclosure exposes name/open state. Focus remains visible/unobscured, including fragments/error links and local scroll areas.
- Preferred controls `{layout.target-preferred}` (44px at default size); applicable AA target criterion is 24×24 CSS px with exceptions, not a blanket 44px minimum. Adjacent inline links retain adequate spacing/readability.
- Body `{typography.body.fontSize}`, controls/gaps `{typography.label.fontSize}`, provenance no smaller than `{typography.small.fontSize}`. Support 200% text zoom, 400% reflow and 320px viewport without page-level horizontal scroll; never clip long strong labels or shrink them to fit.
- Visual contrast uses DESIGN.md's approved pairings (§Colors token table, including the Route B pairings adopted 9 December 2026: white on `brand-blue-deep` ≈11.4:1, `photo-ink` ≈16.1:1, `brand-blue-bright` ≈4.9:1, `sustain-green` ≈5.3:1, `sustain-green-deep` ≈9.1:1, ink on `sand` ≈13.4:1; `accent-amber` ≈3.5:1 is large-text/graphics only, never body copy) — not legacy low-contrast grey or unlisted tints. Over-photo text must meet its target against the scrim at the worst image region used. Forced-colors/no-CSS/monochrome still communicates labels/IDs and selected state without color alone.
- Forms have visible labels/required indication, sensible input types, character bounds, linked errors/summary and polite local result announcements. Do not announce all static gap markers as alerts on load.
- Informative approved images have accurate alt; true decoration empty alt/hidden. Unknown image identity is a data issue, not a guessed alt. Logo link has useful Home name; no visual-only map/award/client meaning.
- No ambient autoplay/counters/parallax. Two scoped motion exceptions only: (a) the explicitly requested demo/three-header-link shipping illustration, whose limits are unchanged; and (b) the **Route B scroll-reveal exception (owner-selected, 9 December 2026)** — one-shot reveal/stagger, SVG line-draw and photo image-settle on **Home** sections only (other pages only after Home review). Route B guardrails: the hidden pre-reveal state is applied only after JS adds a class to `<html>`; no-JS, print and `prefers-reduced-motion: reduce` users always see the final state immediately, and content is never gated on animation completion; motion is transform/opacity only (SVG `stroke-dashoffset` line-draw excepted), fired once via a single observer/controller with no per-section scroll listeners; no parallax, autoplay/ken-burns loops, carousels or animated counters by default (statistics numerals stay static). Respect reduced motion — including a mid-page OS setting change cancelling pending work — with no motion required to understand or use any flow, and the sticky header/scroll-padding must not obscure revealed or focused targets.
- Print shows all essential narrative/specs/issue labels and IDs, with bold/bordered gap distinction in monochrome, repeating table headings where needed. Avoid splitting short records but allow long ones to paginate; no fixed heights or essential content hidden in closed disclosures.

## Responsive & Platform

Engineering dimensions, not approved brand facts: below `{layout.breakpoint-compact}` one column/stacked actions; medium `{layout.breakpoint-medium}` enables Home's asymmetric lead/photo and the equal 2×2 service grid (owner symmetric request, 9 December 2026 — supersedes the earlier 7/5 then 5/7 layout); wide `{layout.breakpoint-wide}` permits full masthead navigation and three-part record band. Margins `{spacing.margin-mobile}` → `{spacing.margin-medium}` → `{spacing.margin-wide}`, max `{layout.content-max}`. If content/zoom needs more space, collapse earlier rather than force the breakpoint.

Small screens retain every candidate, marker, source qualifier and tariff state. Label/value facts stack; essential comparison content is not removed. No mandatory hover, landscape orientation, installed app or camera/location permission. Link/document behavior remains native browser behavior; no guarantee an external PDF viewer exists.

Browser review matrix pending: representative Home, long service, candidate conflict, tariff, company/allied, Contact, demo, Tracking, Review and 404 at 320/360/768/1024/1440 CSS px; root/nonroot direct loads/refresh, keyboard, no-JS, text zoom/reflow, reduced-motion/forced-colors, screen reader and print. Capture actual environment/results; unavailable tooling is a blocker to a test claim, not permission to claim a pass. No test framework or test files are added by this documentation task; architecture's existing no-added-tests constraint remains intact.

## Inspiration & Anti-patterns

Only confirmed inspiration is the user's shipping/transport feel, retained source palette and selected [Option C](.working/directions.html#option-c). The [Home mock](mockups/home-option-c.html) is visual guidance, not research, a live implementation or business evidence. Other families are deliberately spine-only until requested; this does not promise unseen mocks.

Keep modular grids/container-like straight divisions as clearly non-factual decoration. Reject invented route maps, real/claimed ship-fleet imagery, dashboards, live dots, big operational counters, ambient autoplay, inaccessible tiny annotations, fake enquiry/tracking success, client-wall proof and dark/blue-on-charcoal navigation. The separately requested unbranded shipping-feedback schematic is not real fleet imagery. No competitor inspiration, customer interview, named persona or user study was supplied.

## Key Flows

**Actors are source-defined planning roles, not researched personas.** Personal protagonist names and real working contexts were not supplied; no user research is assumed. Role labels below deliberately mirror `stories.md` (“tester”, “reviewer”, “content owner”, “visitor”) rather than inventing named customers. Each numbered journey has a visible decision/climax and a safe failure path.

### Flow 1 — Home → service → geography candidate → related tariffs → contact → local-only enquiry demo

**Actor: tester** (`stories.md` ST-023; visitor goals ST-011/012).

1. Open Home; read preview/source warnings and choose an enabled service.
2. Read service context and visible specification gaps; follow a related candidate.
3. Read the candidate label and independent identity/spec/contact/media/directions states; do not infer operational availability.
4. Follow related tariff records, inspecting document/applicability/local-file distinctions.
5. Open Contact, find the sourced group/Corporate Office context, and choose the explicitly local-only demo.
6. **Climax:** the tester can traverse the full planned business-information path and sees the demo warning **before** entering any test inputs; nothing claims to book, track or send cargo.

Failure: unresolved facts stay bold-red with Review links; unavailable local documents/contacts are not clickable false actions. In skeleton scope omit disabled destinations without faking a full journey; report that coverage is not yet runnable. No-JS navigation remains available.

### Flow 2 — Read company/allied material with visible review states

**Actor: reviewer** (`stories.md` ST-014/015).

1. Open About and navigate Philosophy, Founder, Management and Awards.
2. Read sourced narrative beside current-role/biography/credential/award/media gaps; use Corporate Office's consistent About/Contact path.
3. Open Allied and inspect Engineering, Agro and IT.
4. **Climax:** the reviewer can distinguish captured narrative from unapproved current claims and sees Engineering's pending-publication status before treating it as an offer.

Failure: absent portrait/award identity/contact evidence remains a marker, never guessed content; excluded hidden bios/testimonials stay excluded with coverage reasons. A missing fact does not hide the rest of the readable source context.

### Flow 3 — Compare/read specifications and tariff inventories

**Actor: reviewer** (`stories.md` ST-013/016; source task path).

1. Enter Locations or Tariffs directly; use the complete HTML index rather than a map/filter dependency.
2. Read labelled shared specifications and all relevant source-document rows; use find-in-page and optional clearable filters.
3. Inspect observed date/source identity independently of applicability/approval/local-file status; print if useful.
4. **Climax:** the reviewer can identify exactly which document/field needs confirmation without being told that 13 source records prove current rates.

Failure: unavailable binary shows its specific issue, not a fake download; unknown/old date is not expiration proof. Failed/empty filters have a clear return to the full list; no-JS/print retains content. Long tables use a labelled local overflow area only when unavoidable.

### Flow 4 — Inline marker → Review issue → every affected field

**Actor: content owner** (`stories.md` ST-020; reviewer task path).

1. Follow an inline issue marker from any affected route/field.
2. Arrive at that issue's stable Review anchor and read its public-safe request/status/reviewer role/source context.
3. Inspect related page/field backlinks and coverage/exclusion reasons; identify evidence to supply privately through a later agreed process.
4. Follow the backlink to the original occurrence; optionally inspect another affected occurrence.
5. **Climax:** the content owner understands the exact unresolved decision and can return to its location without exposure of private values or a fake public approval workflow.

Failure: if Review is not enabled, the marker remains readable with ID, not a broken link. A missing registry issue/backlink is an implementation defect to its owner, not silently “resolved”. No raw conflict alternatives/private contact/evidence enter the public register.

### Flow 5 — Exercise local-only enquiry validation

**Actor: tester** (`stories.md` ST-018).

1. Open demo and read the exact instruction and integration gap; use test inputs only.
2. After enhancement is ready, enter proposed fields and choose “Check demo inputs”.
3. Correct deliberately invalid/missing fields via the linked summary and inline errors.
4. Enter valid test inputs and run the same non-submit action.
5. **Climax:** see “Demo inputs valid. Nothing was sent, stored, or quoted.”; no transport, price or delivery success is implied.
6. Choose “Reset demo”; values/errors/result/application memory clear.

Failure: JS off/unready leaves non-submit action disabled and a useful explanation. Invalid values stay local with accessible errors; no URL/storage/network change. Reload clears application state but does not certify clearing browser autofill. Never use real personal/cargo data to demonstrate this flow.

### Flow 6 — Tracking unresolved state → safe internal fallback

**Actor: reviewer** (`stories.md` ST-019).

1. Open Tracking through enabled navigation or direct static route.
2. Read secure-portal/supported-identifier/support requirements, with bold-red issue text.
3. **Climax:** choose Contact or Review without entering an identifier, receiving fictional status, or touching the insecure source portal.

Failure: no approved secure integration means the requirement panel remains the intended outcome; no fake working link, tracking widget, raw HTTP request or invented support SLA.

### Flow 7 — Unknown URL and nested/base-path recovery

**Actor: tester** (`stories.md` ST-023/024).

1. Load/refresh an enabled nested page at root and the nonroot test base; traverse navigation/fragments with keyboard and Back/Forward.
2. Request an unknown URL and inspect the static host's actual not-found handling.
3. **Climax:** use the real base-aware Home link from 404, retaining preview/noindex/warning context rather than a blank screen or SPA rewrite.

Failure: wrong base, lost fragments, clipped focus or missing direct route is an implementation defect to F/U/page owner; report actual host/browser evidence. Do not invent a deployed URL or claim server redirects from static markup.

### Open decisions and verification boundary

<strong style="color:#B91C1C;">DATA REQUIRED — actual named journey protagonists and working contexts were not supplied; role-based flows are planning/test contracts, not user research.</strong>

<strong style="color:#B91C1C;">DATA REQUIRED — approved media/identity/contact/privacy/publication evidence and current field-specific business/tariff decisions remain outstanding. Keep typed point-of-use gaps; do not block local placeholder-driven implementation.</strong>

<strong style="color:#B91C1C;">DATA REQUIRED — CFG-01–04 repository/access/origin/base/deployment/content approvals remain prerequisites for public publication, not inferred from this design selection.</strong>

**Status remains review-ready / validation not-run.** Mechanical token/source/component/route coverage sanity checks are not specialist validation or browser evidence. Browser rendering, keyboard, screen reader, zoom/reflow, network/storage and print checks remain pending. The specialist reviewer gate has not been opted into; offer it before any costly reviewer dispatch. No business approval, implementation completion or deployment is certified by these documents.
