/**
 * ST-007 (Agent L) — the eight source-geography FacilityCandidate records
 * (stories.md ST-007; contract v1 facility.ts; RB-13/RB-14).
 *
 * These are preview candidates sourced from §§6–9 geography sections,
 * NEVER a certified count of current terminals. Every identity, address,
 * capacity, area, distance, hours, equipment, certification,
 * authorisation and operational-status claim is an unresolved
 * EvidenceField referencing a child DataIssue in ./issues.ts — no
 * conflicting source variant is chosen, averaged, or carried as a public
 * value (variant values live only in the restricted ledger,
 * work-status/ST-007.md). Contacts are withheld; directions are missing
 * (postal-only source). No coordinates, rail/customs services, SLAs or
 * contacts are invented.
 *
 * Spec keys are stable field short-names; ST-013 should render each spec
 * through its EvidenceField (sourced text or bold-red marker). Semantics
 * to preserve: `securityCoverage` is NOT operating hours;
 * `operatingHours` exists only where round-the-clock delivery/receipt
 * was asserted; `proposedExpansion` is proposed, never current capacity;
 * Pondicherry sub-site contexts are separately captured and unmerged;
 * Bengaluru is ONE candidate with unresolved classification.
 *
 * Join points for ST-013 (Option C page families): TariffRows join by
 * candidate `id` (Agent T records carry facilityCandidateId — L records
 * intentionally carry no tariff fields); media slots consume Agent M
 * asset records via ResponsiveAsset (L records intentionally carry no
 * asset IDs). SpecificationRows labels are supplied by ST-013 per spec
 * key (suggested labels: work-status/ST-007.md).
 */
import type { EvidenceField, UnresolvedFieldStatus } from "../../contracts/evidence-field";
import type { FacilityCandidate } from "../../contracts/facility";
import type { SourceRef } from "../../contracts/source-ref";

const DOC = "sattva-website-content.md";
const CFS_URL = "https://sattva.in/cfs.php";
const ICD_URL = "https://sattva.in/icd.php";
const PARKS_URL = "https://sattva.in/logistics-parks.php";
const HOME_URL = "https://sattva.in/";

const ref = (section: string, sourceUrl?: string): SourceRef =>
  sourceUrl ? { document: DOC, section, sourceUrl } : { document: DOC, section };

function unresolved<T>(
  status: Exclude<UnresolvedFieldStatus, "sourced">,
  issueId: string,
  sourceRefs: SourceRef[],
): EvidenceField<T> {
  return { status, issueId, sourceRefs };
}
const nc = (issueId: string, sourceRefs: SourceRef[]): EvidenceField<unknown> =>
  unresolved("needs-confirmation", issueId, sourceRefs);
const conflicting = (issueId: string, sourceRefs: SourceRef[]): EvidenceField<unknown> =>
  unresolved("conflicting", issueId, sourceRefs);
const withheld = (issueId: string, sourceRefs: SourceRef[]): EvidenceField<unknown> =>
  unresolved("withheld", issueId, sourceRefs);
const missing = (issueId: string, sourceRefs: SourceRef[]): EvidenceField<unknown> =>
  unresolved("missing", issueId, sourceRefs);
const identityNc = (issueId: string, sourceRefs: SourceRef[]): EvidenceField<string> =>
  unresolved("needs-confirmation", issueId, sourceRefs);
const identityConflicting = (issueId: string, sourceRefs: SourceRef[]): EvidenceField<string> =>
  unresolved("conflicting", issueId, sourceRefs);
const addressNc = identityNc;

