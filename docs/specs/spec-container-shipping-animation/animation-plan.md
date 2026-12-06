---
title: Container Shipping — Form and Navigation Feedback Animation Plan
status: in-progress
scope: enquiry-form-feedback-and-logistics-allied-tariffs-header-navigation
visual_direction: selected-option-c
implementation_status: in-progress
business_data_required_for_unbranded_version: false
---

# Container Shipping — Form and Navigation Feedback

## 1. Outcome

Add a short, reusable interaction animation showing **boxes entering a container → doors closing → the container being shipped**. For now, use it only for **enquiry-form feedback** and the top navigation links **Logistics, Allied, and Tariffs**, not as a standalone Home section or a site-wide effect on every interaction.

It should reinforce the transportation/shipping theme while keeping Option C's existing blue-and-white design. It is an illustrative interaction cue—not shipment tracking, proof an enquiry was delivered, an actual operation, a service guarantee, or evidence that Sattva owns vessels.

**Implementation authorised on 6 December 2026:** the user requested implementation, direct default-branch update without a PR, and an update of the deployed site. The repository's default branch is `main`. This document preserves the design/engineering plan; actual verification and deployment evidence belong in `implementation.md`. No new dependency, test suite or live form backend is authorised.

### Confirmed versus proposed

- **Requested:** boxes are added to a container, followed by shipment; create a Markdown plan.
- **User clarification:** the animation is used when someone submits a form or clicks a new tab. This supersedes the initial proposal for a dedicated Home illustration.
- **Latest scope:** form submission feedback and switching through the top-level **Logistics / Allied / Tariffs** navigation. “Traffics” is interpreted as the existing **Tariffs** item; do not invent or rename a page.
- **Already selected:** Option C, the current site's colours, no invented business facts, and bold-red missing-data states.
- **Proposed engineering/design choices:** a schematic vessel, a compact feedback panel, three illustrated boxes, and one approximately **1.4-second** playback. These are animation parameters, not business data or operating times. The earlier 7.5-second demonstration is superseded because it is too slow for routine interaction feedback.
- **Navigation meaning resolved:** the named “tabs” are the existing header page links, not browser tabs or new ARIA tab panels. Keep their anchor/navigation semantics; do not turn them into a new tabbed interface.
- **Business facts:** none are needed for an unbranded conceptual illustration. Do not attach real locations, customers, routes, capacity, cargo contents, tracking references, ownership claims, or real-world durations.

## 2. Placement and design integration

**Form placement:** a compact inline feedback region beside/below the enquiry form's actual status message, outside its action button and input labels. In the current site this is the local-only demo at `/request-quote/`; this plan does not create a real submission backend.

**Header navigation placement:** a small non-blocking transition layer associated with navigation through Logistics, Allied, and Tariffs, subject to the static multi-page feasibility gate in §6. Do not add an illustration section to each destination or cover the navigation/content with a blocking loader.

These are real page links, so the destination must load normally without waiting for the scene. The visual layer must not alter link semantics, browser history or page heading/focus behaviour.

### Exact initial trigger allowlist

Resolve destinations through the existing route manifest and base-path helpers:

- Header **Logistics** → route ID `logistics`, path `/logistics/`.
- Header **Allied** → route ID `allied`, path `/allied/`.
- Header **Tariffs** → route ID `tariffs`, path `/tariffs/`.

Desktop and mobile primary-menu versions use the same allowlist. Eligible ordinary same-window clicks to a different destination trigger the proposed enhancement; clicking the already-current URL does not replay it.

Initial scope excludes Home, Locations, About, Contact, Tracking, Review, footer links, breadcrumbs, service/candidate cards, arbitrary in-page tabs, browser tab switching, modified clicks, downloads and external links. Do not attach a generic effect to every anchor or form on the page.

The component contains:

1. A small white, square-edged SVG scene.
2. A short caption such as **“Illustrative interaction animation — not live shipment activity.”**
3. The actual form outcome or destination page heading, independently readable and never supplied by the animation controller.
4. A native **“Skip animation”** control while playing. An optional **“Replay illustration”** control may be provided in a demo/review context; it never repeats a form submission or navigation.

Rules:

