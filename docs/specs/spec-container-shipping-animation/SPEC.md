---
id: SPEC-container-shipping-animation
status: in-progress
implementation_status: in-progress
companions:
  - animation-plan.md
  - implementation.md
  - ../../ux-designs/ux-sattva-2026-12-05/DESIGN.md
  - ../../ux-designs/ux-sattva-2026-12-05/EXPERIENCE.md
  - ../../../stories.md
  - ../../architecture.md
sources: []
---

# Container Shipping — Form and Navigation Feedback

> Scoped animation contract. Read the companions for choreography, implementation boundaries and evidence. On 6 December 2026 the user authorised implementation, direct update of default branch `main` without a PR, and updating the existing deployed preview; no broader backend, domain or visibility change is included.

## Why

Realise the clarified request for boxes-to-container-to-shipping animation for enquiry-form feedback and the existing Logistics, Allied and Tariffs top-navigation links, not a standalone Home illustration or every site interaction, while preserving Option C and truthful business states.

## Capabilities

- id: CAP-1
  intent: Visitors receive illustrative feedback for enquiry-form outcomes and Logistics/Allied/Tariffs primary-header navigation.
  success: An eligible interaction triggers a short boxes-to-container-to-departure sequence without an extra Play click, live-shipping implication or artificial delay; all other links and browser-tab actions retain native behaviour.
- id: CAP-2
  intent: Visitors can skip nonessential motion without affecting their action.
  success: A one-shot sequence can be skipped; rapid interactions cancel/coalesce safely, and illustration replay never resubmits a form or repeats navigation.
- id: CAP-3
  intent: Visitors retain meaningful interaction feedback without motion or scripting.
  success: Reduced-motion, unsupported-script/API and print views retain actual form/tab/page feedback without movement, a stuck loader or a broken action.
- id: CAP-4
  intent: Visitors retain control when the scene is hidden or superseded.
  success: Hidden/disposed scenes and changed motion preferences cancel playback without automatic replay; old animation callbacks cannot overwrite new host state.
- id: CAP-5
  intent: The preview can include the scene without misleading operational signals or external services.
  success: No real/fake shipment data, owned-vessel/route claim, network integration, data collection, new runtime dependency or invented business fact is introduced.
- id: CAP-6
  intent: Agents can integrate the scene without overwriting each other's work.
  success: Artwork, controller, shared design and form/tab/navigation adapters follow separate owners and preserve existing APIs/content/data-gap states.

## Constraints

- Preserve Option C and its existing palette; bold-red gap/error states remain readable on white.
- No ambient autoplay, looping, audio, flashing, scroll-jacking or dependency on motion to understand content.
- Automatic playback after eligible enquiry feedback or a deliberate Logistics/Allied/Tariffs primary-header action is permitted; ambient page-load/hover/scroll playback is not.
- Preserve the existing route IDs and base-aware paths; interpret “traffics” as the existing Tariffs item, not a new page. Do not invent ARIA tabs or animate other menu/footer/card links.
- Invalid/pending/error forms cannot fabricate success. The current local-only demo remains labelled unsent; future real completion requires an authoritative accepted response.
- Tab selection, submission and navigation are never delayed to complete animation; preserve modified clicks, external links, downloads and browser new-tab behaviour.
- Remain static-Astro/GitHub-Pages compatible with an optional, local-only enhancement and no tracking/form/backend connection.
- Treat vehicle, short timing, box count and feedback presentation as proposed illustration parameters, not supplied operational facts.
- Keep the current hero/media/data requirements; do not conceal missing approved photography with animation.
- Amend prior motion/vessel restrictions narrowly before implementation; do not relax no-invention, publication or current project verification safeguards globally.

## Non-goals

- A live enquiry backend or a change to the site's production domain/repository visibility.
- Live tracking, booking, quoting, freight-rate calculation, real operating procedures, actual routes, fleet ownership, or performance claims.
- A full rebrand, stock/generated facility proof, new framework, 3D engine, remote animation service, or new automated test suite.
- A standalone Home showpiece, full-screen blocking preloader, new tab widget/router/storage mechanism, or guaranteed control of an actual browser-tab switch.

## Success signal

A permitted implementation demonstration shows the sequence responding to eligible form/tab actions without delaying them or misrepresenting their results; reduced-motion/unsupported cases retain correct feedback and native navigation. Distinguish build evidence from actual browser/manual review and cross-page feature support.

## Implementation choices

- Adopt the planned inline enquiry-feedback region and compact non-blocking navigation layer.
- Use an unbranded generic vessel and approximately 1.4-second choreography; these are illustration parameters, not missing company data.
- Use native progressive cross-document transitions; unsupported or skipped transitions retain instant ordinary navigation without motion.