// ------------------------------------------------------------------ Manali
const MANALI_REFS: SourceRef[] = [
  ref("§7 Container Freight Stations — Manali, Chennai (Infrastructure; Office Address)", CFS_URL),
];
const manali: FacilityCandidate = {
  id: "facility-manali",
  label: "Manali",
  routeId: "location-manali",
  sourceRefs: MANALI_REFS,
  identity: identityNc("DATA-FACILITIES-MANALI-IDENTITY", MANALI_REFS),
  specs: {
    postalAddress: addressNc("DATA-FACILITIES-MANALI-IDENTITY", MANALI_REFS),
    startYear: nc("DATA-FACILITIES-MANALI-START-YEAR", MANALI_REFS),
    operationalStatus: nc("DATA-FACILITIES-MANALI-OPERATIONAL-STATUS", MANALI_REFS),
    siteArea: nc("DATA-FACILITIES-MANALI-SITE-AREA", MANALI_REFS),
    warehouseCapacity: nc("DATA-FACILITIES-MANALI-WAREHOUSE-CAPACITY", MANALI_REFS),
    projectCargoCapacity: nc("DATA-FACILITIES-MANALI-PROJECT-CARGO-CAPACITY", MANALI_REFS),
    openBondCapacity: nc("DATA-FACILITIES-MANALI-OPEN-BOND-CAPACITY", MANALI_REFS),
    teuCapacity: nc("DATA-FACILITIES-MANALI-TEU-CAPACITY", MANALI_REFS),
    portDistance: nc("DATA-FACILITIES-MANALI-PORT-DISTANCE", MANALI_REFS),
    equipment: nc("DATA-FACILITIES-MANALI-EQUIPMENT", MANALI_REFS),
    servicesAndCommodities: nc("DATA-FACILITIES-MANALI-SERVICES-COMMODITIES", MANALI_REFS),
    customsAuthorisation: nc("DATA-FACILITIES-MANALI-CUSTOMS-AUTHORISATION", MANALI_REFS),
    contacts: withheld("DATA-FACILITIES-MANALI-CONTACTS", MANALI_REFS),
    directions: missing("DATA-FACILITIES-DIRECTIONS", MANALI_REFS),
  },
};

// ------------------------------------------------------------------ Vichoor
const VICHOOR_REFS: SourceRef[] = [
  ref("§7 Container Freight Stations — Vichoor, Chennai (Infrastructure; Office Address)", CFS_URL),
];
const vichoor: FacilityCandidate = {
  id: "facility-vichoor",
  label: "Vichoor",
  routeId: "location-vichoor",
  sourceRefs: VICHOOR_REFS,
  identity: identityNc("DATA-FACILITIES-VICHOOR-IDENTITY", VICHOOR_REFS),
  specs: {
    postalAddress: addressNc("DATA-FACILITIES-VICHOOR-IDENTITY", VICHOOR_REFS),
    startYear: nc("DATA-FACILITIES-VICHOOR-START-YEAR", VICHOOR_REFS),
    operationalStatus: nc("DATA-FACILITIES-VICHOOR-OPERATIONAL-STATUS", VICHOOR_REFS),
    siteArea: nc("DATA-FACILITIES-VICHOOR-SITE-AREA", VICHOOR_REFS),
    warehouseCapacity: nc("DATA-FACILITIES-VICHOOR-WAREHOUSE-CAPACITY", VICHOOR_REFS),
    projectCargoCapacity: nc("DATA-FACILITIES-VICHOOR-PROJECT-CARGO-CAPACITY", VICHOOR_REFS),
    openBondCapacity: nc("DATA-FACILITIES-VICHOOR-OPEN-BOND-CAPACITY", VICHOOR_REFS),
    teuCapacity: nc("DATA-FACILITIES-VICHOOR-TEU-CAPACITY", VICHOOR_REFS),
    portDistance: nc("DATA-FACILITIES-VICHOOR-PORT-DISTANCE", VICHOOR_REFS),
    equipment: nc("DATA-FACILITIES-VICHOOR-EQUIPMENT", VICHOOR_REFS),
    coldStorage: nc("DATA-FACILITIES-VICHOOR-COLD-STORAGE", VICHOOR_REFS),
    servicesAndCommodities: nc("DATA-FACILITIES-VICHOOR-SERVICES-COMMODITIES", VICHOOR_REFS),
    customsAuthorisation: nc("DATA-FACILITIES-VICHOOR-CUSTOMS-AUTHORISATION", VICHOOR_REFS),
    contacts: withheld("DATA-FACILITIES-VICHOOR-CONTACTS", VICHOOR_REFS),
    directions: missing("DATA-FACILITIES-DIRECTIONS", VICHOOR_REFS),
  },
};

