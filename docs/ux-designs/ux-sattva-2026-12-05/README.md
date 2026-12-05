# Sattva selected visual direction — Option C

**Status: Option C selected by the user; both contracts are review-ready.** Visual selection is not business-data approval or production-deployment permission.

## What is fixed

- The user's transportation/shipping direction.
- The current site's blue, charcoal, white and light-grey palette, rather than a rebrand.
- Existing no-invented-data, bold-red-gap and static-preview requirements from `stories.md`.
- Option C's white masthead, blue lead/white media pairing, structured service grid and clear information bands.

## Selected reference

Open the focused [Option C Home reference](mockups/home-option-c.html). The original [three-option comparison](.working/directions.html#option-c) remains discovery history; A and B are not alternative implementation defaults.

The missing-photo areas are deliberate data/permission gaps, not finished marketing artwork. The selected Home composition anchors the shared visual grammar; other page families follow the peer contracts unless a further visual reference is requested.

## Files

- [Decision log](.decision-log.md) — confirmed requirements and open choices.
- [Palette evidence](.working/palette-evidence.md) — source CSS roles and calculated contrast.
- [Source/constraint extraction](.working/source-extract.md) — content and implementation requirements.
- [DESIGN.md](DESIGN.md) — visual identity, shared tokens, selected composition and component rules; its frontmatter records review status.
- [EXPERIENCE.md](EXPERIENCE.md) — navigation, page families, states, interactions, accessibility and source-defined task flows; its frontmatter records review status.

## Agent handoff

- `stories.md` now links the selected contracts and adds Option C acceptance criteria for the shared shell, media, Home, accessibility review and integration.
- U owns implementation of shared visual tokens/layout/primitives; page agents consume them, rather than inventing different palettes.
- F owns frozen APIs/build/deployment configuration. The design pass does not rename the existing contract-v1 interfaces or alter working application code.
- Story statuses remain initial planning entries; actual progress belongs in `work-status/` and `docs/architecture.md`.

## Remaining review

Specialist validation is optional and has not been run. Browser rendering, keyboard/reflow/assistive-tech and print behaviour require actual evidence. The original comparison passed static structure/palette/link checks only.

Mechanical contract checks passed: all 145 token references resolve, 19 component/pattern names match across both documents, all 31 planned route entries are covered, and source/reference paths resolve. These checks do not certify implemented application behaviour or accessibility.

Home is visually referenced. Service/candidate/tariff, About/Allied, Contact, local-demo, Tracking, Review and 404 compositions are contract-defined rather than separately mocked. Additional mocks can be requested where behaviour or layout needs further clarification.

No production site or GitHub deployment is changed by these artifacts. An offline HTML comparison is not proof of application functionality, business approvals, or browser-test completion.
