/**
 * ST-003 (Agent U) — preview route availability for the shared shell.
 *
 * INTERNAL to U-owned components (PreviewLayout, MissingData). This is not
 * part of the frozen contract-v1 public component APIs in
 * site/src/contracts/components.ts; other agents import the components,
 * not this helper.
 *
 * Policy (conservative — never link a dead route):
 * - A route is linkable from the shell only when BOTH conditions hold:
 *   1. it is enabled by the F-owned route manifest at
 *      PREVIEW_DEPLOYMENT_STAGE (via getEnabledRoutes/isRouteEnabled), and
 *   2. its page file exists (IMPLEMENTED_ROUTE_IDS below).
 * - PREVIEW_DEPLOYMENT_STAGE is now "full" (integration activation,
 *   2026-12-05): at stage "full" the manifest helper returns every
 *   manifest route intersected with IMPLEMENTED_ROUTE_IDS, and all 31
 *   planned pages now exist locally (Wave 2 complete; the static build
 *   emits 31 pages). Nav, breadcrumbs, and MissingData /review/ links
 *   therefore light up with no layout code change.
 *
 * Deployment staging note: this activation is LOCAL BUILD enablement
 * only — it is not deployment or publication approval. Repository/Pages
 * activation remains pending the coordinator per
 * work-status/deployment-decisions.md (dedicated private repo
 * `ananthnarasimhan/sattva-website-preview`; public exposure still
 * requires CFG-04 content/assets approval, and private-repo Pages may
 * require a paid plan — see that file). Route IDs/activation themselves
 * stay F-owned in site/src/config/routes.ts — U never edits the manifest;
 * if F's stage values ever block "full" enablement, U reports the exact
 * needed change instead of editing routes.ts.
 */
import type { DeploymentStage } from "../../contracts/route";
import { getEnabledRoutes } from "../../config/routes";

/** Deployment stage the shell links against (see header note). */
export const PREVIEW_DEPLOYMENT_STAGE: DeploymentStage = "full";

/**
 * RouteIds whose page exists in the full local preview — all 31 manifest
 * routes, verified 2026-12-05 against site/src/pages/**:
 * - 23 static files cover home, about ×6, logistics ×5, locations hub,
 *   allied ×4, tariffs, contact, request-quote, tracking, review,
 *   not-found (404.astro);
 * - locations/[slug].astro covers the eight location-* candidate ids,
 *   generated from the facility-candidate registry (8 pages emitted).
 * Order below mirrors the F-owned manifest declaration order.
 */
export const IMPLEMENTED_ROUTE_IDS: readonly string[] = [
  "home",
  "about",
  "about-philosophy",
  "about-founder",
  "about-management",
  "about-awards",
  "about-corporate-office",
  "logistics",
  "logistics-4pl",
  "logistics-cfs",
  "logistics-icd",
  "logistics-parks",
  "locations",
  "location-manali",
  "location-vichoor",
  "location-ambur",
  "location-visakhapatnam",
  "location-arakkonam",
  "location-pondicherry",
  "location-bengaluru",
  "location-gummidipoondi",
  "allied",
  "allied-engineering",
  "allied-agro",
  "allied-it",
  "tariffs",
  "contact",
  "request-quote",
  "tracking",
  "review",
  "not-found",
];

const ENABLED_ROUTE_ID_SET: ReadonlySet<string> = new Set(
  getEnabledRoutes(PREVIEW_DEPLOYMENT_STAGE, IMPLEMENTED_ROUTE_IDS).map(
    (route) => route.routeId,
  ),
);

/** Manifest routes the shell may link to right now (stage ∩ implemented). */
export function getPreviewEnabledRoutes() {
  return getEnabledRoutes(PREVIEW_DEPLOYMENT_STAGE, IMPLEMENTED_ROUTE_IDS);
}

/** True when the shell may render a link to `routeId` (never a dead route). */
export function isPreviewRouteEnabled(routeId: string): boolean {
  return ENABLED_ROUTE_ID_SET.has(routeId);
}