// ------------------------------------------------------------------ Ambur
const AMBUR_REFS: SourceRef[] = [
  ref("§7 Container Freight Stations — Ambur (Infrastructure; Office Address)", CFS_URL),
];
const ambur: FacilityCandidate = {
  id: "facility-ambur",
  label: "Ambur",
  routeId: "location-ambur",
  sourceRefs: AMBUR_REFS,
  identity: identityConflicting("DATA-FACILITIES-AMBUR-CLASSIFICATION", AMBUR_REFS),
  specs: {
    legalOperator: conflicting("DATA-FACILITIES-AMBUR-LEGAL-OPERATOR", AMBUR_REFS),
    postalAddress: unresolved<string>("conflicting", "DATA-FACILITIES-AMBUR-DOOR-NUMBER", [
      ...AMBUR_REFS,
      ref("Appendix A — CFS tariffs (Ambur document identity)", CFS_URL),
    ]),
    startYear: nc("DATA-FACILITIES-AMBUR-START-YEAR", AMBUR_REFS),
    operationalStatus: nc("DATA-FACILITIES-AMBUR-OPERATIONAL-STATUS", AMBUR_REFS),
    siteLocation: nc("DATA-FACILITIES-AMBUR-SITE-LOCATION", AMBUR_REFS),
    siteArea: nc("DATA-FACILITIES-AMBUR-SITE-AREA", AMBUR_REFS),
    openYardArea: nc("DATA-FACILITIES-AMBUR-OPEN-YARD-AREA", AMBUR_REFS),
    warehouseCapacity: nc("DATA-FACILITIES-AMBUR-WAREHOUSE-CAPACITY", AMBUR_REFS),
    equipment: nc("DATA-FACILITIES-AMBUR-EQUIPMENT", AMBUR_REFS),
    weighbridgeCapacity: nc("DATA-FACILITIES-AMBUR-WEIGHBRIDGE-CAPACITY", AMBUR_REFS),
    customsAuthorisation: nc("DATA-FACILITIES-AMBUR-CUSTOMS-AUTHORISATION", AMBUR_REFS),
    servicesAndCommodities: nc("DATA-FACILITIES-AMBUR-SERVICES-COMMODITIES", AMBUR_REFS),
    billingSystems: nc("DATA-FACILITIES-AMBUR-BILLING-SYSTEMS", AMBUR_REFS),
    securityCoverage: nc("DATA-FACILITIES-AMBUR-SECURITY-COVERAGE", AMBUR_REFS),
    contacts: withheld("DATA-FACILITIES-AMBUR-CONTACTS", AMBUR_REFS),
    directions: missing("DATA-FACILITIES-DIRECTIONS", AMBUR_REFS),
  },
};

