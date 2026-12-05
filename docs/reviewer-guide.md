# Reviewer Guide — How to Test the Sattva Website Preview

This preview exists so reviewers can test navigation, layout, and
content presentation **without** anyone mistaking captured website
copy for verified current business information. Read this first:

- **Not for operational use.** Every page says so, and means it: do
  not send real enquiries, cargo details, or personal data into the
  demo form; do not treat any tariff, contact, capacity, or status
  shown here as current or approved.
- **Bold red = a human decision is still needed.** See §2 below.
- Nothing in the app collects, sends, or stores data. The hosting
  provider's own server logs are outside the app's control (see §4).
- **Hosting status: local-only (user decision 2026-12-05).** There is
  no hosted preview URL: review locally (`cd site && npm run preview`)
  or from a clone of the private repository. GitHub Pages is not
  enabled (free plan does not support private-repo Pages); do not
  expect or share any `github.io` link for this preview.

## 1. Guided test path

Work through these in order. At each step, note anything that looks
broken, clipped, misleading, or missing a marker — then check the
matching issue on `/review/` (Step 8).

1. **Home (`/`)** — Blue lead module + media-gap module, service
   cells, captured sections in order. Confirm the statistics area
   shows markers/exclusions, **not** numbers; confirm there is no
   testimonial section, counter animation, logo wall, or video embed.
2. **Services (`/logistics/`, then `4pl/`, `cfs/`, `icd/`, `parks/`)** —
   Captured descriptions are framed as captured source text.
   Specifications/claims rows must show bold-red markers, never
   chosen figures. Follow a location-candidate link from a service
   page.
3. **Locations (`/locations/` + the 8 candidate pages)** — Candidates
   are *preview records from named source geographies*, never a
   certified count of terminals. Every spec row (area, capacity,
   address, contacts, directions) is a sourced value or a marker —
   there should be no blank cells and no `0` capacities.
4. **Tariffs (`/tariffs/`)** — Exactly **13** source-document records
   grouped by geography/type. No rates are shown; applicability,
   dates, and local files are separate marker fields per record.
   The "Original source" link on each record leaves the preview by
   your deliberate click only, and says availability/currency are
   not promised. No file downloads automatically.
5. **Contact (`/contact/`)** — Structure is shown, values are not:
   every slot is a marker (conflicting phone/address wordings are
   presented as conflicts, never resolved by picking one). There
   should be no clickable phone/email anywhere. Directions show a
   marker; no map loads.
6. **Enquiry demo (`/request-quote/`)** — The banner and instructions
   say demo-only. Type test inputs (the email hint suggests
   `name@example.test`): validation messages are local, submitting
   changes nothing outside the page, and reloading clears the fields.
   The bold-red `DATA-INTEGRATION-QUOTE` marker near the action
   means no live backend exists. Try submitting empty/invalid —
   a demo validation outcome must never claim "sent" or quote a price.
7. **Tracking (`/tracking/`)** — No login, no search, no results:
   a bold-red `DATA-TRACKING-PORTAL` marker explains the approved
   secure portal that is still required, with a safe internal
   contact/review next step. There must be no insecure portal link.
8. **Review register (`/review/`)** — The complete missing-data
   register: filter by domain/status if you wish, but the full list
   works without JavaScript. Round-trip test: pick any marker on
   any page → its link lands on that issue's register entry; the
   entry links back to affected routes. Also read the source-page
   coverage table (all 15 captured pages mapped) and the explicit
   exclusion decisions (e.g. placeholder testimonials).
9. **404** — Open a nonsense path. You should get the preview 404
   page with a working base-aware Home link — never a redirect to
   the live site or a blank SPA shell.
10. **About / Allied pages** — Founder/management/awards show
    markers for roles, dates, portraits, and captions that need
    confirmation. Engineering is explicitly *pending a
    business/publication decision*, not a current offer.

**Mobile / zoom / keyboard / no-JS checks (do these on 2–3 pages):**

- Resize to ~320px wide: navigation is a named "Menu" disclosure;
  markers wrap fully (never clipped) and remain bold red.
- Browser zoom to 200% and 400%: content reflows, nothing overlaps,
  markers stay legible; print a page — markers keep their text
  labels and issue IDs even in monochrome.
- Keyboard only: tab order reaches skip link → nav → content;
  focus is always visible; the Menu opens/closes by keyboard.
- Disable JavaScript and reload: navigation, markers, tariff list,
  and the full review register must all still work; the demo form
  must explain itself and submit nothing.

Report defects with: page path, viewport/zoom, input method
(keyboard/touch/mouse), and the issue ID if a marker is involved.

## 2. The bold-red issue system — and how gaps get resolved

Every unresolved value renders at its exact point of use as a
text-labelled bold-red marker (colour is never the only signal):