- Keep the selected blue lead/white media pairing and service-grid hierarchy.
- Do not replace an unresolved photograph, logo, or asset-permission marker with animation and pretend the original requirement is satisfied.
- Do not animate the H1, preview banner, navigation hit targets, CTA targets, red data markers, or page layout.
- Use the same reusable component/controller for the enquiry-feedback host and allowlisted header links. No dedicated Home section or hero/media replacement is required.
- Do not add a fake shipment result to Tracking. On a form, keep the real/demo outcome explicit; the shipping metaphor is not a success signal by itself.
- The scene must never block typing, clicking another tab/link, reading a result, or moving keyboard focus. Do not delay network submission or navigation to show it.

### Trigger contract

- **Invalid form:** show the real validation errors; do not play the completed shipping sequence.
- **Current local-only enquiry demo:** after local validation succeeds, immediately show the existing explicit demo-valid message and play the illustration once. Keep **“Nothing was sent, stored, or quoted”** visible. Never relabel this as a successful real submission.
- **Future live form:** only an authoritative accepted response may trigger the completion animation. A click, locally valid input, timer or animation completion is not evidence of acceptance/delivery. Pending, failed, cancelled or timed-out requests retain their real states and do not play a fabricated success sequence.
- **Allowlisted top-navigation link:** navigate immediately to Logistics, Allied or Tariffs; use an approved supported transition mechanism if feasible. Unsupported browsers fall back to ordinary instant navigation. The destination's normal current-page/heading/focus semantics remain intact.
- **Other website links or in-page tabs:** no shipping animation in this first scope.
- **Browser new tab / modified click / external link / download:** preserve native behaviour and destination. Do not intercept Ctrl/Cmd-click, middle-click, `target="_blank"`, Back/Forward or an external destination to force the effect.

### Narrow amendment to the current UX rules

The existing design/experience contracts reject invented vessel imagery, autoplay, and unnecessary motion. The clarified request permits a **short, clearly labelled animation in response to a user's form/tab/navigation interaction**, not ambient autoplay, real fleet imagery, or an operational claim.

Before implementation, U must document this narrow exception in both peer contracts. Preserve prohibitions on fake tracking, fabricated facts, page-load/hover/scroll autoplay, parallax, counters and misleading stock imagery. Do not weaken those rules globally.

## 3. Storyboard and proposed timing

Timing and box count below are animation parameters only. They must not be displayed as container capacity, loading speed, ETA, or real operational performance.

### Idle — before an eligible interaction

- Show an open, unbranded container and three simple carton shapes.
- Keep any mounted scene still; alternatively leave its reserved feedback region quiet until an eligible interaction.
- The real form/tab content is usable independently of animation.
- No separate Play click is required after the form/tab action. No loading spinner, invented progress percentage, or fake operational status.

### Beat 1 — boxes enter the container: 0–0.55 seconds

- Move the carton shapes into the container one after another using a small, smooth horizontal/lift movement.
- Shapes settle without bounce, shaking, physics simulation, or strobing.
- Use container masking/clipping so loaded boxes appear inside rather than floating over its walls.
- Do not add barcodes, addresses, weights, parcel labels, commodity names, or a capacity meter.

### Beat 2 — doors close: 0.55–0.75 seconds

- Close the two simplified door shapes with a restrained 2D motion.
- Do not display “customs cleared”, “insured”, “secure”, “approved”, or any certification state.
- This is a visual transition, not a representation of a real safety or customs procedure.

### Beat 3 — container moves into departure position: 0.75–1.0 seconds

- Reveal a simple, unbranded vessel silhouette and position the same closed container on its deck.
- Use a schematic transition; do not depict a specific port, crane, facility, owned ship, shipping line, or route.
- Keep only one visible container/cargo set; avoid ghost duplicates or boxes left floating outside after the transition.

### Beat 4 — departure: 1.0–1.4 seconds

- Move the vessel and container together towards one side of the panel.
- Stop while the vessel/container remain visible, so the final scene is meaningful rather than an empty panel.
- No camera shake, moving background, looping waves, zoom/parallax, or map.
- Finish or settle unobtrusively without replacing the actual form outcome or tab/page heading. If a scene-only status is needed, use **“Illustration complete”**, never “Shipment completed”, “Delivered”, or a simulated tracking result.

### Completion and repeat interactions

- Settle at a final frame or dismiss the decoration without stealing focus. Do not loop, wait out a minimum duration, or gate content on animation completion.
- A fresh eligible interaction cancels the old run and starts at most one new run; do not queue several shipping sequences.
- Optional replay resets all transforms, visibility and handles and affects the illustration only—not the form, request or navigation.
- Decorative movement never changes nearby content height or pushes controls around.