// ---------------------------------------------------------- Visakhapatnam
const VISAKHA_REFS: SourceRef[] = [
  ref("§7 Container Freight Stations — Visakhapatnam (Infrastructure; Office Address)", CFS_URL),
];
const visakhapatnam: FacilityCandidate = {
  id: "facility-visakhapatnam",
  label: "Visakhapatnam",
  routeId: "location-visakhapatnam",
  sourceRefs: VISAKHA_REFS,
  identity: identityNc("DATA-FACILITIES-VISAKHAPATNAM-IDENTITY", VISAKHA_REFS),
  specs: {
    postalAddress: addressNc("DATA-FACILITIES-VISAKHAPATNAM-IDENTITY", VISAKHA_REFS),
    startYear: nc("DATA-FACILITIES-VISAKHAPATNAM-START-YEAR", VISAKHA_REFS),
    operationalStatus: nc("DATA-FACILITIES-VISAKHAPATNAM-OPERATIONAL-STATUS", VISAKHA_REFS),
    siteArea: conflicting("DATA-FACILITIES-VISAKHAPATNAM-AREA-SCOPE", VISAKHA_REFS),
    warehouseCapacity: nc("DATA-FACILITIES-VISAKHAPATNAM-WAREHOUSE-CAPACITY", VISAKHA_REFS),
    bondedCapacity: nc("DATA-FACILITIES-VISAKHAPATNAM-BONDED-CAPACITY", VISAKHA_REFS),
    generalWarehouseCapacity: nc("DATA-FACILITIES-VISAKHAPATNAM-GENERAL-WAREHOUSE-CAPACITY", VISAKHA_REFS),
    proposedExpansion: nc("DATA-FACILITIES-VISAKHAPATNAM-PROPOSED-EXPANSION", VISAKHA_REFS),
    railSiding: nc("DATA-FACILITIES-VISAKHAPATNAM-RAIL-SIDING", VISAKHA_REFS),
    siteLocation: nc("DATA-FACILITIES-VISAKHAPATNAM-SITE-LOCATION", VISAKHA_REFS),
    powerBackup: nc("DATA-FACILITIES-VISAKHAPATNAM-POWER-BACKUP", VISAKHA_REFS),
    fireSafetySystems: nc("DATA-FACILITIES-VISAKHAPATNAM-FIRE-SAFETY-SYSTEMS", VISAKHA_REFS),
    equipment: nc("DATA-FACILITIES-VISAKHAPATNAM-EQUIPMENT", VISAKHA_REFS),
    emptyDepotCapacity: nc("DATA-FACILITIES-VISAKHAPATNAM-EMPTY-DEPOT-SFT", VISAKHA_REFS),
    certifications: nc("DATA-FACILITIES-VISAKHAPATNAM-CERTIFICATIONS", VISAKHA_REFS),
    operatingHours: nc("DATA-FACILITIES-SPECS-ROUND-THE-CLOCK", VISAKHA_REFS),
    customsAuthorisation: nc("DATA-FACILITIES-VISAKHAPATNAM-CUSTOMS-AUTHORISATION", VISAKHA_REFS),
    servicesAndCommodities: nc("DATA-FACILITIES-VISAKHAPATNAM-SERVICES-COMMODITIES", VISAKHA_REFS),
    weighbridgeCapacity: nc("DATA-FACILITIES-VISAKHAPATNAM-WEIGHBRIDGE-CAPACITY", VISAKHA_REFS),
    operationsTechnology: nc("DATA-FACILITIES-VISAKHAPATNAM-OPERATIONS-TECHNOLOGY", VISAKHA_REFS),
    contacts: withheld("DATA-FACILITIES-VISAKHAPATNAM-CONTACTS", VISAKHA_REFS),
    directions: missing("DATA-FACILITIES-DIRECTIONS", VISAKHA_REFS),
  },
};

