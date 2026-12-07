---
title: Scoped shipping interaction feedback
type: feature
created: 2026-12-06
status: complete
baseline_commit: 0123dd40030ac039015f35ecf5801512a444bd1c
context:
  - site/src/styles/global.css
  - docs/specs/spec-container-shipping-animation/animation-plan.md
---

<frozen-after-approval reason="User requested implementation, direct default-branch push without PR, and deployed-site update.">

## Intent

**Problem:** The preview lacks the requested boxes → container → shipping animation on valid enquiry-demo input and top-menu navigation to Logistics, Allied and Tariffs.

**Approach:** Add a shared, small inline-SVG/Web Animations feedback component. Use local presentation events for the form and progressive native cross-document view-transition hooks for the allowlisted header links; preserve ordinary navigation as fallback.

## Boundaries & Constraints

**Always:** Preserve Option C tokens, all existing content/assets, noindex, base paths, native navigation and current unsent-demo wording. Keep animation around 1.4 seconds, skippable, reduced-motion aware and non-blocking. Only the mobile/desktop primary-header Logistics/Allied/Tariffs links qualify. Reduced motion, cancellation, hiding, unsupported APIs and rapid events must not break the underlying interaction. Store no form/interaction data.

**Ask First:** New dependency, router, browser storage, backend, production-domain/visibility change, force push, or changes outside the feature.

**Never:** Delay a request/navigation, animate every link, hijack modified/new-tab/download actions, simulate shipment delivery, send the demo form, introduce analytics or add test files/frameworks. No PR: user explicitly requested direct update of the existing default branch (`main`).

## Edge Cases

- Invalid inputs/reset: cancel any feedback, preserve errors/reset, do not animate success.
- Valid demo: render the exact local-valid message immediately; emit a value-free presentation event.
- Eligible native navigation: outbound page authorises transition only for a trusted plain header click to a different allowlisted destination; inbound ready transition starts decoration. No persistence or navigation interception.
- Other navigation/initial load/history: no shipping playback.
- Reduced motion/no JS/API unsupported: preserve static/ordinary behaviour.
- Repeated event/cancel/disposal: invalidate old completions and remove listeners/animations.

</frozen-after-approval>

## Code Map

- `site/src/layouts/PreviewLayout.astro`: both primary menus, shared head and floating feedback mount.
- `site/src/components/journeys/EnquiryDemo.astro`: existing validation/status/reset, no backend.
- New `site/src/components/animations/`: shared scene, wrapper, controller and early native-transition bridge.
- `docs/ux-designs/ux-sattva-2026-12-05/`: paired design/experience motion exception.

## Tasks & Acceptance

**Execution:**
- [x] Add local vector artwork, reusable feedback wrapper and cancellable controller without external resources or new dependencies.
- [x] Add synchronous head bridge for native pageswap/pagereveal support; only value-free transient memory may coordinate.
- [x] Mark exactly the three header destinations in both menus and mount feedback; do not mark footer/body links.
- [x] Hook valid demo feedback and cancel on invalid/reset; retain disabled-until-ready non-submit form safety.
- [x] Update feature/UX documentation with exact scope, implementation evidence and browser support limitations.
- [x] Apply review fixes (completion-API cleanup, `--space-4` padding, body-sized Skip label; the earlier offscreen guard was later replaced by the centred overlay) and verify feature-only: isolated HEAD export plus the six application files passed `npm run check` (97 files, 0 errors/warnings/hints) and root, `ASTRO_BASE=/preview-fixture/`, and restored-root builds (31 pages each); root output inspected (six valued header markers, unique clip IDs, hidden floating/inline states, exact unsent message, no storage APIs).
- [x] Commit only this feature to `main`, push, verify the `Pages` run for that SHA and fetch live HTML/assets. (Completed: `da4583b`; Pages run `47684472388` success including deployment; live home/request-quote/logistics pages and assets fetched.)
- [x] Browser verification of the final centred-overlay behaviour in Chrome, Firefox and WebKit; keyboard Skip path, reduced motion, eligible/non-eligible navigation and automated axe checks. Results below.

**Acceptance Criteria:**
- Given valid local inputs, when checked, then the unchanged unsent result appears immediately and one optional illustration plays without any data transport.
- Given ordinary primary-header navigation, when Logistics/Allied/Tariffs is selected, then navigation proceeds normally and supported native-transition browsers show the illustration.
- Given any other link, current URL, modifier, history action or initial load, when navigated, then no shipping feedback is triggered.
- Given reduced motion or unsupported APIs, when interacting, then the original form/navigation remains functional without motion.
- Given repeated triggers, reset, Skip, hiding or disposal, when cancellation occurs, then no stale completion, focus loss or stuck feedback blocks the user.

## Spec Change Log

Implementation approval came from the user's explicit implement/push request and clarification to update the default branch without a PR and update the deployed site. No additional business data was supplied.

2026-12-06 (follow-up): the user asked for the animation to appear in the middle of the screen as an overlay rather than at the bottom. Playback now renders as a centred fixed nonmodal overlay in both contexts (floating navigation presentation whenever visible; inline form presentation while playing, with the inline poster otherwise retained in the form). The previous inline viewport-bounds gating/IntersectionObserver are removed because the centred overlay is on screen regardless of poster position; hidden-document and reduced-motion guards remain. Presentation follows a loading-spinner pattern (full-viewport dim backdrop with the animation centred, dismissible by Skip/Escape) per user clarification after the first centred-panel version still read as bottom placement.