## 4. Visual language

Use the existing CSS variables from `site/src/styles/global.css`; no new brand colours:

- `--color-brand-blue` (`#275AA9`): container body, structural accents and primary control.
- `--color-ink` (`#272627`): meaningful outlines and vessel shape.
- `--color-header` (`#383847`): optional dark neutral detail.
- `--color-canvas` (`#FFFFFF`): panel, carton faces, inverse text and gap backing.
- `--color-panel` (`#FBFBFB`): optional supporting surface.
- `--color-divider` (`#EEEEEE`): decorative separators only; not the only boundary of an essential control or meaningful shape.
- `--color-supporting-ink` (`#4C4C58`): readable labels/caption.
- `--color-data-required` (`#B91C1C`): unresolved approval/data text or genuine errors only—not boxes, decoration, marketing buttons, or a “shipping” status.

Use simple flat vector shapes, restrained container ribs and existing typography/spacing/radius tokens. No photorealistic port, gradients, glow, 3D engine, branded vessel, or brown/orange “cardboard” palette expansion.

**Accessibility:** meaningful outlines and controls need appropriate contrast; a light decorative divider is insufficient. Blue text on charcoal is not an acceptable small-text combination. Keep every required red marker on a white backing.

## 5. Interaction and accessibility

### Playback policy

- Start once from an eligible **enquiry-form outcome or allowlisted header-link interaction**; do not require an extra Play action.
- No ambient autoplay on load, hover, scroll or viewport entry; no infinite loop.
- Target approximately 1.4 seconds, with a proposed hard cap of 1.8 seconds for normal playback. These are technical limits, not real-world timing data.
- Keep a native **“Skip animation”** action available; skipping must not cancel, repeat or change the underlying form/navigation outcome.
- Cancel animation on document visibility loss, scene removal or route disposal. Returning does not replay it.
- Retain underlying form/tab focus. If the Skip control is focused, do not remove it from the DOM until focus safely leaves; no inaccessible timed-dismissed control.
- A playback/API failure suppresses the decoration or shows a static scene; the actual form outcome and navigation still work. Do not show a business error solely because decorative motion failed.

### Reduced motion

- With `prefers-reduced-motion: reduce`, perform the real form/tab action normally but skip movement; show a static icon/scene if useful.
- The independent form-status message or new panel/page heading remains the meaningful feedback. A static three-step explanation may appear in a component review/demo, not as unnecessary content on every tab click.
- If the preference changes while playing, stop/cancel motion immediately and show the static equivalent; switching it back must not start playback.
- Do not offer a default “ignore reduced motion” switch in this scope.

### No JavaScript, browser support, and printing

- Server-rendered HTML contains useful form/tab content and any static artwork/caption; no form or navigation action depends on animation script initialisation.
- Motion controls are hidden or noninteractive until ready. Use native `type="button"` for Skip/Replay; neither submits a form.
- If scripts/APIs fail, preserve the existing no-JS form-demo restrictions, standard links and native page navigation; no stuck overlay or broken Play affordance.
- Print meaningful form/tab/page content; omit transient decoration and controls, or retain only a static scene when deliberately useful.

### Assistive technology

- Actual form feedback, tab selection and page headings convey the action's result independently of SVG movement.
- Treat decorative SVG motion as `aria-hidden="true"` and nonfocusable; keep controls/caption in ordinary accessible HTML.
- Do not announce every carton movement, frame, or timeline tick.
- Existing accessible form feedback may announce the real result; do not add a second live region announcing an ornamental “shipment”. Tab selection/route focus semantics remain owned by their host, not the animation.
- Preserve keyboard operation, visible focus, readable text and preferred 44px control targets.
- No sound, flashing, drag-only interaction, scroll-jacking, or essential action inside the moving scene.

## 6. Proposed technical approach

### Preferred implementation

Use **local inline SVG + scoped CSS + a small TypeScript controller using the Web Animations API**.

Why:

- Works with the existing static Astro build and GitHub Pages.
- Keeps artwork sharp at different widths.
- Allows coordinated start/cancel/skip/replay without unrelated CSS timers.
- Requires no additional runtime package, remote player, React hydration, Canvas/WebGL, GSAP, Lottie/CDN, video, or generated imagery.

### Proposed file ownership