// --------------------------------------------------------------- Arakkonam
const ARAK_REFS: SourceRef[] = [
  ref("§8 Inland Container Depots — Arakkonam (Infrastructure; CRT; DRT; Office Address)", ICD_URL),
];
const arakkonam: FacilityCandidate = {
  id: "facility-arakkonam",
  label: "Arakkonam",
  routeId: "location-arakkonam",
  sourceRefs: ARAK_REFS,
  identity: identityNc("DATA-FACILITIES-ARAKKONAM-IDENTITY", ARAK_REFS),
  specs: {
    postalAddress: addressNc("DATA-FACILITIES-ARAKKONAM-IDENTITY", ARAK_REFS),
    startYear: nc("DATA-FACILITIES-ARAKKONAM-START-YEAR", ARAK_REFS),
    operationalStatus: nc("DATA-FACILITIES-ARAKKONAM-OPERATIONAL-STATUS", ARAK_REFS),
    privateSectorClaim: nc("DATA-FACILITIES-ARAKKONAM-ONLY-PRIVATE-SECTOR", ARAK_REFS),
    railNotification: nc("DATA-FACILITIES-ARAKKONAM-RAIL-NOTIFICATION", ARAK_REFS),
    railConnectivity: nc("DATA-FACILITIES-ARAKKONAM-RAIL-CONNECTIVITY", ARAK_REFS),
    siteArea: nc("DATA-FACILITIES-ARAKKONAM-AREA-SCOPE", ARAK_REFS),
    carYardArea: nc("DATA-FACILITIES-ARAKKONAM-AREA-SCOPE", ARAK_REFS),
    containerRailTerminalOpenArea: nc("DATA-FACILITIES-ARAKKONAM-AREA-SCOPE", ARAK_REFS),
    containerRailTerminalCoveredArea: nc("DATA-FACILITIES-ARAKKONAM-AREA-SCOPE", ARAK_REFS),
    domesticRailTerminalCoveredArea: nc("DATA-FACILITIES-ARAKKONAM-AREA-SCOPE", ARAK_REFS),
    domesticRailTerminalOpenArea: nc("DATA-FACILITIES-ARAKKONAM-AREA-SCOPE", ARAK_REFS),
    equipment: nc("DATA-FACILITIES-ARAKKONAM-EQUIPMENT", ARAK_REFS),
    securityCoverage: nc("DATA-FACILITIES-ARAKKONAM-SECURITY-COVERAGE", ARAK_REFS),
    powerBackup: nc("DATA-FACILITIES-ARAKKONAM-POWER-BACKUP", ARAK_REFS),
    customsAuthorisation: nc("DATA-FACILITIES-ARAKKONAM-CUSTOMS-AUTHORISATION", ARAK_REFS),
    servicesAndCommodities: nc("DATA-FACILITIES-ARAKKONAM-SERVICES-COMMODITIES", ARAK_REFS),
    siteLocation: nc("DATA-FACILITIES-ARAKKONAM-SITE-LOCATION", ARAK_REFS),
    contacts: withheld("DATA-FACILITIES-ARAKKONAM-CONTACTS", ARAK_REFS),
    directions: missing("DATA-FACILITIES-DIRECTIONS", ARAK_REFS),
  },
};

