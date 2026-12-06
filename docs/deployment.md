# Deployment — Sattva Website Preview (ST-004, Agent F)

Status: **workflow files only. Nothing has been created, pushed, or
deployed.** This document is the sequence the coordinator executes
later, after the ST-026 integration gate. No deployment URL exists yet;
never guess or announce one — the real URL is recorded only from
actual workflow/Pages output at deploy time.

## Decisions on record (2026-12-05, user-confirmed)

From `work-status/deployment-decisions.md` (private planning record —
itself **never** committed to the publishing repository):

- **CFG-01 (resolved as a decision):** dedicated repository
  `ananthnarasimhan/sattva-website-preview`, separate from the broad
  Desktop Git root.
- **CFG-02 (resolved as a decision, with a hard caveat):** repository
  visibility **Private**. WARNING: GitHub Pages for private
  repositories requires a paid GitHub plan on personal accounts. If
  the account is on the free plan, Pages deployment will be blocked —
  at deploy time the coordinator must verify plan/Pages availability
  and report **"build complete; deployment blocked"** rather than
  silently flipping visibility to public.
- **CFG-03 (to confirm at creation time):** actual Pages origin/base
  and default branch come from real `gh`/Pages output — never guessed.
  Deployer: account `ananthnarasimhan` via `gh` (authenticated, scopes
  repo+workflow).
- **CFG-04 (partial):** private repo chosen for review; before any
  PUBLIC Pages exposure, approval of the exact content/assets to be
  republished is still required.
- **Timing:** user-selected "Wait for full preview" — do not create
  the repo or push until the ST-026 gate passes (Wave 2 pages built,
  local typecheck + build pass).

## Workflow in place (`.github/workflows/pages.yml`, inert until pushed)

Single workflow, two jobs (action tags verified 2026-12-05 against
GitHub releases; re-verify before the first real run):

| Action | Pinned tag | Release date |
|---|---|---|
| `actions/checkout` | `v7.0.1` | 2026-07-20 |
| `actions/setup-node` | `v7.2.0` | 2026-12-02 |
| `actions/configure-pages` | `v6.0.0` | 2026-03-25 |
| `actions/upload-pages-artifact` | `v5.0.0` | 2026-04-10 |
| `actions/deploy-pages` | `v5.0.1` | 2026-09-01 |

- **Triggers:** `pull_request` (validate only), `push` to `main`,
  `workflow_dispatch`. There is no `pull_request_target` anywhere:
  untrusted PR code runs with least privilege and can never deploy.
- **Validate job** (`contents: read` only): checkout → setup-node 24
  (npm cache via `site/package-lock.json`) → `npm ci` in `site/` →
  `npm run check` → `npm run build`. No secrets, no deployment.
- **Deploy job** (non-PR events only, `needs: validate`):
  job permissions are exactly `contents: read` + `pages: write` +
  `id-token: write`; concurrency group `pages` with
  `cancel-in-progress: false` (deploys never cancel mid-flight);
  environment `github-pages` with URL taken from the deploy step
  output. Steps: checkout → `configure-pages` (verified Pages
  config; its `base_path` output becomes `ASTRO_BASE`, so a project
  site builds under `/sattva-website-preview/` and a user/apex site
  under `/` — derived, never guessed; no CNAME is created) →
  setup-node → `npm ci` → check → build with `ASTRO_BASE` set →
  upload-pages-artifact with **`path: site/dist` only** →
  deploy-pages.
- Local proof at ST-004 time: YAML parses (see ST-004.md); the
  workflow itself has **not** run on GitHub (no repository exists).

## Coordinator sequence (execute later, in order)

1. **Pre-flight locally:** in `site/`, `npm run check && npm run build`
   pass; inspect `dist/` inventory (31 HTML pages + built CSS only —
   see the placeholder-README note below); confirm no source `.md`,
   `work-status/`, or other review-only files sit inside `site/`.
2. **Create the PRIVATE repository** `ananthnarasimhan/sattva-website-preview`
   (e.g. `gh repo create ananthnarasimhan/sattva-website-preview --private`).
   Verify the plan/Pages availability for a private repo on this
   account **first** (CFG-02 caveat). If Pages is unavailable for a
   private repo on the current plan: stop, report "build complete;
   deployment blocked", and ask the user for a suitable host/plan —
   do **not** flip the repo public on agent authority.
3. **Initialise git inside THIS folder only** (`satva website/`),
   never in the parent Desktop directory. Add a root `.gitignore`
   excluding at minimum: `node_modules/`, `site/dist/`, `site/.astro/`,
   and every planning/source file (see step 4). Commit only the
   publishable set and push `main`.