## Design Notes

The small navigation bridge must register in the head before pagereveal, remain independent of deferred component initialisation, and consume a successful transition readiness signal only once. Source pages skip native transitions for all nonallowlisted navigation; skipped readiness must not trigger incoming playback. Root snapshot animation must not obscure the SVG or delay navigation.

## Verification

- `npm run check` and `npm run build` in `site/`.
- `ASTRO_BASE=/preview-fixture/ npm run build`, followed by restoration of a root build.
- Static artifact/diff inspection; no test-suite or browser-pass claim.
- After authorised push, observe the Pages run and fetch live HTML/assets to establish deployed artifact presence, not visual/browser correctness.

Continuation verification (2026-12-06): feature-only export = committed HEAD (`0123dd4`) plus only the six application files, built in a temporary directory outside the shared workspace. `npm run check`: 97 files, zero errors/warnings/hints. `npm run build`: 31 pages. `ASTRO_BASE=/preview-fixture/ npm run build`: 31 pages with `/preview-fixture/` links. Restored root build: 31 pages. Root output inspected: exactly six valued `data-shipping-route` anchors (logistics/allied/tariffs ×2) and no footer markers; synchronous `pageswap` head script present; floating header instance starts hidden and inline demo instance visible; per-instance clip IDs unique; exact string "Demo inputs valid. Nothing was sent, stored, or quoted." present; no `localStorage`/`sessionStorage` in checked pages. This is static/typecheck/build evidence only — not a browser pass.

Browser verification (2026-12-06, final centred-overlay build): Chrome (system, headless via Playwright) passed **17/17** scripted checks: exact unsent message; one inline run then `completed`; no non-GET requests; no browser storage; decorative SVG and named Skip; invalid/reset cancellation; reduced motion; offscreen poster now plays as a fixed, centred, in-viewport overlay; initial load and non-eligible links stay `idle`; eligible desktop and mobile header links land normally and play; Skip restores focus without a hidden focus stop. Firefox 1572 and WebKit 2388 passed **14/14** cross-browser checks at 320/1440 px (Home, header navigation, Review reflow, valid demo, deck, no page errors). In those headless engines the header link landed with feedback `idle` (ordinary navigation), which is the documented fallback. Axe-core 4.11.0 found **0 violations** on Home, Tariffs, Review, Request quote and the deck at 390/1440 px after the preview banner was moved into a landmark. No screen-reader or manual accessibility audit was performed, and transition frames were not inspected frame-by-frame.

## Review Findings / Handoff

The user requested a written progress/remaining-work handoff before completion. See [ANIMATION_HANDOFF.md](../../../ANIMATION_HANDOFF.md) for current state, exact feature paths, concurrent edits to exclude, verification evidence and authorised push/deployment steps.

- **Superseded by centred overlay (user request, 2026-12-06):** the earlier offscreen-playback fix (retained IntersectionObserver state plus synchronous inline bounds check in `play()`) was removed when playback became a centred fixed overlay — the animation is on screen regardless of inline poster position. Form status text is still set before the presentation event, so it renders whether or not the illustration plays.
- **Resolved, conditional medium:** each `Element.animate()` handle is registered in `handles` immediately after creation and before `Animation.finished` is read; a missing completion promise throws into the outer catch, which cancels every created handle (`clearHandles()` also isolates per-handle cancel failures).
- **Resolved, small design alignment:** panel padding is now `var(--space-4)` and the Skip button uses `1rem`; caption/provenance text remains `0.875rem`.
- **Unverified browser hypothesis:** root transition snapshots hidden by CSS could produce a blank frame in some implementations; no browser evidence establishes this. Do not claim a defect or a pass without verification. Treatment left unchanged.
- Blind, acceptance and edge-case static reviews are complete; the fixes above were applied 2026-12-06 and verified feature-only in an isolated export (see Verification). Shared-workspace builds were not used to certify this feature. Browser verification of the final overlay build is recorded above; it is not a screen-reader or manual accessibility sign-off.
- Completed for `da4583b`: committed and pushed directly to `main` without a PR; Pages run `47684472388` for that exact SHA succeeded (validate + deploy jobs); live home, enquiry and logistics pages and generated assets were fetched and inspected. Only explicit feature paths were staged in that commit; the UX contracts were staged hunk-filtered to animation changes only (the concurrent preview-media hunks were subsequently committed by their owner in `b44018a`). The centred-overlay follow-up above is included with this note.
- Completed for `2ccd15a` (centred overlay): pushed to `main`; Pages run `47723511617` succeeded including deployment. The overlay, reduced-motion, Skip-focus, eligible/non-eligible navigation and cross-browser fallback results above apply to this build.
- Live verification after the landmark/evidence commit `aa3e45b` (Pages run `47724185900`): valid demo shows the exact message, plays a fixed centred overlay and reaches `completed`; eligible mobile navigation lands and plays; live axe-core reports 0 violations on five key routes at 390/1440 px.