// -------------------------------------------------------------- Pondicherry
const PONDY_REFS: SourceRef[] = [
  ref("§8 Inland Container Depots — Pondicherry (Infrastructure; Office Address)", ICD_URL),
  ref("§9 Logistics Park — Pondicherry (Infrastructure; Office Addresses)", PARKS_URL),
];
const pondicherry: FacilityCandidate = {
  id: "facility-pondicherry",
  label: "Pondicherry",
  routeId: "location-pondicherry",
  sourceRefs: PONDY_REFS,
  identity: identityConflicting("DATA-FACILITIES-PONDICHERRY-GROUPING", PONDY_REFS),
  specs: {
    postalAddress: unresolved<string>("conflicting", "DATA-FACILITIES-PONDICHERRY-GROUPING", PONDY_REFS),
    classification: conflicting("DATA-FACILITIES-PONDICHERRY-CLASSIFICATION", PONDY_REFS),
    pullichapallamSite: conflicting("DATA-FACILITIES-PONDICHERRY-SITE-PULLICHAPALLAM", [PONDY_REFS[0]]),
    thodamanathamSite: conflicting("DATA-FACILITIES-PONDICHERRY-SITE-THODAMANATHAM", [PONDY_REFS[1]]),
    thuthipetSite: conflicting("DATA-FACILITIES-PONDICHERRY-SITE-THUTHIPET", [PONDY_REFS[1]]),
    placeNameSpelling: conflicting("DATA-FACILITIES-PONDICHERRY-PLACE-SPELLING", [PONDY_REFS[1]]),
    startYear: nc("DATA-FACILITIES-PONDICHERRY-START-YEAR", PONDY_REFS),
    operationalStatus: nc("DATA-FACILITIES-PONDICHERRY-OPERATIONAL-STATUS", PONDY_REFS),
    siteArea: nc("DATA-FACILITIES-PONDICHERRY-SITE-AREA", PONDY_REFS),
    warehouseCapacity: nc("DATA-FACILITIES-PONDICHERRY-WAREHOUSE-CAPACITY", PONDY_REFS),
    openBondCapacity: conflicting("DATA-FACILITIES-PONDICHERRY-OPEN-BOND-SFT", PONDY_REFS),
    projectCargoCapacity: nc("DATA-FACILITIES-PONDICHERRY-PROJECT-CARGO-SFT", PONDY_REFS),
    teuCapacity: nc("DATA-FACILITIES-PONDICHERRY-TEU-CAPACITY", PONDY_REFS),
    distanceFromChennai: nc("DATA-FACILITIES-PONDICHERRY-DISTANCE-FROM-CHENNAI", PONDY_REFS),
    equipment: conflicting("DATA-FACILITIES-PONDICHERRY-EQUIPMENT-COUNTS", PONDY_REFS),
    servicesAndCommodities: nc("DATA-FACILITIES-PONDICHERRY-SERVICES-COMMODITIES", PONDY_REFS),
    customsAuthorisation: nc("DATA-FACILITIES-PONDICHERRY-CUSTOMS-AUTHORISATION", PONDY_REFS),
    contacts: withheld("DATA-FACILITIES-PONDICHERRY-CONTACTS", PONDY_REFS),
    directions: missing("DATA-FACILITIES-DIRECTIONS", PONDY_REFS),
  },
};

/**
 * Pondicherry sub-site contexts, captured separately and NOT merged:
 * one candidate route, three unresolved address contexts (Pullichapallam
 * from the ICD section; Thodamanatham and Thuthipet from the Logistics
 * Park section). Whether these are one facility, several addresses, or
 * separate facilities is unresolved (DATA-FACILITIES-PONDICHERRY-GROUPING).
 * Address wording itself stays unresolved per context — placeName is a
 * sourced context label only and asserts no facility boundary.
 */
export interface PondicherrySubSiteContext {
  /** Implementation ID for this captured context (not a facility count). */
  id: string;
  /** Sourced place-name label for the context. Asserts no facility boundary. */
  placeName: string;
  /** Unresolved address/site field for this context (see the SITE-* issue). */
  address: EvidenceField<string>;
  sourceRefs: SourceRef[];
}

export const PONDICHERRY_SUB_SITES: readonly PondicherrySubSiteContext[] = [
  {
    id: "pondicherry-pullichapallam",
    placeName: "Pullichapallam",
    address: unresolved<string>("conflicting", "DATA-FACILITIES-PONDICHERRY-SITE-PULLICHAPALLAM", [PONDY_REFS[0]]),
    sourceRefs: [PONDY_REFS[0]],
  },
  {
    id: "pondicherry-thodamanatham",
    placeName: "Thodamanatham",
    address: unresolved<string>("conflicting", "DATA-FACILITIES-PONDICHERRY-SITE-THODAMANATHAM", [PONDY_REFS[1]]),
    sourceRefs: [PONDY_REFS[1]],
  },
  {
    id: "pondicherry-thuthipet",
    placeName: "Thuthipet",
    address: unresolved<string>("conflicting", "DATA-FACILITIES-PONDICHERRY-SITE-THUTHIPET", [PONDY_REFS[1]]),
    sourceRefs: [PONDY_REFS[1]],
  },
];

