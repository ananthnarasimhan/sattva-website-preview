# Deployed Preview Record (ST-027, Agent F)

Recorded 2026-12-05. This file is the deployment evidence record —
it distinguishes what actually happened from what did not.

## PUBLIC DEPLOYMENT (2026-12-05) — supersedes the blocked record below

Owner decision 2026-12-05 ("make the repo public and create a
GitHub Page for me to share") superseded the earlier stay-local-only
decision. Executed in order, all results real:

1. **Preflight (local):** `npm run check` 0 errors/warnings/hints
   (93 files); `npm run build` success, 31 pages (dist with
   brand/stock/originals images).
2. **Push `607ec86325401816d78ddb0637f420370f3acd0a`** ("Show-as-is
   preview: published content, photography, shell polish…";
   62 files staged by allowlist: `git add -u` + `git add site/public`;
   audit: **0** forbidden paths, `docs/pitch-deck/` left untracked
   and unstaged; secret scan of staged diff: **0** token/key hits;
   owner-directed show-as-is contact details present by design —
   counts noted in ST-027 local record, not removed). Push run
   `47592652639`: validate success, deploy skipped (variable unset
   at trigger).
3. **Visibility:** `gh repo edit … --visibility public
   --accept-visibility-change-consequences` → verified `PUBLIC`
   via `gh repo view`. (CFG-04 satisfied by the owner's explicit
   public-sharing instruction for this ST-026-gate-passed preview.)
4. **Variable:** `gh variable set ENABLE_PAGES --body true` →
   verified in `gh variable list` (`ENABLE_PAGES true`).
5. **Pages enable:** `POST …/pages build_type=workflow` → **success**
   (public repo on free plan): `html_url =
   https://ananthnarasimhan.github.io/sattva-website-preview/`,
   `public: true`, `https_enforced: true`, build_type `workflow`.
6. **Deploy run `47592686564`** (`workflow_dispatch`, head
   `607ec86…`): **success** — validate job success; deploy job
   success (Configure Pages ✓ → build with Pages base ✓ →
   upload `site/dist` only ✓ → deploy-pages ✓).
7. **Real URL (from Pages API GET, never constructed):**
   `https://ananthnarasimhan.github.io/sattva-website-preview/`

### Deployed-host smoke (curl, 2026-12-05) — all PASS

| URL path | Status | Evidence |
|---|---|---|
| `/` | 200 `text/html` 31,458 B | banner ×2, `noindex` ×1 present |
| `/locations/bengaluru/` | 200 | — |
| `/tariffs/` | 200 | — |
| `/review/` | 200 (1,156,477 B) | — |
| `/request-quote/` | 200 | — |
| `/this-path-does-not-exist-xyz` | **404** | preview 404 content present ("Page not found") |
| `/assets/stock/hero-container-terminal.jpg` | 200 `image/jpeg` | 782,414 B |
| `/assets/brand/logo.png` | 200 `image/png` | 51,570 B |

Home HTML checks: logo `<img src="/sattva-website-preview/assets/brand/logo.png" …>`
— base prefixed **exactly once** (double-prefix count 0; unprefixed
`/assets/` escapes 0); bold-red markers present (`data-issue-id`
examples on home incl. `DATA-GLOBAL-IDENTITY-LEGAL-ENTITY`);
stylesheet/page hrefs all under `/sattva-website-preview/`.

No CNAME/custom domain was configured; no analytics/sitemap was
added. Rollback rehearsal remains not exercised (procedure in
`docs/deployment.md`); browser testing was not performed by F
(curl smoke only — coordinator/Q independent verification next).

---

## Historical record (2026-12-05 earlier): deployment blocked

The preview code is pushed to the **private** repository, but **no
GitHub Pages site exists and no preview URL is live.** Exact blocker:

- `POST /repos/ananthnarasimhan/sattva-website-preview/pages`
  (`build_type=workflow`) →
  **HTTP 422 — "Your current plan does not support GitHub Pages for
  this repository."**
  (`documentation_url: https://docs.github.com/rest/pages/pages#create-a-apiname-pages-site`)
- Follow-up `GET .../pages` → **HTTP 404 Not Found** (no site configured).
- Account plan signal (non-definitive via API token):
  `gh api user` → `{"login": "ananthnarasimhan", "plan": null}`.

GitHub Pages for **private** repositories requires a paid plan on
personal accounts. Per user decision (CFG-02) the repository stays
private: it was **never flipped public** by the agent. Missing input
to unblock: a plan that supports private-repo Pages, **or** an
explicit user decision for a different host / visibility change
with CFG-04 content approval for any public exposure.

## Repository + commits (real, from gh/git output)

| Item | Value |
|---|---|
| Repository | https://github.com/ananthnarasimhan/sattva-website-preview |
| Visibility | `PRIVATE` (verified via `gh repo view` after push) |
| Initial commit | `f3bd6dc6a315d8764a808d5c8decfbe3dbe6d6b9` ("Initial private preview commit (ST-026 gate PASS, 2026-12-05)") |
| Second commit | the commit that adds this record (see `git log` in repo; SHA recorded in work-status/ST-027.md locally) |
| Branch | `main` (push `-u origin main` succeeded) |
| Workflow pins re-verified | 2026-12-05 GitHub API latest releases unchanged: checkout `v7.0.1`, setup-node `v7.2.0`, configure-pages `v6.0.0`, upload-pages-artifact `v5.0.0`, deploy-pages `v5.0.1` — no workflow edit needed |

## Workflow runs (observed once each; no long-term watching)

Pushing `main` triggered the workflow as designed. Both runs:
**validate job SUCCESS** (`npm ci` + typecheck + build from the
lockfile, on GitHub's runners), **deploy job FAILURE at the
"Configure Pages" step** — the same plan blocker as the API
enable attempt above. No deployment succeeded at any point.

| Run ID | Head SHA | Conclusion | Validate job | Deploy job |
|---|---|---|---|---|
| `47552816487` | `f3bd6dc…` (initial push) | failure | success | failure (Configure Pages) |
| `47552880379` | `9d04f11…` (record commit) | failure | success | failure (Configure Pages) |

A third run for the commit that corrects this section is expected
to follow the identical pattern; its ID is recorded in the local
ST-027 handoff record (`work-status/ST-027.md`, not published).
When Pages can be enabled, watch with `gh run watch` and record
the successful run ID + real `page_url` here.

## Deployed-host smoke check

**Not performed — there is no deployed URL to check.** No curl
results are claimed. The local (non-deployed) evidence remains the
ST-026 gate (`docs/qa/release-checklist.md`: 31 pages, banner +
noindex 31/31, markers, safety greps, root + `/preview-fixture/`
base builds). Independent deployed-host verification (coordinator/Q
or a later F pass once unblocked) must still cover: homepage,
`/locations/bengaluru/`, `/tariffs/`, `/review/`, `/request-quote/`
at 200; a nonsense path at the preview 404; banner + `noindex`
present; a bold-red marker rendered; hrefs/assets prefixed with the
real project base exactly once.

## Rollback

**Not exercised** (no deployment occurred — explicit limitation per
ST-027 criterion 5). Procedure on record in `docs/deployment.md`:
redeploy a prior known-good commit via `workflow_dispatch` at that
SHA or revert-and-push on `main`. No DNS/CNAME exists to roll back.

## Push audit (initial commit)

- Staged by explicit allowlist only (never bare `git add .`):
  `site/` (minus ignored), `.github/`, `docs/architecture.md`,
  `docs/deployment.md`, `docs/asset-register.md`, `docs/qa/`,
  `README.md`, `docs/reviewer-guide.md`, root `.gitignore`, and the
  UX texts `DESIGN.md`/`EXPERIENCE.md`/`README.md` under
  `docs/ux-designs/ux-sattva-2026-12-05/` (108 files total).
- Pre-commit grep of those UX texts: hits were design-token names
  (`margin-mobile`, …) and generic behaviour words (`tel:`/`mailto:`
  as *described* actions) — **zero email addresses, zero phone
  numbers, zero personal contacts**. Included on that evidence.
- `git ls-files --cached` audit: **zero** of
  `sattva-website-content.md`, `action_tobe_performed*.md`,
  `stories.md`, `work-status/`, `node_modules/…`, `site/dist/…`.
  Excluded by root `.gitignore` (also: `mockups/`, `.working/`,
  `.decision-log.md` under ux-designs).
- Secret/personal scan over staged files (email patterns,
  `ghp_`/`github_pat_`/AKIA/private-key patterns, `+91` numbers,
  `tel:`/`mailto:` links): **no tokens, no real email addresses, no
  phone numbers**. All hits benign with context: schema-name
  mentions in comments/docs, regex constants matching schemes, and
  the deliberate demo hint `name@example.test` (EnquiryDemo +
  reviewer guide quoting it). One source file is classified
  "data" by `file` (ReviewRegister.astro); `grep -a` inspection
  showed only a comment + a scheme-pattern constant — no secrets.

## What unblocks deployment (next steps for the user/coordinator)

1. Upgrade/confirm a GitHub plan that supports Pages for private
   repositories on this account, **or** choose an approved
   alternative host, **or** explicitly approve a visibility change
   with CFG-04 content/assets approval. (Agent must not choose.)
2. Then: `gh api …/pages -X POST -f build_type=workflow`, push or
   `workflow_dispatch` the workflow, watch the run, capture the
   real `page_url` here, and run the deferred deployed-host smoke
   check above. Local build evidence (ST-026) already supports the
   exact `site/dist` the workflow will rebuild in CI via `npm ci`.

## Closing note (2026-12-05, user decision: stay local-only)

The user decided **not** to upgrade the plan, **not** to make the
repository public, and **not** to use an alternative host. Review
is local-only (`cd site && npm run preview`, or the built `dist/`);
the private repo holds code + CI validate only, and Pages
deployment remains blocked by plan (API 422 above) and
intentionally not pursued. Revisit only on explicit user
instruction. Accordingly the workflow's deploy job is now gated
on the repository variable `ENABLE_PAGES` (unset by default →
deploy skipped, validate still runs green): set it to `"true"`
(Settings → Secrets and variables → Actions → Variables) only
after a plan/public decision actually allows Pages. No live
preview URL exists or is claimed anywhere in this record.