- **Artwork owner M:** new `site/src/components/animations/ContainerScene.astro`, containing static inline SVG only. This is an explicitly proposed, narrow new ownership boundary; agree it before editing.
- **Motion owner:** new `site/src/components/animations/ContainerShippingAnimation.astro`, `container-shipping.controller.ts`, and `container-shipping.css`. Only this owner writes the wrapper/controller/scoped motion styles.
- **Journey owner J:** the form-feedback adapter in `site/src/components/journeys/EnquiryDemo.astro`. Hook the successful local-validation branch while preserving its non-submit demo controls and exact unsent wording; do not fabricate a submit response.
- **Shared shell/navigation owner U with F:** the allowlisted header adapter in `site/src/layouts/PreviewLayout.astro` or a narrowly scoped helper. Reuse the three actual primary-menu route IDs for both desktop/mobile versions. S/A/T page owners do not each install a competing global click listener.
- **Shared-design owner U:** peer-contract additions and any truly shared style/token change. Do not change `global.css` from the motion/artwork lane.
- **Integrator F:** dependency/build configuration only if necessary; the preferred approach needs no new package.

The proposed wrapper accepts a required unique `instanceId` and a feedback context such as `demo-form` or `header-navigation`; `accepted-form` is reserved for a separately approved future live form. Navigation may carry only an allowlisted UI route ID. Never pass field values, shipment data or server payloads. These are new local parameters, not changes to frozen `MissingData`, `ResponsiveAsset`, form or routing APIs.

### Static-page navigation feasibility

The current site is a static multi-page Astro site. Animation started in an outgoing document can be interrupted by native navigation.

- Same-document enquiry feedback is the straightforward form integration.
- The requested Logistics/Allied/Tariffs switches are cross-document page navigations, not existing tab panels. First assess an opt-in, same-origin cross-document View Transitions enhancement scoped to those primary-header actions. Feature support, click-origin eligibility and a suitable shipping-scene effect must be demonstrated, not assumed.
- If that enhancement cannot preserve immediate native navigation/accessibility, use ordinary navigation without the effect. Do not claim page-transition coverage from an outgoing animation that never finishes.
- Do not silently add Astro `ClientRouter`, a SPA router, history interception, destination query flags, cross-tab messages or session/local storage to force playback. Those require a separate architecture/privacy decision.
- Cross-origin links, downloads and real browser new tabs remain outside the guaranteed animation scope. There is no general website API for animating another browser's tab-switch action.

### SVG/controller contract

Agree stable local selectors for carton groups, container, door groups, vessel, and the combined departure group before artwork/controller work runs in parallel.

- Scope selectors inside the current component root.
- Prefix SVG clip/mask/title IDs with the supplied instance ID; multiple instances must not collide.
- Keep intrinsic `viewBox`/aspect ratio and reserve panel space in the server-rendered layout.
- Use transforms and discrete visibility changes, not animated layout properties, repeated DOM reconstruction, SVG filters or heavy stroke-dash tracing.
- Keep the container/cargo attached to the departure group during the final beat.
- Do not reparent live DOM or leave duplicate containers merely to fake transfer.

### Controller behaviour

Use explicit states: **idle / playing / completed / skipped / reduced-motion / unavailable / disposed**. Request acceptance/errors and selected tabs are host states, never inferred from this state machine.

- Create one coordinated timeline across animation handles; do not chain uncontrolled `setTimeout` calls or perpetual frame loops.
- Use a run/generation token so completion from a cancelled earlier run cannot overwrite a new form/tab event, reduced-motion state or actual host outcome.
- Handle rejected cancellation/completion promises without console errors.
- Coalesce repeated triggers; a new eligible interaction cancels old handles before reset. Never resend a form or repeat navigation from an animation handler.
- Register visibility, intersection and reduced-motion listeners once per instance; feature-detect optional APIs.
- On disposal/navigation, cancel handles, disconnect observers and remove listeners. No leaked timers or post-disposal UI updates.
- Missing `IntersectionObserver` must not prevent the actual interaction; document the simpler visibility/disposal fallback.
- Animation completion callbacks are presentation-only. They never set a form to accepted, mark a shipment sent, activate a delayed tab or perform a delayed navigation.
- Do not put animation progress, trigger data, field values or controls into analytics, network requests, cookies, local/session storage, or URL parameters.

## 7. Responsive layout and performance