// --------------------------------------------------------------- Bengaluru
const BENGALURU_REFS: SourceRef[] = [
  ref("§8 Inland Container Depots — Bengaluru (Infrastructure; Office Address; City Office Address)", ICD_URL),
  ref("§9 Logistics Park — Bengaluru (Infrastructure; Office Address; City Office Address)", PARKS_URL),
];
const bengaluru: FacilityCandidate = {
  id: "facility-bengaluru",
  label: "Bengaluru",
  routeId: "location-bengaluru",
  sourceRefs: [
    ...BENGALURU_REFS,
    ref("§1 Home — New ICD and Warehouse at Bengaluru (announcement)", HOME_URL),
  ],
  identity: identityConflicting("DATA-FACILITIES-BENGALURU-CLASSIFICATION", BENGALURU_REFS),
  specs: {
    postalAddress: unresolved<string>("conflicting", "DATA-FACILITIES-BENGALURU-PLOT-NUMBERS", BENGALURU_REFS),
    siteArea: conflicting("DATA-FACILITIES-BENGALURU-ACREAGE", BENGALURU_REFS),
    warehouseCapacity: conflicting("DATA-FACILITIES-BENGALURU-WAREHOUSE-SFT", BENGALURU_REFS),
    bondedCapacity: nc("DATA-FACILITIES-BENGALURU-BONDED-SFT", BENGALURU_REFS),
    emptyDepotCapacity: nc("DATA-FACILITIES-BENGALURU-EMPTY-DEPOT-SFT", BENGALURU_REFS),
    plotNumbers: conflicting("DATA-FACILITIES-BENGALURU-PLOT-NUMBERS", BENGALURU_REFS),
    pinCode: conflicting("DATA-FACILITIES-BENGALURU-PIN", BENGALURU_REFS),
    placeNameSpelling: conflicting("DATA-FACILITIES-BENGALURU-PLACE-SPELLING", [
      ...BENGALURU_REFS,
      ref("§1 Home — New ICD and Warehouse at Bengaluru (announcement)", HOME_URL),
    ]),
    startYear: nc("DATA-FACILITIES-BENGALURU-START-YEAR", BENGALURU_REFS),
    operationalStatus: nc("DATA-FACILITIES-BENGALURU-OPERATIONAL-STATUS", BENGALURU_REFS),
    equipment: conflicting("DATA-FACILITIES-BENGALURU-EQUIPMENT-COUNTS", BENGALURU_REFS),
    powerBackup: nc("DATA-FACILITIES-BENGALURU-POWER-BACKUP", BENGALURU_REFS),
    customsAuthorisation: nc("DATA-FACILITIES-BENGALURU-CUSTOMS-AUTHORISATION", BENGALURU_REFS),
    certifications: nc("DATA-FACILITIES-BENGALURU-CERTIFICATIONS", BENGALURU_REFS),
    operationsTechnology: nc("DATA-FACILITIES-BENGALURU-OPERATIONS-TECHNOLOGY", BENGALURU_REFS),
    fireSafetySystems: nc("DATA-FACILITIES-BENGALURU-FIRE-SAFETY-SYSTEMS", BENGALURU_REFS),
    weighbridgeCapacity: nc("DATA-FACILITIES-BENGALURU-WEIGHBRIDGE-CAPACITY", BENGALURU_REFS),
    operatingHours: nc("DATA-FACILITIES-SPECS-ROUND-THE-CLOCK", BENGALURU_REFS),
    servicesAndCommodities: nc("DATA-FACILITIES-BENGALURU-SERVICES-COMMODITIES", BENGALURU_REFS),
    cityOfficeAddress: addressNc("DATA-FACILITIES-BENGALURU-CITY-OFFICE", BENGALURU_REFS),
    contacts: withheld("DATA-FACILITIES-BENGALURU-CONTACTS", BENGALURU_REFS),
    directions: missing("DATA-FACILITIES-DIRECTIONS", BENGALURU_REFS),
  },
};

