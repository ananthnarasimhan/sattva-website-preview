/**
 * Contract v1 — route manifest (stories.md §5).
 *
 * All 31 planned routes/pages (including 404.html; eight are
 * geography-candidate detail routes — this inventory is an
 * implementation list, never a business-location metric).
 *
 * F-OWNED: only Agent F changes routeIds, paths, or stage activation.
 * A route's `stage` is its EARLIEST eligible deployment stage:
 *  - "skeleton": eligible in the early skeleton preview (ST-004) once
 *    implemented — currently home + 404 only;
 *  - "full": eligible only in the full preview.
 * Use getEnabledRoutes(stage, implementedRouteIds) to intersect the
 * stage allowlist with routes that actually have a page file, so the
 * skeleton publishes only implemented enabled routes.
 */
import type { DeploymentStage, RouteRecord } from "../contracts/route";

export const ROUTE_MANIFEST: readonly RouteRecord[] = [
  // Home (temporary F page now; Agent H owns it from ST-011)
  { routeId: "home", path: "/", title: "Home", stage: "skeleton", ownerRole: "H" },

  // About hub + pages (Agent C)
  { routeId: "about", path: "/about/", title: "About", stage: "full", ownerRole: "C" },
  { routeId: "about-philosophy", path: "/about/philosophy/", title: "Philosophy", stage: "full", ownerRole: "C" },
  { routeId: "about-founder", path: "/about/founder/", title: "Founder", stage: "full", ownerRole: "C" },
  { routeId: "about-management", path: "/about/management/", title: "Management", stage: "full", ownerRole: "C" },
  { routeId: "about-awards", path: "/about/awards/", title: "Awards", stage: "full", ownerRole: "C" },
  { routeId: "about-corporate-office", path: "/about/corporate-office/", title: "Corporate Office", stage: "full", ownerRole: "C" },

  // Logistics hub + service pages (Agent S)
  { routeId: "logistics", path: "/logistics/", title: "Logistics Services", stage: "full", ownerRole: "S" },
  { routeId: "logistics-4pl", path: "/logistics/4pl/", title: "4PL Logistics", stage: "full", ownerRole: "S" },
  { routeId: "logistics-cfs", path: "/logistics/cfs/", title: "Container Freight Stations", stage: "full", ownerRole: "S" },
  { routeId: "logistics-icd", path: "/logistics/icd/", title: "Inland Container Depots", stage: "full", ownerRole: "S" },
  { routeId: "logistics-parks", path: "/logistics/parks/", title: "Logistics Parks", stage: "full", ownerRole: "S" },

  // Location explorer + eight geography-candidate detail routes (Agent P)
  { routeId: "locations", path: "/locations/", title: "Locations", stage: "full", ownerRole: "P" },
  { routeId: "location-manali", path: "/locations/manali/", title: "Manali (candidate)", stage: "full", ownerRole: "P" },
  { routeId: "location-vichoor", path: "/locations/vichoor/", title: "Vichoor (candidate)", stage: "full", ownerRole: "P" },
  { routeId: "location-ambur", path: "/locations/ambur/", title: "Ambur (candidate)", stage: "full", ownerRole: "P" },
  { routeId: "location-visakhapatnam", path: "/locations/visakhapatnam/", title: "Visakhapatnam (candidate)", stage: "full", ownerRole: "P" },
  { routeId: "location-arakkonam", path: "/locations/arakkonam/", title: "Arakkonam (candidate)", stage: "full", ownerRole: "P" },
  { routeId: "location-pondicherry", path: "/locations/pondicherry/", title: "Pondicherry (candidate)", stage: "full", ownerRole: "P" },
  { routeId: "location-bengaluru", path: "/locations/bengaluru/", title: "Bengaluru (candidate)", stage: "full", ownerRole: "P" },
  { routeId: "location-gummidipoondi", path: "/locations/gummidipoondi/", title: "Gummidipoondi (candidate)", stage: "full", ownerRole: "P" },

  // Allied hub + pages (Agent A)
  { routeId: "allied", path: "/allied/", title: "Allied Services", stage: "full", ownerRole: "A" },
  { routeId: "allied-engineering", path: "/allied/engineering/", title: "Engineering (review pending decision)", stage: "full", ownerRole: "A" },
  { routeId: "allied-agro", path: "/allied/agro/", title: "Agro Processing", stage: "full", ownerRole: "A" },
  { routeId: "allied-it", path: "/allied/it/", title: "IT Services", stage: "full", ownerRole: "A" },

  // Tariffs, contact/enquiry/tracking journeys, review register (T / J / R)
  { routeId: "tariffs", path: "/tariffs/", title: "Tariffs", stage: "full", ownerRole: "T" },
  { routeId: "contact", path: "/contact/", title: "Contact", stage: "full", ownerRole: "J" },
  { routeId: "request-quote", path: "/request-quote/", title: "Request a Quote (local-only demo)", stage: "full", ownerRole: "J" },
  { routeId: "tracking", path: "/tracking/", title: "Tracking", stage: "full", ownerRole: "J" },
  { routeId: "review", path: "/review/", title: "Review — missing-data register", stage: "full", ownerRole: "R" },

  // Not-found (Agent U, ST-003) — emitted as the static 404.html page
  { routeId: "not-found", path: "404.html", title: "Page not found", stage: "skeleton", ownerRole: "U" },
] as const;