- Use a fluid SVG with no fixed page-width overflow; keep external controls/caption readable at 320px and at text zoom.
- Prefer the same simple scene on mobile, not a separate complex animation asset.
- Keep feedback/Skip controls readable on narrow screens; preserve the host's reading/focus order.
- Keep all movement within the scene's clipped artwork region, never clip surrounding control focus rings.
- Reserve aspect-ratio space before enhancement; starting playback must not shift the page.
- Never animate a hero LCP image, introduce a mandatory preloader, or block a form result, selected tab or destination page.
- Load the small local controller only on eligible interaction hosts; any cross-page enhancement is a separately gated integration decision, not automatic initialisation across all 31 routes.
- **Proposed budget:** at most 30KB gzip incremental combined SVG/controller/styles, zero new runtime dependencies, and no automatic third-party requests. This is a target to measure—not an observed result.
- If the implementation exceeds budget or strains representative mobile use, simplify artwork/timing first. Do not add a large library for decorative motion.

## 8. Parallel-agent implementation slices

These are animation work slices, not resets of the existing ST-001–ST-028 records. Implementation is now authorised; completion claims require the evidence recorded in `implementation.md`.

### ANIM-01 — Approve the motion contract and narrow UX amendment

- **Priority / owner:** P1 / U with J, F and motion-owner input.
- **Dependencies:** this plan and the selected Option C contracts.
- **Outputs:** agreed short storyboard, trigger/outcome semantics, selector/instance contract, native-navigation feasibility decision, and a paired `ContainerShippingAnimation` entry in DESIGN/EXPERIENCE.
- **Done when:** form-demo versus real accepted response is explicit, the Logistics/Allied/Tariffs primary-header allowlist is enforced, and motion cannot delay an action, invent a success, hide a gap or bypass reduced motion. Existing shared APIs remain unchanged.

### ANIM-02 — Create the static scene and non-motion equivalent

- **Priority / owner:** P1 / M.
- **Dependencies:** ANIM-01.
- **Outputs:** only the M-owned scene file and any agreed locally authored vector source.
- **Done when:** the conceptual cartons/container/vessel use existing tokens, agreed selectors/unique IDs, no third-party assets/brands/data, and a useful poster/static sequence.
- **Parallel boundary:** can run alongside ANIM-03 after the scene/controller interface is frozen.

### ANIM-03 — Implement short interaction-triggered playback

- **Priority / owner:** P1 / dedicated motion owner.
- **Dependencies:** ANIM-01; integrate ANIM-02 before completion.
- **Outputs:** only the wrapper, TypeScript controller and scoped motion stylesheet.
- **Done when:** eligible events trigger one short run; Skip, superseding events, cancellation/error cleanup, visibility/disposal and reduced-motion handling preserve the real host result and no-JS/unsupported behaviour.
- **Parallel boundary:** develop against the agreed structural interface, not fabricated application/business records or another agent's files.

### ANIM-04 — Wire enquiry feedback and the three header-navigation targets

- **Priority / owner:** P1 / J for enquiry feedback; U/F for the approved shared header-navigation enhancement.
- **Dependencies:** ANIM-02 and ANIM-03.
- **Outputs:** separately owned host adapters and minimal mount points in existing eligible components. Split the role-specific changes into independent branches/files; no shared-file contention.
- **Done when:** invalid/error/pending forms never show fictitious completion; demo-valid is labelled local-only; only Logistics/Allied/Tariffs primary-header navigation is eligible; native navigation is never delayed; all excluded links/modified/browser-tab actions are untouched.
- **Constraint:** no dedicated Home section, hero/media replacement, new tab widget, new route, schema/router/storage change, dependency edit, live form backend or deployment hidden in this task.

### ANIM-05 — Verify and hand off

- **Priority / owner:** P1 / F for integration/build; independent reviewer for permitted manual inspection.
- **Dependencies:** ANIM-04.
- **Outputs:** build/check evidence, manual-review notes if authorised, measured payload, known limitations and scoped diff.
- **Done when:** the acceptance checklist below passes or remaining limitations are explicitly recorded; no browser/performance/accessibility pass is fabricated.
- **Existing project policy:** architecture currently records no added test suite/framework. Do not create automated tests/runners as part of this plan or implementation without separate authorisation. Typecheck/build and any authorised manual inspection are not a test-suite claim.