| Prefix | Meaning |
|---|---|
| `DATA REQUIRED — …` | The information does not exist yet / was not supplied. |
| `CONFLICT — …` | Sources disagree; no variant has been chosen for you. |
| `CONFIRM BEFORE USE — …` | A value exists in captured copy but needs owner confirmation before any operational/public use. |
| `WITHHELD PENDING PUBLICATION APPROVAL — …` | Deliberately not published (e.g. named staff contacts) pending approval. |

Each marker shows its stable issue ID (e.g. `DATA-TRACKING-PORTAL`)
in the text and links to that issue's entry on `/review/`, where you
will find: what is requested, the **reviewer role** being asked
(roles only — never a named person), priority, affected pages, and
source sections.

**To supply evidence:** give it to the domain owner for that issue's
reviewer role through the agreed private review process, citing the
issue ID. The domain owner then updates the typed record — the
marker disappears only when a real, sourced, appropriately approved
value replaces it. **Never hand-delete or recolour a marker**, never
edit the register page to hide an issue, and never approve your own
inference: only supplied owner evidence resolves a gap. Agents may
*propose* evidence for review; they cannot mark it human-approved.

## 3. What is still missing (truthful summary)

Counts derived 2026-12-05 from the built `/review/` register
(255 issue anchors; recompute from `dist/review/index.html` after
any rebuild rather than trusting this snapshot):

- **255 registered issues** — allied 25 · assets/media 7 · company 11 ·
  facilities 131 · global 16 · logistics 20 · tariffs 45.
- By status: missing 45 · conflicting 27 · needs-confirmation 172 ·
  withheld 11. By priority: P0 16 · P1 196 · P2 43.
- 246 of them render as point-of-use markers somewhere in the built
  site (unique IDs); 7 are explicit exclusions (documented decisions,
  e.g. placeholder testimonials are excluded, never reused); the
  remainder includes fields fully registered on `/review/` whose
  owning pages do not yet emit that exact field — see the ST-026
  gate record (`docs/qa/release-checklist.md` §3c) for the two
  tracked cases. No resolved-by-assumption values exist: there is
  no "verified" state in this preview.
- Concretely still needed from the business: approved legal/company
  identities and facility operators; primary contact details and
  their publication approval; confirmed addresses/directions;
  logo/brand files and rights; facility areas/capacities and
  classifications; tariff applicability/dates/owners and authorised
  local PDFs; leadership/award confirmations; authorised photos;
  an approved secure tracking portal; and (for any live release) a
  real enquiry backend with privacy/retention and abuse controls.

## 4. Visibility limits — read before sharing any link

- `noindex, nofollow` on every page only *requests* that search
  engines not index the preview. It is **not** access control.
- The repository is **private**, but GitHub Pages availability for
  private repositories depends on the account's plan. If Pages is
  enabled on a plan that permits it, anyone with the URL and the
  required GitHub access may be able to view the site; an obscure
  URL is not secrecy. **Never flip this repository public** to make
  deployment "work" without explicit owner approval of the exact
  content/assets (CFG-04).
- The application itself collects nothing (no analytics, no form
  submission, no storage APIs — audited in the ST-026 gate). The
  hosting provider (GitHub) will still see ordinary server requests
  in its own logs; that is outside the app's control.
- Do not publish production sitemap/canonical/structured-data
  signals from this preview, and do not point production DNS at it.
  Removing the banner/`noindex` and publishing under the production
  domain is a separate, explicit production release — never a
  config toggle by a feature agent.

## 5. Working on this codebase (future agents)

1. **Claim first:** one writer per story; record story, role, owned
   paths, dependencies, and contract version in
   `work-status/ST-NNN.md` before editing. Two active agents must
   never share a write path. (Planning records live outside the
   published repository — do not commit them.)
2. **Ownership is strict** (stories.md §6 / architecture §4): F owns
   dependencies, build config, route manifest, contracts, and
   activation; U owns tokens/layout/primitives; each content domain
   owns only its `content/<domain>/` records and its page lane.
   Cross-owner needs become change requests to the owner, integrated
   serially — never opportunistic shared edits.
3. **Contracts are frozen at v1** (`site/src/contracts/` +
   `site/src/lib/` + `site/src/config/`). An incompatible change
   requires F to update contracts, consumers, and verification
   together. New gaps get new stable issue IDs in the owning
   domain's `issues.ts` — contributors never edit a central list.
4. **Verify honestly:** `npm run check` + `npm run build` (+ the
   `/preview-fixture/` base build) and dist inspection. There are
   no tests by user decision — never claim test/browser/deploy
   results that were not actually produced. "Built", "browser-tested",
   and "deployed" are three different claims.

## 6. Explicitly deferred (requires separate live-release approval)

A real enquiry backend/delivery/retention/anti-abuse handling; a
real HTTPS tracking integration; certification of business facts,
tariffs, contacts, and credentials; production indexing/canonical/
sitemap/structured data/analytics; removing the preview banner and
`noindex`; and any CMS, search, maps, login, or live rate features.
None of these are silently "completed" by this preview.
