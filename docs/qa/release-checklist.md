# ST-026 Release Gate Checklist — Sattva Website Preview

**Gate date:** 2026-12-05 · **Gatekeeper:** Agent F (serial integration)
**Contract:** v1 (frozen ST-002; additive ST-021 lib) ·
**Design contract:** Option C — `docs/ux-designs/ux-sattva-2026-12-05/DESIGN.md`,
frontmatter `status: review-ready`, `updated: 2026-12-05`,
`visual_direction: selected-option-c`, `validation_status: not-run`
(browser/specialist validation explicitly NOT run — recorded limitation).

## VERDICT: GATE PASS — proceed to ST-027 (repo creation by coordinator)

No blocking implementation defects found. Two non-blocking tracked
defects (items 3b/3c) and the no-browser-verification limitation are
recorded verbatim below; the coordinator may spawn owner fixes for
3b/3c before or after ST-027 at their discretion. Outstanding
**business** data (item 6) does not block the preview.
No tests of any kind were created or run (user instruction);
evidence = typecheck + static builds + dist audits only.

| # | Gate item | Result | Evidence (counted from dist itself) |
|---|---|---|---|
| 1 | Clean verification | **PASS** | Node `v24.9.0`, npm `11.6.0`, Astro `v7.4.14`. `rm -rf node_modules dist .astro && npm ci` → 341 packages, 0 vulnerabilities. `npm run check` → 0 errors/0 warnings/0 hints (93 files). Root build → 31 pages. `ASTRO_BASE=/preview-fixture/` build → 31 pages, hrefs prefixed exactly once (e.g. `/preview-fixture/_astro/PreviewLayout.…css`, `/preview-fixture/review/#…`). Root build restored as final dist. |
| 2 | Route completeness (31 incl. 404 + 8 candidates; 15 source pages) | **PASS** | `dist` HTML = **31**, exactly the manifest set (`missing=NONE`, `extra=NONE` vs `config/routes.ts` paths; candidates present = 8). 15 captured source pages accounted in `/review/` coverage table ("All 15 captured source pages have an explicit preview destination" — present in dist; destinations §1→Home, §§2–5→About set, §§6–9→Logistics set, §10→Corporate Office, §§11–13→Allied set, §14→Tracking, §15→Contact, per ST-020). |
| 3a | Marker/issue integrity — registry vs dist | **PASS** | Registered issues (`ALL_ISSUES`, = unique `id="DATA-…"` anchors in `/review/`) = **255**. Unique `data-issue-id` markers in dist = **246**, occurrences = **861**, all 246 ⊆ anchors (markers-not-in-register = 0). Zero `"unresolved issue"` fail-visible fallbacks in dist (**0** files); zero `"unresolved asset"` (**0**). |
| 3b | R coverage orphans (3) — disposition | **PASS (page-rendered, not domain-walked)** | `DATA-TARIFFS-APPROVAL` → marker on `/tariffs/`; `DATA-TARIFFS-BENGALURU-IMPORT-DATE-MISMATCH` → markers on `/tariffs/` + `/locations/bengaluru/`; `DATA-TRACKING-PORTAL` → marker on `/tracking/`. All 3 are registered + anchored; they are orphans only of ST-020's domain-field walk (page-level rendering per ST-016/ST-019 design). Review page arithmetic: **255 = 245 domain-walked referenced + 7 excluded + 3 page-rendered orphans**. |
| 3c | Non-blocking tracked defect (2) | **TRACKED — non-blocking** | `DATA-GLOBAL-CONTACT-HOME-HEADER-LABEL` and `DATA-GLOBAL-IDENTITY-FACILITY-OPERATOR` are domain-walked-referenced (fields exist in `content/global`) and fully registered on `/review/`, but no page emits those two fields, so they have no point-of-use marker (anchors 255 = rendered 246 + excluded 7 + these 2). No value for either concept appears anywhere in dist (phone-like grep = 0; no operator names rendered), and sibling markers occupy the affected slots (footer/contact primary-phone conflict; candidate identity markers). Owner follow-up (G/J/P): render the fields or convert to explicit exclusions. Coordinator may spawn before ST-027 if applying the strictest §3 reading. |
| 3d | /review/ anchors + exclusions | **PASS** | Unique `id="DATA-…"` = **255** (= registered). Exclusion anchors = **7**: `DATA-ALLIED-ENGINEERING-MANAGEMENT-PANEL`, `DATA-FACILITIES-BENGALURU-PIN-COMMENTED-VARIANT`, `DATA-GLOBAL-SOCIALS-FOOTER-PLACEHOLDERS`, `DATA-HOME-STATS-AWARD-COUNT`, `DATA-HOME-STATS-CLIENT-COUNT`, `DATA-HOME-STATS-SOLAR-CAPACITY`, `DATA-PROOF-TESTIMONIALS`. Exclusions section present. |
| 4a | Safety greps — absent patterns | **PASS** | File/occurrence counts over all dist files: email-regex **1 occurrence, 1 file** (see 4b) · `tel:` **0** · `mailto:` **0** · `href="#"` **0** · `href="#0"` **0** · `example.com/org` **0** · canonical rel **0** · `og:` **0** · JSON-LD **0** · analytics/gtag/GTM **0** · fetch( **0** · XMLHttpRequest **0** · sendBeacon **0** · localStorage **0** · sessionStorage **0** · phone-like (`+91…`, 5+5 digits) **0** · tracking-portal IP `218.248.16.253` **0** · `http://` **0** (no insecure/working portal link; no raw-IP URL anywhere). |
| 4b | Safety grep hits — contexts (all benign by design) | **PASS with notes** | (i) Email-regex hit = `name@example.test` inside the request-quote demo's validation message (reserved `.test` domain, instructing test input — not a published address). (ii) `Lorem ipsum` ×1 + `Alex Jhon` ×1 in `/review/` = exclusion-ledger prose naming the discarded placeholder ("never reused as proof") — not reproduced testimonial content; absent from all other pages. (iii) `https://` ×13, all in `/tariffs/` = the 13 original-source PDF links, each a deliberate `rel="external"` anchor labelled "Original source — leaves preview…" (user-action only; nothing auto-loads). (iv) `<script>` ×1 (request-quote inline demo, 3,474 chars): `preventDefault` on submit, zero network/storage/location APIs — demo sends/stores/quotes nothing, confirmed in dist text. |
| 4c | Banner/noindex, tariffs, images, stray files | **PASS** | Banner text in **31/31** HTML (62 occurrences incl. footer repeat); robots `noindex, nofollow` **31/31**. Tariff rows: `data-tariff-record-id` = **13** on `/tariffs/`. `<img>` tags in dist = **0** (every media slot is a gap panel; zero remote src by construction). `find dist -name '*.md'` = **0** (M placeholder README removed from `site/public/`; dist now 31 HTML + 2 CSS only). No sitemap/CNAME/verification/XML files (**0**). |
| 5 | Contract/token consistency | **PASS** | Single lockfile `site/package-lock.json` (only lockfile under `site/`); fresh `npm ci` from it succeeded. `package.json` scripts = `dev, build, preview, check, verify` only; deps = `astro 7.4.14` + dev `typescript 6.0.3`, `@astrojs/check 0.9.12`; vitest/jest/playwright/mocha/cypress/testing-library grep = **0** in package.json + lockfile. Option C tokens in built CSS: brand-blue `#275aa9` present in `PreviewLayout` CSS; `.data-required` rules present (12 occurrences); data-required red `#b91c1c` present. ST-021 U-adoptions observed in-tree: PreviewLayout consumes `lib/metadata` constants + validation guard; ResponsiveAsset uses `getAssetById`; EvidenceLink uses `getAllowedHttpUrl`; locations titles carry the preview suffix. No fabricated/synthetic fixture text in dist (`fixture`/`synthetic`/`dummy` = 0). |
| 6 | Publishable-data statement | **PASS** | Spot-checks (dist text): **Home statistics** — no figures shown; location/storage rows are conflict/confirm markers, client/award counts are stated exclusions. **Bengaluru specs** — every row is a CONFLICT/CONFIRM marker (plot, acreage, capacities), zero values. **Tariffs intro** — "An inventory entry is not a current approved rate… no tariff rates are shown here" + `DATA-TARIFFS-APPROVAL` marker; no local files published. **Contact** — every value slot is a marker (38 markers on page), `tel:`/`mailto:` = 0, no map loaded. **Outstanding BUSINESS data (not blocking): 255 registered issues** (245 walked-referenced + 7 excluded + 3 page-rendered orphans; predominantly needs-confirmation/missing/conflicting/withheld, the large majority `publicationBlocked`) — areas/capacities/contacts/rates/identities all require owner evidence. **A marked gap ≠ fact verified**, and no marked gap is presented as verified anywhere. |
| 7 | Known-good artifact snapshot | **RECORDED** | Final root-base `dist/`: **33 files, 1,677,889 bytes** (31 HTML + 2 CSS: `PreviewLayout.…css` 12,235 B, `index.…css` 10,809 B), built 2026-12-05. Source snapshot: **92 files** under `site/src/`. **No git commit exists yet** — ST-027 creates the repo; rollback thereafter = redeploy prior commit artifact per `docs/deployment.md` (no DNS/CNAME involved). |

## Limitations recorded (not hidden passes)

- **No browser/keyboard/screen-reader/viewport/zoom/print verification**
  and no performance measurement were performed (user instruction:
  no tests of any kind; ST-022–ST-025 suites do not exist and will
  not be implemented). Stories ST-026 AC3's browser/accessibility
  evidence is therefore **unavailable by explicit user direction**,
  not passed. DESIGN.md itself records `validation_status: not-run`.
  ST-027's deployed-host smoke check remains a separate later step.
- ST-021 U-adoptions and locations-title fix are present in the
  current tree (verified by grep/title inspection above).
- Item 3c's 2 issues are the only registry entries without a
  point-of-use marker; exact IDs/owners recorded for follow-up.

## Gate outcome

**GATE PASS — proceed to ST-027 repo creation** (coordinator
executes `docs/deployment.md`: verify private-Pages plan first;
init git in this folder only; push the publishable allowlist;
never the source `.md` files, `stories.md`, or `work-status/`).
