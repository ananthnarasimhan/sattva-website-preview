/**
 * Contract v1 — RouteRecord and deployment stages (stories.md §5).
 * The manifest of all 31 planned routes lives in site/src/config/routes.ts
 * (Agent F owns route IDs and activation; only F changes them later).
 */

export type DeploymentStage = "skeleton" | "full";

export interface RouteRecord {
  /** Stable route ID, e.g. "home", "about-philosophy", "not-found". */
  routeId: string;
  /**
   * Path relative to the configured base: leading-slash trailing-slash
   * directory routes ("/about/philosophy/"), "/" for home, and
   * "404.html" for the not-found page.
   */
  path: string;
  /** Working manifest label (implementation data, not a business claim). */
  title: string;
  /**
   * Earliest deployment stage this route is eligible for:
   * "skeleton" = eligible in the early skeleton preview,
   * "full" = only in the full preview.
   */
  stage: DeploymentStage;
  /** Owning agent role code from stories.md §6, e.g. "H", "U", "C". */
  ownerRole: string;
}
