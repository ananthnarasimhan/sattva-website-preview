# Sattva Website Preview (private, review only)

A static preview of a rebuilt Sattva website, built from captured
website content for **review and testing only**. It is not the live
website, it collects no data, and it must not be used operationally.

- Every page shows the banner: *"Website preview — content requires
  review; not for operational use."*
- Every page carries `noindex, nofollow`. That discourages indexing
  but is **not** privacy protection (see `docs/reviewer-guide.md`).
- Values that are missing, conflicting, withheld, or not yet approved
  are shown **in place** as bold-red, text-labelled markers with a
  stable issue ID (for example `DATA REQUIRED — approved logo files
  and reuse rights (DATA-GLOBAL-BRAND)`), never as invented facts.
- The enquiry form is a **local-only demo**: nothing is sent, stored,
  or quoted. Tracking has no working portal; it explains what is
  required instead.

## Run locally

Requires Node 24 (developed on Node `v24.9.0`, npm `11.6.0`; Astro
`7.4.14` and TypeScript are pinned by `site/package-lock.json`):

```sh
cd site
npm ci            # exact install from the lockfile
npm run dev       # local dev server (root base)
npm run check     # Astro/TypeScript typecheck
npm run build     # static build -> site/dist/
npm run preview   # serve the built output locally
npm run verify    # check + build
```

There are deliberately **no tests** in this project (user decision);
verification is typecheck + static build + dist inspection. See
`docs/qa/release-checklist.md` for the ST-026 gate evidence.

**Base behaviour:** locally the site is built at the root base (`/`).
On GitHub Pages the workflow derives the real base from the
repository's Pages configuration (`configure-pages` output →
`ASTRO_BASE`; a project site is served under `/<repo-name>/`) and
rebuilds with that base, so all internal links/assets are prefixed
exactly once. Never hard-code a deployed URL in code or docs.

## GitHub Actions workflow (`.github/workflows/pages.yml`)

- **Pull requests:** validate job only — `npm ci` + typecheck + build.
  No deployment, no `pull_request_target`; untrusted PR code never
  receives Pages credentials.
- **Push to `main` / manual `workflow_dispatch`:** validate, then
  deploy `site/dist` (only that directory is uploaded) to GitHub Pages
  with narrowly scoped `pages: write` + `id-token: write`.
- **Rollback:** re-run the deploy workflow at a prior known-good
  commit (manual dispatch at that SHA, or revert-and-push on `main`).
  There is no production DNS/CNAME in this preview, so no DNS
  rollback exists or is needed.

## Deployed status

- **Status: PUBLIC preview deployed 2026-12-05 (owner decision).**
  The repository was made public and GitHub Pages enabled by the
  workflow after the ST-026 gate + owner show-as-is conversions.
  Every page still carries the preview banner and
  `noindex, nofollow` — public does not mean production, indexed,
  or approved for operational use.
- **Preview URL:** <https://ananthnarasimhan.github.io/sattva-website-preview/>
  (real URL from the GitHub Pages API `html_url`, verified by curl
  smoke — see `docs/qa/deployed-preview.md`)
- **Repository:** public — <https://github.com/ananthnarasimhan/sattva-website-preview>
  (clone and run locally with the commands above, or just open the
  preview URL).

## Documentation

- `docs/reviewer-guide.md` — guided test path for reviewers, the
  bold-red issue system, visibility limits, remaining-data summary.
- `docs/deployment.md` — deployment sequence, triggers, rollback.
- `docs/architecture.md` — contract v1, metadata rules, ownership map.
- `docs/qa/release-checklist.md` — ST-026 gate evidence.
- `docs/asset-register.md` — media/asset inventory.
