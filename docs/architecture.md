# Sattva Website Preview — Architecture (ST-001 / ST-002)

Status: foundation frozen as **contract v1** at ST-002 handoff (Agent F);
ST-021 (2026-12-05) adds the metadata helper/rules (§3.7, additive — no
contract shape changes) and the asset registry loader (§3.5 amendment).
**ST-026 release gate (2026-12-05): PASS** — see
`docs/qa/release-checklist.md` for the evidence table (31/31 routes,
255 registered issues, safety greps, artifact snapshot). Two
non-blocking tracked defects (walked-but-unrendered issues
`DATA-GLOBAL-CONTACT-HOME-HEADER-LABEL`,
`DATA-GLOBAL-IDENTITY-FACILITY-OPERATOR`) are recorded there with
owners; no browser verification has been performed (user no-tests
instruction; DESIGN `validation_status: not-run`).
No git commit, push, repository creation, or deployment has occurred
(ST-004 workflow files are inert until the coordinator creates the
private repo after the ST-026 gate — see docs/deployment.md).
No tests added, per explicit user instruction — verification is typecheck + static build only.

## 1. Repository safety and deployment blockers (read first)

- The containing Git root observed locally is the broad
  `/Users/ananthnarasimhan/Desktop` repository, **not** this website folder.
  Nothing was `git init`/`add`/`commit`/`push`ed by ST-001/ST-002, no
  GitHub repository was created, and nothing was deployed.
- A dedicated publishing-repository boundary is **NOT yet approved**.
  Local work is confined to this folder's future `site/` project.
- The three source documents (`stories.md`, `action_tobe_performed_final.md`,
  `sattva-website-content.md`, plus the inherited `action_tobe_performed.md`)
  are read-only inputs. They must NEVER be committed to the future public
  publishing repository or published as part of `site/dist/` (they contain
  review-only material). Only reviewed preview code and publication-safe
  content may be copied into a future dedicated repository, and only the
  built `site/dist/` may be uploaded for deployment.
- Public deployment remains **blocked** until all of these resolve:
  - **CFG-01:** approved GitHub account/organisation and dedicated repository name.
  - **CFG-02:** approved repository visibility, Pages availability/plan, and
    whether the preview may be publicly accessible.
  - **CFG-03:** actual Pages origin/base URL, deployment branch, and the
    authorised person who can enable Pages/Actions.
  - **CFG-04:** approval of the exact content/assets that may be republished
    in a public preview or public repository.
- Preview-wide rules from stories.md §2/§3 still apply to every later story:
  banner "Website preview — content requires review; not for operational
  use." on every page, `noindex, nofollow` on every HTML page (including
  404), no invented business facts, bold-red text-labelled markers at the
  point of use for every unresolved value. `noindex`, an obscure URL, and a
  private repository are not guarantees of privacy.

## 2. Technical baseline (ST-001)

- **Astro + TypeScript, fully static output** in `site/`. No server
  adapter, no PHP, no database, no API keys, no UI framework, plain CSS
  (owned by Agent U later — no global styles exist yet).