const BY_ROUTE_ID: ReadonlyMap<string, RouteRecord> = new Map(
  ROUTE_MANIFEST.map((route) => [route.routeId, route]),
);

const BY_PATH: ReadonlyMap<string, RouteRecord> = new Map(
  ROUTE_MANIFEST.map((route) => [route.path, route]),
);

/** All manifest routeIds (stable order as declared above). */
export const ALL_ROUTE_IDS: readonly string[] = ROUTE_MANIFEST.map((r) => r.routeId);

/** RouteIds eligible for the skeleton stage (F-owned activation). */
export const SKELETON_ROUTE_IDS: readonly string[] = ROUTE_MANIFEST.filter(
  (r) => r.stage === "skeleton",
).map((r) => r.routeId);

export function getRouteById(routeId: string): RouteRecord | undefined {
  return BY_ROUTE_ID.get(routeId);
}

/** Exact manifest-path lookup ("/about/" or "404.html"); no trailing-slash guessing. */
export function getRouteByPath(path: string): RouteRecord | undefined {
  return BY_PATH.get(path);
}

/**
 * Deployment-stage allowlist.
 * - stage "skeleton": routes whose stage is "skeleton";
 * - stage "full": every manifest route (31 including 404.html).
 * When `implementedRouteIds` is supplied, the result is intersected
 * with it so only routes that actually have a page are enabled.
 */
export function getEnabledRoutes(
  stage: DeploymentStage,
  implementedRouteIds?: ReadonlySet<string> | readonly string[],
): RouteRecord[] {
  const implemented = implementedRouteIds ? new Set(implementedRouteIds) : undefined;
  return ROUTE_MANIFEST.filter((route) => {
    if (stage === "skeleton" && route.stage !== "skeleton") return false;
    if (implemented && !implemented.has(route.routeId)) return false;
    return true;
  });
}

export function getEnabledRouteIds(
  stage: DeploymentStage,
  implementedRouteIds?: ReadonlySet<string> | readonly string[],
): string[] {
  return getEnabledRoutes(stage, implementedRouteIds).map((r) => r.routeId);
}

/** True when `routeId` is enabled at `stage` (and implemented, if a set is given). */
export function isRouteEnabled(
  routeId: string,
  stage: DeploymentStage,
  implementedRouteIds?: ReadonlySet<string> | readonly string[],
): boolean {
  return getEnabledRoutes(stage, implementedRouteIds).some((r) => r.routeId === routeId);
}