// ----------------------------------------------------------- Gummidipoondi
const GUMMI_REFS: SourceRef[] = [
  ref("§9 Logistics Park — Gummidipoondi (Infrastructure; Equipment; Office Address)", PARKS_URL),
];
const gummidipoondi: FacilityCandidate = {
  id: "facility-gummidipoondi",
  label: "Gummidipoondi",
  routeId: "location-gummidipoondi",
  sourceRefs: GUMMI_REFS,
  identity: identityNc("DATA-FACILITIES-GUMMIDIPOONDI-IDENTITY", GUMMI_REFS),
  specs: {
    postalAddress: addressNc("DATA-FACILITIES-GUMMIDIPOONDI-IDENTITY", GUMMI_REFS),
    startYear: nc("DATA-FACILITIES-GUMMIDIPOONDI-START-YEAR", GUMMI_REFS),
    operationalStatus: nc("DATA-FACILITIES-GUMMIDIPOONDI-OPERATIONAL-STATUS", GUMMI_REFS),
    siteLocation: nc("DATA-FACILITIES-GUMMIDIPOONDI-SITE-LOCATION", GUMMI_REFS),
    warehouseCapacity: nc("DATA-FACILITIES-GUMMIDIPOONDI-WAREHOUSE-CAPACITY", GUMMI_REFS),
    openYardArea: nc("DATA-FACILITIES-GUMMIDIPOONDI-OPEN-YARD-AREA", GUMMI_REFS),
    equipmentTonnages: nc("DATA-FACILITIES-GUMMIDIPOONDI-EQUIPMENT-TONNAGES", GUMMI_REFS),
    securityCoverage: nc("DATA-FACILITIES-GUMMIDIPOONDI-SECURITY-COVERAGE", GUMMI_REFS),
    estateInfrastructure: nc("DATA-FACILITIES-GUMMIDIPOONDI-ESTATE-INFRASTRUCTURE", GUMMI_REFS),
    servicesAndCommodities: nc("DATA-FACILITIES-GUMMIDIPOONDI-SERVICES-COMMODITIES", GUMMI_REFS),
    contacts: withheld("DATA-FACILITIES-GUMMIDIPOONDI-CONTACTS", GUMMI_REFS),
    directions: missing("DATA-FACILITIES-DIRECTIONS", GUMMI_REFS),
  },
};

/**
 * The eight source-geography candidates in source-section order
 * (CFS §7, ICD §8, Logistics Park §9). An implementation inventory of
 * preview records — never a count of operational terminals.
 */
export const FACILITY_CANDIDATES: readonly FacilityCandidate[] = [
  manali,
  vichoor,
  ambur,
  visakhapatnam,
  arakkonam,
  pondicherry,
  bengaluru,
  gummidipoondi,
];

export const FACILITY_CANDIDATE_IDS: readonly string[] = FACILITY_CANDIDATES.map((c) => c.id);

export function getFacilityCandidateById(id: string): FacilityCandidate | undefined {
  return FACILITY_CANDIDATES.find((c) => c.id === id);
}

export function getFacilityCandidateByRouteId(routeId: string): FacilityCandidate | undefined {
  return FACILITY_CANDIDATES.find((c) => c.routeId === routeId);
}

/**
 * Published location-count claim slot (Home statistics). The source
 * count conflicts with the number of geography candidates plus the
 * corporate office, and no counting rule/date is supplied — this field
 * carries NO public number. Consumer: ST-011/ST-013 at point of use.
 * Field path: "facilities.locationCount".
 */
export const LOCATION_COUNT_FIELD_PATH = "facilities.locationCount";

export const LOCATION_COUNT_CLAIM: EvidenceField<string> = {
  status: "conflicting",
  issueId: "DATA-HOME-STATS-LOCATION-COUNT",
  sourceRefs: [
    ref("§1 Home — Statistics", HOME_URL),
    ref("§7–§9 location sections", CFS_URL),
  ],
};
