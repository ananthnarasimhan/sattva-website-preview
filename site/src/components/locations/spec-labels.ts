/**
 * ST-013 (Agent P) — presentation helpers for the location explorer.
 *
 * Labels below are interface microcopy supplied by ST-013 following the
 * suggested SpecificationRows labels in work-status/ST-007.md §6. They
 * assert no business value: every value on a candidate page is rendered
 * from the candidate's EvidenceField (sourced text, or a bold-red
 * MissingData marker via EvidenceText) — never from this file.
 *
 * Semantics preserved (ST-007 §6): `securityCoverage` ("Security
 * arrangements") is NOT operating hours; `operatingHours` is only
 * "Delivery/receipt operating hours"; `proposedExpansion` is labelled
 * "Proposed expansion (not current capacity)" — proposed is never
 * presented as current capacity.
 *
 * Slugs/paths are derived single-sourced from each candidate's
 * `routeId` through the F-owned route manifest (config/routes.ts), so
 * the explorer index and the [slug] detail routes can never drift
 * apart. The fallback (`location-<slug>` → `/locations/<slug>/`) is
 * only a manifest-miss safety net.
 */
import { getRouteById } from "../../config/routes";
import type { FacilityCandidate } from "../../contracts/facility";

/** Human labels for SpecificationRows, keyed by stable spec key (ST-007 §6). */
export const SPEC_LABELS: Readonly<Record<string, string>> = {
  postalAddress: "Postal address",
  legalOperator: "Operating entity",
  classification: "Classification",
  startYear: "Operations start year",
  operationalStatus: "Operational status",
  siteArea: "Site area",
  siteLocation: "Location description",
  warehouseCapacity: "Warehouse capacity",
  projectCargoCapacity: "Project cargo capacity",
  openBondCapacity: "Open bond cargo capacity",
  bondedCapacity: "Public bonded warehouse capacity",
  generalWarehouseCapacity: "General warehouse capacity",
  proposedExpansion: "Proposed expansion (not current capacity)",
  emptyDepotCapacity: "Empty container depot area",
  openYardArea: "Open yard area",
  carYardArea: "Car yard area",
  containerRailTerminalOpenArea: "Container rail terminal open area",
  containerRailTerminalCoveredArea: "Container rail terminal covered area",
  domesticRailTerminalOpenArea: "Domestic rail terminal open area",
  domesticRailTerminalCoveredArea: "Domestic rail terminal covered area",
  teuCapacity: "Annual TEU handling capacity",
  portDistance: "Distance from ports",
  distanceFromChennai: "Distance from Chennai",
  equipment: "Handling equipment",
  equipmentTonnages: "Handling equipment tonnages",
  coldStorage: "Cold storage",
  servicesAndCommodities: "Services offered",
  customsAuthorisation: "Customs and bonded authorisations",
  certifications: "Certifications",
  powerBackup: "Power backup",
  fireSafetySystems: "Fire safety systems",
  weighbridgeCapacity: "Weighbridge capacity",
  securityCoverage: "Security arrangements",
  operatingHours: "Delivery/receipt operating hours",
  railSiding: "Rail siding",
  railConnectivity: "Rail connectivity",
  railNotification: "Rail terminal notification",
  privateSectorClaim: "Private-sector status claim",
  placeNameSpelling: "Place-name spelling",
  plotNumbers: "Plot numbers",
  pinCode: "PIN code",
  cityOfficeAddress: "City office address",
  billingSystems: "Billing systems",
  operationsTechnology: "Operations systems",
  estateInfrastructure: "Estate infrastructure",
  pullichapallamSite: "Pullichapallam address context",
  thodamanathamSite: "Thodamanatham address context",
  thuthipetSite: "Thuthipet address context",
  contacts: "Contacts",
  directions: "Directions",
};

/**
 * Label for one spec key. Known keys use SPEC_LABELS; an unknown key
 * (a future L-added spec) falls back to a readable camelCase split —
 * interface text only, never a value.
 */
export function specLabel(key: string): string {
  const known = SPEC_LABELS[key];
  if (known) return known;
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase());
}

/** Spec keys rendered in their own dedicated sections, not the main spec rows. */
export const CONTACTS_SPEC_KEY = "contacts";
export const DIRECTIONS_SPEC_KEY = "directions";

/**
 * Pondicherry sub-site spec keys. On the Pondicherry page these fields
 * are rendered once, in place, inside the separate sub-site contexts
 * (PONDICHERRY_SUB_SITES, same SITE-* issues) — not duplicated in the
 * main specification rows.
 */
export const SUBSITE_SPEC_KEYS: readonly string[] = [
  "pullichapallamSite",
  "thodamanathamSite",
  "thuthipetSite",
];

/** URL slug for a candidate, derived from its manifest route path. */
export function candidateSlug(candidate: FacilityCandidate): string {
  const path = getRouteById(candidate.routeId)?.path;
  if (path) {
    const match = path.match(/^\/locations\/([^/]+)\/$/);
    if (match) return match[1];
  }
  return candidate.routeId.replace(/^location-/, "");
}

/** Manifest path for a candidate detail page (single source with [slug]). */
export function candidatePath(candidate: FacilityCandidate): string {
  return getRouteById(candidate.routeId)?.path ?? `/locations/${candidateSlug(candidate)}/`;
}

/**
 * De-duplicated captured source-section labels for a candidate, in
 * source order. These section strings are the candidate's sourced
 * descriptive context (which captured sections mention the geography);
 * they carry no spec values and assert no facility boundary.
 */
export function candidateSourceSections(candidate: FacilityCandidate): string[] {
  const seen = new Set<string>();
  const sections: string[] = [];
  for (const ref of candidate.sourceRefs) {
    const section = ref.section.trim();
    if (section !== "" && !seen.has(section)) {
      seen.add(section);
      sections.push(section);
    }
  }
  return sections;
}