4. **Push ONLY publication-safe content:**
   - `site/` (source + `package.json`/`package-lock.json`; `dist/` and
     `node_modules/` stay git-ignored — Pages builds them in CI),
   - `.github/workflows/pages.yml`,
   - publication-safe docs (`docs/architecture.md`,
     `docs/deployment.md`, `docs/asset-register.md`, README/reviewer
     guide when written).
   **NEVER commit:** `sattva-website-content.md`,
   `action_tobe_performed.md`, `action_tobe_performed_final.md`,
   `stories.md`, `work-status/` (contains restricted conflict
   ledgers/prep and private deployment decisions), or any unrelated
   Desktop files. Double-check with `git status`/`git ls-files`
   before the first push.
5. **Enable Pages via GitHub Actions** in the new repo settings
   (Source: GitHub Actions). The first push to `main` (or a manual
   `workflow_dispatch`) runs validate → deploy.
6. **Record reality, never a guess:** capture the workflow run ID,
   commit SHA, and the `page_url` output from the deploy step /
   environment. Only then is a preview URL "real". Until that run
   succeeds, the correct status wording is **"build complete;
   deployment blocked"** with the exact missing input named.
7. **Independent smoke check (later story, not this one):** verify
   over HTTPS — homepage, a nested route direct-load + refresh,
   404, banner/`noindex` on every page, bold-red markers, base-aware
   links/assets under the real project base. (No browser testing has
   been performed by F; "built" ≠ "browser-tested" ≠ "deployed".)

## Artifact inventory note (fix before first deploy)

The current local `site/dist/` contains 31 HTML pages and 2 built CSS
files **plus `dist/assets/README.md`**, copied from M's placeholder
`site/public/assets/README.md`. Before the first deploy, M/coordinator
must relocate or remove that placeholder from `site/public/` (or
accept publishing it) — Pages uploads whatever `site/dist` contains.
Everything else in the local artifact is build output.

## Rollback

Rollback = redeploy a prior known-good commit: re-run the deploy
workflow on the earlier commit (`workflow_dispatch` at that SHA, or
revert-and-push on `main`), which rebuilds from that commit's
`site/package-lock.json` and republishes its `site/dist` artifact.
No production DNS/CNAME is involved in this preview, so there is no
DNS rollback and no production-domain change to undo. Keep the
prior run's commit SHA + artifact recorded here at deploy time.

## ST-027 outcome (2026-12-05) — deployment blocked, code pushed

- Private repo created and verified `PRIVATE`:
  `ananthnarasimhan/sattva-website-preview`. Initial commit
  `f3bd6dc6a315d8764a808d5c8decfbe3dbe6d6b9` pushed to `main`
  (allowlist-only staging; audit in `docs/qa/deployed-preview.md`).
- Pages enable **failed**: `POST …/pages build_type=workflow` →
  HTTP 422 "Your current plan does not support GitHub Pages for
  this repository." (`gh api user` plan signal: `null`.)
  Follow-up GET → 404 (no site). Repo was **not** made public.
- Status wording per ST-027 AC6: **build complete; deployment
  blocked** — missing input is a plan supporting private-repo
  Pages (or an explicit user-approved alternative). No deployed
  URL exists; none is guessed anywhere.
- Workflow action pins re-verified 2026-12-05 via GitHub API —
  unchanged (`checkout v7.0.1`, `setup-node v7.2.0`,
  `configure-pages v6.0.0`, `upload-pages-artifact v5.0.0`,
  `deploy-pages v5.0.1`).
- Workflow runs on both pushes: **validate job SUCCESS** on
  GitHub runners, deploy job failure at Configure Pages (same
  blocker; run IDs in `docs/qa/deployed-preview.md`).
  Deployed-host curl smoke was **not** performed (no URL exists);
  rollback was **not** exercised (explicit limitation). Full
  record: `docs/qa/deployed-preview.md`. Unblocking steps are
  listed there; steps 5–7 of the sequence above apply unchanged
  once Pages can be enabled.
- **Closing update (user decision 2026-12-05, stay local-only):**
  do not upgrade, do not go public, no alternative host. The deploy
  job is now gated on the repository variable `ENABLE_PAGES`
  (unset by default → job skipped, runs stay green on validate);
  see `docs/qa/deployed-preview.md` closing note.
- **PUBLIC DEPLOYMENT (owner decision later on 2026-12-05,
  superseding local-only):** repo made public, `ENABLE_PAGES=true`
  set, Pages enabled via API (`build_type=workflow`), deploy run
  `47592686564` succeeded, real URL
  <https://ananthnarasimhan.github.io/sattva-website-preview/>
  (from Pages API `html_url`; curl smoke PASS — see
  `docs/qa/deployed-preview.md`). No CNAME/custom domain, no
  analytics/sitemap. The `ENABLE_PAGES` gate remains in place:
  unset it to return to validate-only pushes.
