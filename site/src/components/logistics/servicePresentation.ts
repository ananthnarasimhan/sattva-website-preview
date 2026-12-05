/**
 * ST-012 (Agent S) — presentation helpers for the logistics service
 * pages. Presentation/interface data ONLY: route order, unresolved-
 * field labels, media-slot IDs and manifest path lookups. No business
 * facts live here; every value rendered on the pages comes from the
 * Agent L records in content/logistics + content/facilities, or from
 * an unresolved EvidenceField that delegates to MissingData.
 *
 * Ordering rule (work-status/ST-007.md §6 + DESIGN ServiceGrid):
 * the hub ServiceGrid order is CFS, ICD, 4PL, Parks by routeId —
 * NOT the LOGISTICS_SERVICES record order (4PL, CFS, ICD, Parks).
 */
import type { FacilityCandidate } from "../../contracts/facility";
import type { SourceRef } from "../../contracts/source-ref";
import { getRouteById } from "../../config/routes";
import { sitePath } from "../../lib/base-path";
import {
  LOGISTICS_SERVICES,
  type LogisticsServiceRecord,
} from "../../content/logistics/services";

/** ServiceGrid DOM order by manifest routeId (DESIGN.md layout rule). */
export const SERVICE_GRID_ROUTE_ORDER: readonly string[] = [
  "logistics-cfs",
  "logistics-icd",
  "logistics-4pl",
  "logistics-parks",
];

export function getServiceGridServices(): LogisticsServiceRecord[] {
  return SERVICE_GRID_ROUTE_ORDER.flatMap((routeId) => {
    const service = LOGISTICS_SERVICES.find((s) => s.routeId === routeId);
    return service ? [service] : [];
  });
}

/**
 * One unresolved-media slot per detail page. All four asset records
 * are unresolved in the Agent M registry, so ResponsiveAsset renders
 * its white gap panel with the asset issue marker — never an image,
 * never a guessed facility photograph.
 */
export const SERVICE_MEDIA_ASSET_ID: Readonly<Record<string, string>> = {
  "4pl": "asset-service-4pl-01",
  cfs: "asset-service-cfs-01",
  icd: "asset-service-icd-01",
  parks: "asset-service-logistics-parks-01",
};

/** Short blue cell label for the ServiceGrid (interface abbreviation). */
export const SERVICE_SHORT_LABEL: Readonly<Record<string, string>> = {
  cfs: "CFS",
  icd: "ICD",
  "4pl": "4PL",
  parks: "Parks",
};

/**
 * Labels for every unresolved field key rendered by ST-012:
 * service `claims`, reused Home-description `claims`, and facility
 * candidate specs (labels per work-status/ST-007.md §6, extended
 * only where a key had no suggested label). A label names the slot;
 * the EvidenceField itself renders the bold-red marker in place of
 * any value. Unknown keys fall back to a humanised key so a future
 * L key still renders labelled, never blank.
 */
const FIELD_LABELS: Readonly<Record<string, string>> = {
  // Service claims (§§6–9)
  startedOperations: "Operations start year",
  networkInfrastructureClaims: "Infrastructure network claims",
  fleetSize: "Owned and contracted fleet size",
  warehousingSpaceFigure: "Total warehousing space figure",
  customsNotified: "Customs notification status",
  shippingLineCoverage: "Shipping-line coverage wording",
  publicBondedWarehouses: "Public bonded warehouses within the premises",
  pilferageRiskElimination: "Pilferage-risk wording",
  onPremisesCustomsProcessing: "On-premises customs processing",
  publicBondedWarehouseBenefit: "Public bonded warehouse benefit wording",
  parkFacilities: "Logistics park facilities wording",
  coldStorage: "Cold storage",
  costBenefitClaim: "Cost-benefit wording",
  // Reused Home-description claims (§1)
  bondedWarehousingOnPremises: "Bonded warehousing on the premises",
  roadAndRailServices: "Road and rail services wording",
  openAccess: "Open-access rail terminal wording",
  exportWarehousingCapabilities: "Export warehousing capabilities",
  bondedBenefitClaim: "Bonded warehousing benefit wording",
  efficiencyClaim: "Transportation efficiency wording",
  openingStatusAndDate: "Bengaluru opening status and date",
  placeNameSpelling: "Place-name spelling",
  roadRailProject: "Road-rail project wording",
  // Facility candidate specs
  postalAddress: "Postal address",
  startYear: "Operations start year",
  operationalStatus: "Operational status",
  siteArea: "Site area",
  warehouseCapacity: "Warehouse capacity",
  projectCargoCapacity: "Project cargo capacity",
  openBondCapacity: "Open bond cargo capacity",
  bondedCapacity: "Public bonded warehouse capacity",
  generalWarehouseCapacity: "General warehouse capacity",
  proposedExpansion: "Proposed expansion (not current capacity)",
  teuCapacity: "Annual TEU handling capacity",
  portDistance: "Distance from ports",
  distanceFromChennai: "Distance from Chennai",
  equipment: "Handling equipment",
  equipmentTonnages: "Handling equipment tonnages",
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
  emptyDepotCapacity: "Empty container depot area",
  openYardArea: "Open yard area",
  carYardArea: "Car yard area",
  containerRailTerminalOpenArea: "Container rail terminal open area",
  containerRailTerminalCoveredArea: "Container rail terminal covered area",
  domesticRailTerminalCoveredArea: "Domestic rail terminal covered area",
  domesticRailTerminalOpenArea: "Domestic rail terminal open area",
  siteLocation: "Location description",
  legalOperator: "Operating entity",
  classification: "Classification",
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

export function labelForFieldKey(key: string): string {
  const known = FIELD_LABELS[key];
  if (known) return known;
  const spaced = key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim();
  return spaced ? spaced.charAt(0).toUpperCase() + spaced.slice(1) : key;
}

/** De-duplicated captured-source section names for provenance lines. */
export function sourceSectionsText(refs: readonly SourceRef[]): string {
  const sections: string[] = [];
  for (const ref of refs) {
    if (ref.section && !sections.includes(ref.section)) {
      sections.push(ref.section);
    }
  }
  return sections.join("; ");
}

/** Manifest path for a service record, base-prefixed exactly once. */
export function serviceHref(service: LogisticsServiceRecord): string {
  const route = getRouteById(service.routeId);
  return sitePath(route?.path ?? `/logistics/${service.id}/`);
}

/**
 * Manifest path for a geography-candidate detail page (planned
 * route owned by Agent P, ST-013). The candidate label is an L
 * record field; the path comes from the F-owned route manifest.
 */
export function candidateHref(candidate: FacilityCandidate): string {
  const route = getRouteById(candidate.routeId);
  const slug = candidate.id.replace(/^facility-/, "");
  return sitePath(route?.path ?? `/locations/${slug}/`);
}

/** Planned tariff-inventory route (owned by Agent T, ST-016). */
export function tariffsHref(): string {
  const route = getRouteById("tariffs");
  return sitePath(route?.path ?? "/tariffs/");
}