- Pinned versions (installed for real; `site/package-lock.json` is the
  single lockfile and must be committed-ready in the future repo):
  - Node `v24.9.0`, npm `11.6.0` (local environment used)
  - `astro` `7.4.14` (requires Node `>=22.23.4`; recorded in `engines`)
  - `typescript` `6.0.3` (satisfies `@astrojs/check`'s peer range `^5 || ^6`)
  - `@astrojs/check` `0.9.12`
  - No test framework or test-runner dependency is present.
- `site/astro.config.mjs`: `output: "static"`, `trailingSlash: "always"`,
  directory-format build (`site/dist/`), and `base` from env `ASTRO_BASE`
  (default undefined/root). `/preview-fixture/` is a test-only base value
  for local verification; the deployed base must come from the real
  approved Pages configuration (CFG-03), never from that fixture.
- `site/.gitignore` (for the future dedicated repo): `node_modules/`,
  `dist/`, `.astro/`, `.DS_Store`, `*.log`.
- The temporary `site/src/pages/index.astro` (ST-001, F) contains only the
  preview banner, the sourced text wordmark "Sattva", one bold-red
  `data-required` marker (`DATA-GLOBAL-BRAND` — approved logo files),
  a base-aware Home link via `sitePath("/")`, and `noindex, nofollow`.
  Its marker styling is an inline temporary placeholder that Agent U
  replaces with shared CSS in ST-003. **Index ownership transfers to
  Agent H in ST-011**; F must not later edit H's implementation directly.

### Run locally

```sh
cd site
npm install        # clean install from the pinned lockfile
npm run dev        # astro dev
npm run check      # astro check (TypeScript/Astro typecheck only)
npm run build      # astro build -> site/dist/
npm run preview    # astro preview (serve the static build)
npm run verify     # check + build
# Non-root base build (test-only):
ASTRO_BASE=/preview-fixture/ npm run build
```

There is intentionally **no test command**: No tests added, per explicit
user instruction — verification is typecheck + static build only.
(typechecking is not a test suite.)

## 3. Contract v1 (ST-002, frozen)

Import types/logic with **relative paths** (no path aliases are assumed):

```ts
import type { EvidenceField, DataIssue, RouteRecord } from "../contracts/index";
import { sitePath, assetPath, validateEvidenceField } from "../lib/index";
import { ROUTE_MANIFEST, getEnabledRoutes } from "../config/index";
```

An incompatible contract change requires Agent F to update contracts,
consumers, and typecheck/build verification together.

### 3.1 Field model — `site/src/contracts/`

Implemented exactly as stories.md §3:

- `SourceRef` (`source-ref.ts`): `{ document, section, sourceUrl?, capturedAt? }`
  — `capturedAt` only if explicitly supplied by the source.
- `EvidenceField<T>` (`evidence-field.ts`): discriminated union —
  `sourced` (`value`, `sourceRefs`, `publication: "snapshot-preview" | "approved"`,
  `approvalRef?` — required when approved) or unresolved
  (`"missing" | "conflicting" | "needs-confirmation" | "withheld"`, `issueId`,
  `sourceRefs`, **no public value or invented fallback**).
  Helpers: `SourcedField<T>`, `UnresolvedField<T>`, `PublicationState`,
  `UnresolvedFieldStatus`, `ClaimKind`, `HIGH_RISK_CLAIM_KINDS`,
  `EvidenceFieldContext { fieldPath?, claimKind? }`,
  `ContextualEvidenceField<T> { fieldPath, field, claimKind? }`.
- `DataIssue` + `IssueExclusion` (`data-issue.ts`): `id` (unique, stable),
  `label` (short public-safe marker text), `fieldPaths[]`, `status`
  (unresolved statuses or `"resolved"`), `requestedInfo`,
  `requestedReviewerRole` (**role only — there is no named-assignee field**),
  `sourceRefs[]`, `affectedRoutes[]` (routeIds), `priority` (`P0`–`P3`),
  `publicationBlocked: boolean`. Public records must not contain withheld
  values, private approval evidence, or personal contacts.
  `IssueExclusion { issueId, reason, decidedByReviewerRole? }` is the
  explicit alternative disposition to a rendered marker.
- `RouteRecord` + `DeploymentStage` (`route.ts`).
- `AssetRecord` (`asset.ts`): `{ id, kind, status, localPath?, alt?, decorative?, width?, height?, checksum?, issueId?, sourceRefs }`.
- `TariffRecord` (`tariff.ts`): `{ id, facilityCandidateId, documentType, sourceUrl?, sourceFilename?, observedDocumentDate?, localBinary, applicability, checksum?, sourceRefs }`
  — source identity/history kept separate from current applicability
  (RB-06/07/08); a filename date token is not an effective date.
- `FacilityCandidate` (`facility.ts`): `{ id, label, routeId, sourceRefs, identity, specs }`
  where `specs` is `Record<string, EvidenceField<unknown>>` — a sourced
  geography candidate, never a certified current terminal (RB-13/14).

### 3.2 Component prop signatures — declarations only (`contracts/components.ts`)

Agent U implements these in ST-003; F created no components/layouts/styles:

```ts
MissingDataProps       { issueId: string }
EvidenceTextProps<T>   { field: EvidenceField<T> }
EvidenceLinkProps      { field: EvidenceField<string>; label: string }
PreviewLayoutProps     { routeId: string; title: string; description?: string }
ResponsiveAssetProps   { assetId: string; decorative?: boolean }
```

### 3.3 Validators — `site/src/lib/validation.ts`

All return `ValidationError[]` (empty = valid); `assertNoValidationErrors`
fails a build when errors exist. Validators report — they never invent,
coerce, or fall back:

- `validateEvidenceField(field, { fieldPath?, claimKind? })` /
  `validateEvidenceFields(entries)`: rejects approved-without-`approvalRef`;
  rejects **high-risk sourced claims without approval** (commercial, legal,
  safety, certification, current-role, capacity, current-numeric, contact,
  identity, tariff, operational-current, other-high-risk shown as
  `snapshot-preview`) — escalate to `needs-confirmation`; rejects
  unresolved fields carrying a `value`, and empty-string / `0` (capacity
  contexts) / `N/A` / placeholder / dummy-URL fallbacks (`isPlaceholderValue`).
- `validateDataIssue(issue, { knownRouteIds? })` /
  `validateIssueRegistry(issues, …)`: unique stable IDs (duplicates
  rejected), field-path/affected-route checks, priority/status shape,
  assignee-style keys rejected, email addresses in public label/requestedInfo rejected.
- `validateFieldIssueReferences(entries, issues)`: every unresolved field
  references a real issue whose `fieldPaths` include the field.
- `validateIssueCoverage(issues, markerIssueIds, exclusions?)`: every issue
  resolves to a marker or an explicit exclusion; orphans and
  marker+exclusion conflicts rejected. (Full dist cross-checks come later.)
- `validateRouteManifest(routes)`, `validateAssetRecord(asset)`,
  `validateTariffRecord(record)` (applicability validated as commercial
  `tariff` claim; sourced `localBinary` must be a local `.pdf`),
  `validateFacilityCandidate(candidate, { knownRouteIds? })`.

### 3.4 Base-path utilities — `site/src/lib/base-path.ts`

- `sitePath(routeOrPath, options?)`, `assetPath(path, options?)` — prefix
  the configured base **exactly once**; preserve encoded paths (`%20`
  verbatim), queries, fragments, and trailing slashes; relative paths are
  treated as site-root-relative; empty input returns the base root;
  `#fragment`/`?query`-only refs pass through.
- `normalizeBase(base?)` (`""` = root), `getConfiguredBase()` (Astro
  `BASE_URL` from `ASTRO_BASE`), `isExternalUrl(value)` — external
  `http(s)://`, protocol-relative `//`, `mailto:`, `tel:`, `data:`, `blob:`
  URLs pass through unchanged and are handled separately by callers.
- Options accept `{ base }` or a bare base string (root `/` and
  `/preview-fixture/` both supported; already-prefixed paths are never
  double-prefixed).

### 3.5 Registry loader — `site/src/lib/registry.ts`

Deterministic build-time loading from domain-owned files; contributors
never edit a central array:

- Convention: `site/src/content/<domain>/issues.ts` exporting
  `issues: DataIssue[]` (default array / single record also accepted).
  Frozen domain folders: `global`, `company`, `logistics`, `facilities`,
  `allied`, `tariffs`, `assets`. Only the owning domain agent writes in
  its folder. (No `site/src/content/*` files were created by F.)
- Exports: `DOMAIN_ISSUE_MODULES` (eager `../content/*/issues.ts` glob),
  `ALL_ISSUES` (module-path sorted, then declaration order),
  `ISSUE_REGISTRY` / `getIssueById(issueId)` (ID-sorted; `createIssueRegistry`
  throws on duplicate IDs), plus pure helpers `loadIssuesFromModules`,
  `collectFromModules`, `extractFromModule`, `validateIssues`.
- Absent domain directories are tolerated: the glob yields no modules
  for them and the registry is simply empty until Wave 1 adds files.
- **Asset registry (ST-021 amendment)**: `DOMAIN_ASSET_MODULES` (eager
  `../content/assets/*.ts` glob), `ALL_ASSETS`, `ASSET_REGISTRY` /
  `getAssetById(assetId)` (ID-sorted; `createAssetRegistry` throws on
  duplicate IDs), helpers `loadAssetsFromModules`, `extractAssetsFromModule`.
  M's convention: `content/assets/*.ts` exporting `assets: AssetRecord[]`
  (`records`/`items`/`assetRecords`/default/single shapes also accepted).
  Extraction is AssetRecord-shape-filtered (id + kind + status), so the
  sibling `issues.ts` DataIssue records are never collected as assets.
  ResponsiveAsset (U) adoption is pending change request U-1 in
  work-status/ST-021.md; until then its local glob remains the renderer.

### 3.6 Route manifest + stage allowlist — `site/src/config/routes.ts`

All **31** planned routes (stories.md §5, including `404.html`; eight are
location candidates — an implementation inventory, never a terminal count):

`home` `/`, `about` `/about/`, `about-philosophy`, `about-founder`,
`about-management`, `about-awards`, `about-corporate-office`,
`logistics`, `logistics-4pl`, `logistics-cfs`, `logistics-icd`,
`logistics-parks`, `locations`, `location-manali`, `location-vichoor`,
`location-ambur`, `location-visakhapatnam`, `location-arakkonam`,
`location-pondicherry`, `location-bengaluru`, `location-gummidipoondi`,
`allied`, `allied-engineering`, `allied-agro`, `allied-it`, `tariffs`,
`contact`, `request-quote`, `tracking`, `review`, `not-found` `404.html`.

Each record: `{ routeId, path, title, stage, ownerRole }`. Stage is the
earliest eligible deployment stage — `skeleton` for `home` and
`not-found` only, `full` for the rest. Helpers (only F changes
activation later): `getRouteById`, `getRouteByPath` (exact), `ALL_ROUTE_IDS`,
`SKELETON_ROUTE_IDS`, `getEnabledRoutes(stage, implementedRouteIds?)`,
`getEnabledRouteIds(...)`, `isRouteEnabled(...)`. Skeleton publishes
only implemented enabled routes; the full stage includes all 31.

### 3.7 Preview metadata rules — `site/src/lib/metadata.ts` (ST-021, F-owned)

Every emitted HTML page — including candidate pages, the enquiry demo,
the review register, and 404 — must carry preview identity and must
never masquerade as the production website:

- `robots` is **always** `noindex, nofollow`
  (`PREVIEW_ROBOTS_CONTENT`); no input weakens it in the preview.
- The persistent banner text is the single constant
  `PREVIEW_BANNER_TEXT` =
  "Website preview — content requires review; not for operational use."
  (PreviewLayout renders it; U adoption of the constant is change
  request U-2 in work-status/ST-021.md.)
- **Titles** use sourced manifest labels. `getPreviewTitle(routeId,
  customTitle?)` derives `"<manifest title> — Sattva website preview"`
  (`PREVIEW_TITLE_SUFFIX`) when no full title is supplied; a supplied
  title renders verbatim. Page lanes must not invent proof points,
  approvals, or current-status claims in titles.
- **Descriptions** are optional. When present they are preview-scope
  text only: `validatePageMetadata` rejects placeholders,
  example.com/org domains, email addresses, length overflow, and
  narrow unverified-claim patterns ("approved for operational use",
  "certified", "guaranteed"). Omit a description rather than invent one.
- **Missing absolute inputs → omission, never a guess.** With no
  approved canonical URL supplied, **no canonical tag is emitted**;
  with no approved site origin supplied, **no OG tags / share image
  are emitted**. Supplied-but-invalid absolute inputs (non-http(s),
  userinfo-bearing, example-domain, whitespace) are validation
  errors (`buildPageMetadata` fails the build) — never silently
  replaced. OG images, when origin + an approved **local** image path
  are both actually supplied, resolve via `assetPath()` (base-aware).
- **Never emitted** by the helper or the current build: production
  sitemap, business/review/FAQ JSON-LD, GSC/site-verification tokens,
  `CNAME`, production canonicals, analytics tags. Verified against
  `dist/` at ST-021 (31 HTML files — see work-status/ST-021.md).
- Helpers: `buildPageMetadata(input)` (throws on invalid input via
  `assertNoValidationErrors`), `validatePageMetadata(input)`,
  `getPreviewTitle(routeId, customTitle?)`, types `PageMetadataInput` /
  `PageMetadata`. Layout-facing adoption (PreviewLayout consuming the
  helper/constants without changing `PreviewLayoutProps`) is U's
  serial pass — exact change requests U-2/U-3 in work-status/ST-021.md.

## 4. File-ownership map (stories.md §6, F-relevant extract)

| Agent | Owned paths (relative to this working dir / future publishing repo) |
|---|---|
| **F (this foundation)** | `site/package.json`, `site/package-lock.json`, `site/astro.config.mjs`, `site/tsconfig.json`, `site/.gitignore` (inside `site/`), `site/src/config/`, `site/src/contracts/`, `site/src/lib/`, `site/src/env.d.ts`, `docs/architecture.md`, `work-status/ST-001.md`, `work-status/ST-002.md`, temporary `site/src/pages/index.astro` (transfers to H in ST-011), future `.github/workflows/` + `docs/deployment.md` |
| U | `site/src/styles/`, `site/src/layouts/`, `site/src/components/foundation/`, `site/src/components/media/`, `site/src/pages/404.astro` |
| G / C / L / A / T / M | content dirs `site/src/content/global|company|logistics+facilities|allied|tariffs|assets` (+ their page/component dirs per stories §6) |
| H / S / P / J / R | page/component lanes per stories §6 (`index.astro` → H in ST-011) |
| Q | (later QA ownership in stories — no test suites were scaffolded by F, per the no-tests override) |

Only F changes dependencies, global build scripts, route IDs, and frozen
contracts. No agent edits another agent's owned paths; two active agents
must not share a write path.