**Merge order:** ANIM-01 → ANIM-02 and ANIM-03 in parallel → ANIM-04 host adapters → ANIM-05. Use one writer per file; J/U/F alone change their existing owned integration paths.

## 9. Acceptance and review checklist

- [ ] Boxes visibly enter the container, doors close, the same container reaches the schematic vessel, and vessel/container depart together.
- [ ] The scene is explicitly illustrative, unbranded, and contains no real/fake shipment data, operational guarantee, ownership/route/capacity claim, or “Delivered” state.
- [ ] Existing Option C colours, typography and square modular treatment are preserved; red is reserved for actual gaps/errors.
- [ ] Eligible enquiry feedback or ordinary primary-header navigation to Logistics, Allied or Tariffs triggers the sequence without an extra Play click; ordinary load/hover/scroll does not.
- [ ] Desktop/mobile primary menus share the same three-destination allowlist; current-URL clicks, footer/breadcrumb/card links and all other navigation remain unanimated.
- [ ] Local-demo feedback explicitly says nothing was sent; a later real accepted-form trigger requires authoritative acceptance, never a click or timer.
- [ ] Invalid, pending, failed, cancelled and timed-out form states remain truthful; the animation never changes the real request outcome.
- [ ] Tabs/links update or navigate immediately. No artificial wait, minimum loader time, delayed form request, content lock or fake progress is introduced.
- [ ] One short run finishes without looping; Skip is keyboard-accessible; rapid triggers cancel/coalesce safely and replay never repeats the underlying action.
- [ ] Hidden/disposed/offscreen scenes cancel; returning does not automatically replay.
- [ ] Reduced motion at load or changed during playback stops movement and exposes equivalent static content.
- [ ] Without JS/animation support, form-demo safety and native navigation remain correct; there is no stuck loader or unavailable-only path.
- [ ] Caption, steps, status, focus and controls remain accessible; no frame-by-frame screen-reader noise, flashing or sound.
- [ ] Scene/control layout works at narrow widths, zoom and print without hiding existing content or clipping focus.
- [ ] No additional package, third-party request, storage, analytics, form action or fake tracking flow is introduced.
- [ ] Feedback space/overlay treatment does not shift or obscure important content; handles/listeners clean up and actual payload is recorded against the proposed budget.
- [ ] Native new-browser-tab/modified-click/external/download behaviour is preserved; unsupported cross-page animation falls back to instant navigation.
- [ ] Existing `npm run check` and `npm run build` succeed when implementation is performed; no claim that those prove browser accessibility or rendering.
- [ ] All existing asset/data gaps, route/base handling and preview/deployment safeguards remain unchanged.

**Verification status:** implementation is in progress. Do not infer browser/accessibility verification or successful deployment from a build; consult `implementation.md` for actual results.

## 10. Implementation choices and remaining data

The following are engineering/design choices carried forward by the user's request to implement this plan—not invented company facts:

- **Resolved trigger scope:** enquiry feedback plus the existing Logistics/Allied/Tariffs top-navigation links. No additional browser-tab or in-page-tab feature is planned.
- **Presentation:** compact inline enquiry feedback and a non-blocking header-navigation feedback layer; no full-screen blocking loader.
- **Departure:** generic unbranded vessel schematic, not a real fleet/route claim.
- **Motion:** three schematic boxes, approximately 1.4 seconds, cancellable and reduced-motion aware; these remain illustration parameters, not business metrics.
- **ANIM-BRANDING, only if requested later:** <strong style="color:#B91C1C;">DATA REQUIRED — approved logo/artwork rights and explicit permission before branding the container/vessel or depicting any real operation. The proposed unbranded version needs none of those business details.</strong>

No made-up shipping data is necessary for the unbranded version. The user separately authorised updating the existing deployed preview; no production-domain or repository-visibility change is included.

## 11. References

- [SPEC.md](SPEC.md) — concise capability/constraint contract for this animation.
- [Selected visual contract](../../ux-designs/ux-sattva-2026-12-05/DESIGN.md).
- [Experience contract](../../ux-designs/ux-sattva-2026-12-05/EXPERIENCE.md).
- [Implementation stories](../../../stories.md) — existing agent ownership and preview rules.
- [Architecture](../../architecture.md) — static build, actual frozen interfaces and current verification policy; recheck current status before implementation.

The new animation request is a narrow planned extension of those documents. This change does not silently rewrite them or mark any prior implementation work incomplete.
