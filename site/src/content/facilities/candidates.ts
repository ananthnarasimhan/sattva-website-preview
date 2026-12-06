/**
 * ST-007 (Agent L) — the eight source-geography FacilityCandidate records
 * (stories.md ST-007; contract v1 facility.ts; RB-13/RB-14).
 *
 * USER DECISION 2026-12-05 ("Show all existing data as-is"): every value
 * present in the captured source (§§7–9 Infrastructure/Office Address
 * blocks, §1 Home logistics descriptions) is now displayed as a sourced
 * snapshot-preview field transcribed from that source, instead of a
 * bold-red marker. Sourced snapshot is NOT verified — no field here is
 * "approved" and nothing is badged verified. Values absent from the
 * source stay unresolved (directions/entrance coordinates for all eight
 * candidates; Pondicherry intra-§9 place-name spelling). The eight
 * records remain preview geography candidates, never a certified count
 * of current terminals (see LOCATION_COUNT_CLAIM below).
 *
 * Primary-variant choices (owner decision 2026-12-05; discarded variants
 * are recorded only in work-status/ST-007.md §10, never displayed):
 *  - Bengaluru: §8 ICD values win.
 *  - Pondicherry: §8 ICD values win for the main address/specs;
 *    §9 Thodamanatham and Thuthipet are retained as additional sub-site
 *    address contexts with specs from §8.
 *  - Ambur: web §7 wins (776D; Western Gateway heading; CFS tab).
 *
 * Contacts display the published named contacts/roles/phone/email from
 * the source Contact blocks exactly as captured (definite spacing
 * artefacts only fixed; see ST-007 §10). No coordinates, rail/customs
 * services, SLAs or contacts are invented. Spec keys and fieldPaths are
 * unchanged from the pre-conversion records, so issue records in
 * ./issues.ts stay registered as the review tracker (reconciliation is
 * coordinator/R follow-up). Semantics preserved: `securityCoverage` is
 * NOT operating hours; `proposedExpansion` is proposed, never current
 * capacity.
 *
 * Join points for ST-013 (Option C page families): TariffRows join by
 * candidate `id`; media slots consume Agent M asset records via
 * ResponsiveAsset (L records carry no asset IDs). SpecificationRows
 * labels are supplied by ST-013 per spec key.
 */
import type { EvidenceField } from "../../contracts/evidence-field";
import type { FacilityCandidate } from "../../contracts/facility";
import type { SourceRef } from "../../contracts/source-ref";

const DOC = "sattva-website-content.md";
const CFS_URL = "https://sattva.in/cfs.php";
const ICD_URL = "https://sattva.in/icd.php";
const PARKS_URL = "https://sattva.in/logistics-parks.php";
const HOME_URL = "https://sattva.in/";

const ref = (section: string, sourceUrl?: string): SourceRef =>
  sourceUrl ? { document: DOC, section, sourceUrl } : { document: DOC, section };

/** Captured source value shown as-is (snapshot-preview; never "approved"/verified). */
function sourced<T>(value: T, sourceRefs: SourceRef[]): EvidenceField<T> {
  return { status: "sourced", value, sourceRefs, publication: "snapshot-preview" };
}
function missing<T>(issueId: string, sourceRefs: SourceRef[]): EvidenceField<T> {
  return { status: "missing", issueId, sourceRefs };
}

// ------------------------------------------------------------------ Manali
const MANALI_REFS: SourceRef[] = [
  ref("§7 Container Freight Stations — Manali, Chennai (Infrastructure; Contact; Office Address)", CFS_URL),
];
const manali: FacilityCandidate = {
  id: "facility-manali",
  label: "Manali",
  routeId: "location-manali",
  sourceRefs: MANALI_REFS,
  identity: sourced("Manali, Chennai — SATTVA / MANALI CFS / PUBLIC BONDED WAREHOUSE", MANALI_REFS),
  specs: {
    postalAddress: sourced(
      "SATTVA / MANALI CFS / PUBLIC BONDED WAREHOUSE: Balaji Container Terminal, 126/A, Ponneri High Road, Chennai - 600 103.",
      MANALI_REFS,
    ),
    startYear: sourced("2000", MANALI_REFS),
    operationalStatus: sourced("Started its operations in 2000.", MANALI_REFS),
    siteArea: sourced("Area: 18 acre plot on Chennai - Ennore Port Expressway.", MANALI_REFS),
    warehouseCapacity: sourced("Warehouse Capacity - 40,000 SFT.", MANALI_REFS),
    projectCargoCapacity: sourced("Project cargo - 100,000 SFT.", MANALI_REFS),
    openBondCapacity: sourced("Open bond cargo - 100,000 SFT.", MANALI_REFS),
    teuCapacity: sourced("Capacity to handle 120,000 TEUs pa.", MANALI_REFS),
    portDistance: sourced("Located 12 kms from Chennai and Ennore Ports.", MANALI_REFS),
    equipment: sourced("1 RTG, 5 Reach stackers, 2 cranes & 9 fork lifts.", MANALI_REFS),
    servicesAndCommodities: sourced(
      "Transportation / LCL cargo / consolidation / Reefer container handling.",
      MANALI_REFS,
    ),
    customsAuthorisation: sourced("SATTVA / MANALI CFS / PUBLIC BONDED WAREHOUSE", MANALI_REFS),
    contacts: sourced(
      "General Manager — Mr. D. Dillibabu — Cell - +91 98400 18306 — Email - dillibabu@sattva.in; General Manager (Exports) — Mr. Somasekhar — Cell - +91 99400 18306 — Email - somasekhar@sattva.in; General Manager (Sales) — Mr. Sujith George. K — Cell - +91 7845719536 — Email - gmbd@sattva.in; Manager (Operations) — Mr. Murugan / Mr. Lenin — Cell - +91 96000 00887 / +91 98407 94466 — Email - lenin@sattva.in; Office Address — Phone: 044-25942969; Mobile: +91 98400 18306; Email: accts.manalicfs@sattva.in; Telefax: 044 -25940016",
      MANALI_REFS,
    ),
    directions: missing("DATA-FACILITIES-DIRECTIONS", MANALI_REFS),
  },
};

// ------------------------------------------------------------------ Vichoor
const VICHOOR_REFS: SourceRef[] = [
  ref("§7 Container Freight Stations — Vichoor, Chennai (Infrastructure; Contact; Office Address)", CFS_URL),
];
const vichoor: FacilityCandidate = {
  id: "facility-vichoor",
  label: "Vichoor",
  routeId: "location-vichoor",
  sourceRefs: VICHOOR_REFS,
  identity: sourced("Vichoor, Chennai — SATTVA / VICHOOR CFS / PUBLIC BONDED WAREHOUSE", VICHOOR_REFS),
  specs: {
    postalAddress: sourced(
      "SATTVA / VICHOOR CFS / PUBLIC BONDED WAREHOUSE: Survey No.125/1, Ammankulam, Vichoor Village, Ponneri Taluk, Manali New Town, Chennai - 600103.",
      VICHOOR_REFS,
    ),
    startYear: sourced("2007", VICHOOR_REFS),
    operationalStatus: sourced("Started its operations in 2007.", VICHOOR_REFS),
    siteArea: sourced("Area: 27 acre plot on Chennai - Ennore Port Expressway.", VICHOOR_REFS),
    warehouseCapacity: sourced("Warehouse Capacity - 2,40,000 SFT.", VICHOOR_REFS),
    projectCargoCapacity: sourced("Project cargo - 200,000 SFT.", VICHOOR_REFS),
    openBondCapacity: sourced("Open bond cargo - 100,000 SFT.", VICHOOR_REFS),
    teuCapacity: sourced("Capacity to handle 200,000 TEUs pa.", VICHOOR_REFS),
    portDistance: sourced("Located 15kms from Chennai and Ennore Ports.", VICHOOR_REFS),
    equipment: sourced("5 Reach Stackers, 3 Cranes & 14 Forklifts, RTG - 1.", VICHOOR_REFS),
    coldStorage: sourced(
      "Transportation / Cold Storage / Reefer Container Handling / Repair",
      VICHOOR_REFS,
    ),
    servicesAndCommodities: sourced(
      "Transportation / Cold Storage / Reefer Container Handling / Repair / Empty Container Handling / Container Repairs / Fumigation / Cleansing.",
      VICHOOR_REFS,
    ),
    customsAuthorisation: sourced(
      "Administrative Block for Customs Staff, Shipping Lines, CHAs and other agencies. SATTVA / VICHOOR CFS / PUBLIC BONDED WAREHOUSE",
      VICHOOR_REFS,
    ),
    contacts: sourced(
      "President — Mr. P. H. Venkatapathy — Cell - +91 97910 20091 — Email - pathy@sattva.in; Operations Manager — Mr. G. Dayalan — Cell - +91 9790909666 — Email - cyslp@sattva.in; Terminal Head — Mr. E. Saravanan — Cell - +91 95028 95533 — Email - saravanan@sattva.in; WH Operations Manager — Mr. D. Madhavan — Cell - +91 9840057979 — Email - lclslp@sattva.in; Office Address — Phone: 044-25931631 / 32; Mobile: +91 95028 95533; Fax: +91-44 25931633",
      VICHOOR_REFS,
    ),
    directions: missing("DATA-FACILITIES-DIRECTIONS", VICHOOR_REFS),
  },
};

// ------------------------------------------------------------------ Ambur
const AMBUR_REFS: SourceRef[] = [
  ref("§7 Container Freight Stations — Ambur (Infrastructure; Contact; Office Address)", CFS_URL),
];
const ambur: FacilityCandidate = {
  id: "facility-ambur",
  label: "Ambur",
  routeId: "location-ambur",
  sourceRefs: AMBUR_REFS,
  // Primary variant (owner decision): web §7 heading + CFS tab win.
  identity: sourced("Ambur – Western Gateway Cargo Services Pvt Ltd (CFS)", AMBUR_REFS),
  specs: {
    legalOperator: sourced("Western Gateway Cargo Services Pvt Ltd", AMBUR_REFS),
    postalAddress: sourced(
      "SATTVA / AMBUR ICD / PUBLIC BONDED WAREHOUSE: 776D, MC Road, Govindapuram, Ambur - 635 802.",
      AMBUR_REFS,
    ),
    startYear: sourced("2012", AMBUR_REFS),
    operationalStatus: sourced("Started its operations in 2012.", AMBUR_REFS),
    siteLocation: sourced(
      "Located on the Chennai - Bangalore Highway, linked to Arakkonam ICD.",
      AMBUR_REFS,
    ),
    siteArea: sourced("Area: 6 acre plot", AMBUR_REFS),
    openYardArea: sourced("Open Yard Container Storage Area: 1,25,000 SFT.", AMBUR_REFS),
    warehouseCapacity: sourced("Closed Warehouse Area: 10,500 SFT.", AMBUR_REFS),
    equipment: sourced("RS, Cranes & 2 forklifts.", AMBUR_REFS),
    weighbridgeCapacity: sourced("Weigh bridge with 120 tons capacity", AMBUR_REFS),
    customsAuthorisation: sourced(
      "1.5 customs EDI connectivity enabling online processing of EXIM documents for customs clearance. Dedicated space for Customs officials for examination and inspection.",
      AMBUR_REFS,
    ),
    servicesAndCommodities: sourced(
      "Our division at Ambur is a hinterland logistics solutions provider, catering primarily to leather exporters/importers, in the Ambur region. Transportation / LCL cargo / consolidation / Exim Warehouse / Empty Container Storage Yard / Truck Terminal.",
      AMBUR_REFS,
    ),
    billingSystems: sourced("Fully computerized billing and accounting systems.", AMBUR_REFS),
    securityCoverage: sourced("High Mast Lighting with round the clock security.", AMBUR_REFS),
    contacts: sourced(
      "Operation — Mr. M. Namachivayam — Cell - +91 94444 12930 — Email - amburcfs@sattva.in; Corporate/Marketing — Mr. N.S. Mani — Cell - +91 9940055002 — Email - mani@sattva.in; Office Address — Phone: +91 98400 18306 / 95006 35463 / +91 94444 12930; Telefax: 04174-243363 / 243364; Email: amburcfs@sattva.in",
      AMBUR_REFS,
    ),
    directions: missing("DATA-FACILITIES-DIRECTIONS", AMBUR_REFS),
  },
};

// ---------------------------------------------------------- Visakhapatnam
const VISAKHA_REFS: SourceRef[] = [
  ref("§7 Container Freight Stations — Visakhapatnam (Infrastructure; Contact; Office Address)", CFS_URL),
];
const visakhapatnam: FacilityCandidate = {
  id: "facility-visakhapatnam",
  label: "Visakhapatnam",
  routeId: "location-visakhapatnam",
  sourceRefs: VISAKHA_REFS,
  identity: sourced("Visakhapatnam – Visakha CFS & Logistics Pvt Ltd.", VISAKHA_REFS),
  specs: {
    postalAddress: sourced(
      "SATTVA / VISAKHAPATNAM - Rail Linked CFS / PUBLIC BONDED WAREHOUSE: Empty Depot & General Warehouse, Survey No. 224/4, Bayyavaram Village, Kasimkota Mandal, Anakapalli, Visakhapatnam District.",
      VISAKHA_REFS,
    ),
    startYear: sourced("2016", VISAKHA_REFS),
    operationalStatus: sourced("Started its operations in 2016.", VISAKHA_REFS),
    siteArea: sourced(
      "Area: 12.5 Acre plot (6.40 Acres Custom Notified Area for CFS/Bonded Warehouse and 4.80 Acres for future expansion).",
      VISAKHA_REFS,
    ),
    warehouseCapacity: sourced(
      "Warehouse Capacity: 64,000 SFT, including 9,000 SFT for Public Bonded Warehouse",
      VISAKHA_REFS,
    ),
    bondedCapacity: sourced("9,000 SFT for Public Bonded Warehouse", VISAKHA_REFS),
    generalWarehouseCapacity: sourced(
      "General Warehouse: 30,000 SFT (Proposed addl. 20,000 SFT in future).",
      VISAKHA_REFS,
    ),
    proposedExpansion: sourced(
      "4.80 Acres for future expansion. Proposed addl. 20,000 SFT in future (General Warehouse).",
      VISAKHA_REFS,
    ),
    railSiding: sourced("Bayyavaram Rail siding for handling of Full Rake cargo.", VISAKHA_REFS),
    siteLocation: sourced(
      "Located on the Visakhapatnam-Vijayawada National Highway NH16, near the Visakhapatnam Economic Processing Zone (VEPZ).",
      VISAKHA_REFS,
    ),
    powerBackup: sourced(
      "100% power back up with 125 kVA Generator / High Mast Lights with LED Eco-Friendly lighting.",
      VISAKHA_REFS,
    ),
    fireSafetySystems: sourced("Fire hydrant and Fire prevention system.", VISAKHA_REFS),
    equipment: sourced(
      "3 Reach Stackers, 2 Mobile Crane, 5 Forklifts with Paper Catcher, Barrel Clipper, Hand Pallet and Fleet of trailers.",
      VISAKHA_REFS,
    ),
    emptyDepotCapacity: sourced(
      "Modern Empty Depot for storage of Containers 2,20,000 SFT.",
      VISAKHA_REFS,
    ),
    certifications: sourced(
      "Well trained manpower headed by IICL certified team members to carry out MNR work, fumigation, cleaning, etc.",
      VISAKHA_REFS,
    ),
    operatingHours: sourced("Round the clock Delivery / Receipt of Containers.", VISAKHA_REFS),
    customsAuthorisation: sourced(
      "6.40 Acres Custom Notified Area for CFS/Bonded Warehouse; Warehouse Capacity: 64,000 SFT, including 9,000 SFT for Public Bonded Warehouse; SATTVA / VISAKHAPATNAM - Rail Linked CFS / PUBLIC BONDED WAREHOUSE",
      VISAKHA_REFS,
    ),
    servicesAndCommodities: sourced(
      "Reefer points for handling EXIM reefer containers and PDI check-up. 3 PL facility and dedicated space for customers. Modern Empty Depot for storage of Containers 2,20,000 SFT. Well trained manpower headed by IICL certified team members to carry out MNR work, fumigation, cleaning, etc.",
      VISAKHA_REFS,
    ),
    weighbridgeCapacity: sourced("Electronic weighbridge with 120 Tons capacity.", VISAKHA_REFS),
    operationsTechnology: sourced(
      "Web enabled customised software as per Shipping Line choice for daily reporting purpose.",
      VISAKHA_REFS,
    ),
    contacts: sourced(
      "Business Head — Mr. Sabapathy SK — Cell - +91 93429 04967 — Email - bh@sattva.in; General Manager — Mr. Satyanarayana — Cell - +91 96525 44633 — Email - mvs@sattva.in; Operation Manager — Mr. B. Ganesh — Cell - +91 99406 10005 — Email - ganesh@sattva.in; Office Address — Phone: +91 99406 10005; Email: visakhacfs@sattva.in",
      VISAKHA_REFS,
    ),
    directions: missing("DATA-FACILITIES-DIRECTIONS", VISAKHA_REFS),
  },
};

// --------------------------------------------------------------- Arakkonam
const ARAK_REFS: SourceRef[] = [
  ref("§8 Inland Container Depots — Arakkonam (Infrastructure; CRT; DRT; Contact; Office Address)", ICD_URL),
];
const arakkonam: FacilityCandidate = {
  id: "facility-arakkonam",
  label: "Arakkonam",
  routeId: "location-arakkonam",
  sourceRefs: ARAK_REFS,
  identity: sourced("SICAL SATTVA ICD (SATTVA/ARAKKONAM - Rail Linked ICD/PUBLIC BONDED WAREHOUSE)", ARAK_REFS),
  specs: {
    postalAddress: sourced(
      "SATTVA/ARAKKONAM - Rail Linked ICD/PUBLIC BONDED WAREHOUSE: Maruthi Park, Melpakam, Kainoor B.O, Arakkonam - 631003.",
      ARAK_REFS,
    ),
    startYear: sourced("2004", ARAK_REFS),
    operationalStatus: sourced("Started its operations in 2004.", ARAK_REFS),
    privateSectorClaim: sourced(
      "Our division at Arakkonam is the only private sector ICD with rail connectivity in South India.",
      ARAK_REFS,
    ),
    railNotification: sourced(
      "It is notified by Indian Railways as a “Container Rail Terminal” (CRT).",
      ARAK_REFS,
    ),
    railConnectivity: sourced(
      "Railway Siding: 2 Nos for full rake formation. Pan India trains are being operated by various cargo train operators from Arakkonam to several destinations in India.",
      ARAK_REFS,
    ),
    siteArea: sourced(
      "Area: 20 Acres plot in close proximity to Bangalore-Arakkonam highway, NH4 5.42.",
      ARAK_REFS,
    ),
    carYardArea: sourced("Car handling facility developed with an open yard of 7.20 acres.", ARAK_REFS),
    containerRailTerminalOpenArea: sourced("Open Area: 434340 SFT.", ARAK_REFS),
    containerRailTerminalCoveredArea: sourced("Covered Area: 24,000 SFT.", ARAK_REFS),
    domesticRailTerminalCoveredArea: sourced("Covered Area: 20,000 SFT", ARAK_REFS),
    domesticRailTerminalOpenArea: sourced("Open Area: 5 Acres", ARAK_REFS),
    equipment: sourced("3 Reach Stackers, 4 Forklifts and 2 Cranes & terminal trailer.", ARAK_REFS),
    securityCoverage: sourced("24 Hours elite security", ARAK_REFS),
    powerBackup: sourced("24-hour uninterrupted power supply with backup power.", ARAK_REFS),
    customsAuthorisation: sourced(
      "Custom Documentation with EDI 1.5 version connectivity. Administrative block - For Customs staff, Shipping Lines, CHAs and other related agencies.",
      ARAK_REFS,
    ),
    servicesAndCommodities: sourced(
      "Pan India trains are being operated by various cargo train operators from Arakkonam to several destinations in India. Car handling facility developed with an open yard of 7.20 acres.",
      ARAK_REFS,
    ),
    siteLocation: sourced(
      "Located in the Industrial corridor between Chennai and Bangalore.",
      ARAK_REFS,
    ),
    contacts: sourced(
      "Operations — Mr. Dilli Babu — Cell - +91 9840018306 — Email - dillibabu@sattva.in; Corporate/Marketing — N.S.MANI — Cell - +91 9940055002; General Manager — Mr. Dilli Babu — Cell - +91 9840018306 — dillibabu@sattva.in; Office Address — Phone: 04177 - 29371 / +91 98400 18306; Email: icdarakkonam@sattva.in",
      ARAK_REFS,
    ),
    directions: missing("DATA-FACILITIES-DIRECTIONS", ARAK_REFS),
  },
};

// -------------------------------------------------------------- Pondicherry
// Primary variant (owner decision): §8 ICD wins for the main address and
// specs; §9 Thodamanatham + Thuthipet stay as additional sub-site address
// contexts. The intra-§9 place-name spelling (Vazhuthavur(post) vs
// Vazhuthavar Main Road) is not resolved by that choice and its field
// stays unresolved.
const PONDY8_REFS: SourceRef[] = [
  ref("§8 Inland Container Depots — Pondicherry (Infrastructure; Contact; Office Address)", ICD_URL),
];
const PONDY9_REFS: SourceRef[] = [
  ref("§9 Logistics Park — Pondicherry (Office Addresses)", PARKS_URL),
];
const PONDY_REFS: SourceRef[] = [...PONDY8_REFS, ...PONDY9_REFS];
const PONDY_MAIN_ADDRESS =
  "SATTVA/ PONDY ICD / PUBLIC BONDED WAREHOUSE: “Panchavati Complex”, Pullichapallam, Pondicherry - 605 111.";
const PONDY_THODAMANATHAM_ADDRESS =
  "3PL AT THODAMANATHAM: RS.No. 40/2, 40/3, Sedarapet Road, Thodamanatham, Vazhuthavur(post), Villiannur Commune, Pondicherry- 605110.";
const PONDY_THUTHIPET_ADDRESS =
  "3PL AT THUTHIPET: RS.No. 129/4, Vazhuthavar Main Road, Thuthipet, Villiannur Commune, Pondicherry - 605 502.";
const pondicherry: FacilityCandidate = {
  id: "facility-pondicherry",
  label: "Pondicherry",
  routeId: "location-pondicherry",
  sourceRefs: PONDY_REFS,
  identity: sourced("Pondicherry — SATTVA/ PONDY ICD / PUBLIC BONDED WAREHOUSE", PONDY8_REFS),
  specs: {
    postalAddress: sourced(PONDY_MAIN_ADDRESS, PONDY8_REFS),
    classification: sourced("PONDY ICD / PUBLIC BONDED WAREHOUSE", PONDY8_REFS),
    pullichapallamSite: sourced(PONDY_MAIN_ADDRESS, PONDY8_REFS),
    thodamanathamSite: sourced(PONDY_THODAMANATHAM_ADDRESS, PONDY9_REFS),
    thuthipetSite: sourced(PONDY_THUTHIPET_ADDRESS, PONDY9_REFS),
    placeNameSpelling: {
      status: "conflicting",
      issueId: "DATA-FACILITIES-PONDICHERRY-PLACE-SPELLING",
      sourceRefs: PONDY9_REFS,
    },
    startYear: sourced("2000", PONDY8_REFS),
    operationalStatus: sourced("Started its operations in 2000.", PONDY8_REFS),
    siteArea: sourced(
      "Area: 8.10-acre plot on Chennai - Pondicherry Expressway (ECR).",
      PONDY8_REFS,
    ),
    warehouseCapacity: sourced("Warehouse Capacity: 60,000 SFT.", PONDY8_REFS),
    openBondCapacity: sourced("Open bond cargo: 50,000 SFT.", PONDY8_REFS),
    projectCargoCapacity: sourced("Project cargo: 50,000 SFT.", PONDY8_REFS),
    teuCapacity: sourced("Capacity to handle 9,000 TEUs pa.", PONDY8_REFS),
    distanceFromChennai: sourced("Located 150 kms from Chennai.", PONDY8_REFS),
    equipment: sourced("1 Reach stacker / 2 Cranes / 4 Forklifts.", PONDY8_REFS),
    servicesAndCommodities: sourced(
      "Transportation / LCL cargo / consolidation / Reefer container handling.",
      PONDY8_REFS,
    ),
    customsAuthorisation: sourced("SATTVA/ PONDY ICD / PUBLIC BONDED WAREHOUSE", PONDY8_REFS),
    contacts: sourced(
      "Operations — Mr. Murugan — Cell – 73388 00119 — Email: icdpondy@sattva.in; Operations - Sical ICD — Mr. Dillibabu — Cell – +91 98400 18306 — Email: dillibabu@sattva.in; Corporate / Marketing - Sical ICD — Mr. N.S. Mani — Cell - +91 99400 55002 — Email: mani@sattva.in; Office Address — Mobile: +91 97890 99222; Phone: +0413 - 2678249; Telefax: 0413 - 26783122; Email: icdpondy@sattva.in",
      PONDY8_REFS,
    ),
    directions: missing("DATA-FACILITIES-DIRECTIONS", PONDY_REFS),
  },
};

/**
 * Pondicherry sub-site contexts (owner decision 2026-12-05): one candidate
 * route; Pullichapallam (§8, the displayed main address) plus Thodamanatham
 * and Thuthipet (§9) retained as additional sub-site address contexts with
 * specs from §8. Address wording is displayed exactly as captured in each
 * section.
 */
export interface PondicherrySubSiteContext {
  /** Implementation ID for this captured context (not a facility count). */
  id: string;
  /** Sourced place-name label for the context. Asserts no facility boundary. */
  placeName: string;
  /** Displayed address/site field for this context (snapshot-preview). */
  address: EvidenceField<string>;
  sourceRefs: SourceRef[];
}

export const PONDICHERRY_SUB_SITES: readonly PondicherrySubSiteContext[] = [
  {
    id: "pondicherry-pullichapallam",
    placeName: "Pullichapallam",
    address: sourced(PONDY_MAIN_ADDRESS, PONDY8_REFS),
    sourceRefs: PONDY8_REFS,
  },
  {
    id: "pondicherry-thodamanatham",
    placeName: "Thodamanatham",
    address: sourced(PONDY_THODAMANATHAM_ADDRESS, PONDY9_REFS),
    sourceRefs: PONDY9_REFS,
  },
  {
    id: "pondicherry-thuthipet",
    placeName: "Thuthipet",
    address: sourced(PONDY_THUTHIPET_ADDRESS, PONDY9_REFS),
    sourceRefs: PONDY9_REFS,
  },
];

// --------------------------------------------------------------- Bengaluru
// Primary variant (owner decision): §8 ICD values win (10.5 acres;
// warehouse 1,40,000 SFT incl. 20,000 bonded; empty depot 1,40,000; plots
// 95-P & 96; PIN 563128; "Vemgal"; counted equipment; §8 contact set).
// All converted Bengaluru spec fields therefore cite the §8 section.
const BENGALURU8_REFS: SourceRef[] = [
  ref("§8 Inland Container Depots — Bengaluru (Infrastructure; Contact; Office Address; City Office Address)", ICD_URL),
];
const BENGALURU9_REFS: SourceRef[] = [
  ref("§9 Logistics Park — Bengaluru (Infrastructure; Contact; Office Address; City Office Address)", PARKS_URL),
];
const BENGALURU_REFS: SourceRef[] = [...BENGALURU8_REFS, ...BENGALURU9_REFS];
const bengaluru: FacilityCandidate = {
  id: "facility-bengaluru",
  label: "Bengaluru",
  routeId: "location-bengaluru",
  sourceRefs: [
    ...BENGALURU_REFS,
    ref("§1 Home — New ICD and Warehouse at Bengaluru (announcement)", HOME_URL),
  ],
  identity: sourced("Bengaluru — SATTVA / BENGALURU ICD / PUBLIC BONDED WAREHOUSE", BENGALURU8_REFS),
  specs: {
    postalAddress: sourced(
      "SATTVA / BENGALURU ICD / PUBLIC BONDED WAREHOUSE: 95-P & 96 Vemgal Industrial Area, Kurugal Village, Vemgal, Karnataka - 563128.",
      BENGALURU8_REFS,
    ),
    siteArea: sourced(
      "Total Area- 10.5 Acres in Industrial Zone at Vemgal Industrial Area.",
      BENGALURU8_REFS,
    ),
    warehouseCapacity: sourced(
      "Warehouse Capacity: 1,40,000 SFT, including 20,000 SFT for Public Bonded Warehouse.",
      BENGALURU8_REFS,
    ),
    bondedCapacity: sourced("20,000 SFT for Public Bonded Warehouse", BENGALURU8_REFS),
    emptyDepotCapacity: sourced(
      "Developed yard for Modern Empty Depot for storage of Containers 1,40,000 SFT.",
      BENGALURU8_REFS,
    ),
    plotNumbers: sourced("95-P & 96", BENGALURU8_REFS),
    pinCode: sourced("563128", BENGALURU8_REFS),
    placeNameSpelling: sourced("Vemgal", BENGALURU8_REFS),
    startYear: sourced("2020", BENGALURU8_REFS),
    operationalStatus: sourced("Started its operations in 2020.", BENGALURU8_REFS),
    equipment: sourced(
      "2 Reach Stackers, 1 Mobile Crane, 3 Forklifts Hand Pallet and Fleet of trailers.",
      BENGALURU8_REFS,
    ),
    powerBackup: sourced(
      "100% power back up with 125 kVA Generator / High Mast Lights with LED Eco-Friendly lighting.",
      BENGALURU8_REFS,
    ),
    customsAuthorisation: sourced(
      "Warehouse Capacity: 1,40,000 SFT, including 20,000 SFT for Public Bonded Warehouse. SATTVA / BENGALURU ICD / PUBLIC BONDED WAREHOUSE",
      BENGALURU8_REFS,
    ),
    certifications: sourced(
      "IICL certified team members to carry out MNR work, fumigation, cleaning, etc.",
      BENGALURU8_REFS,
    ),
    operationsTechnology: sourced(
      "Web enabled customised software as per Shipping Line choice for daily reporting purpose. EXIM operations / movements monitored by RFID, TRANSECURE, SNAP SECURE and Logistics Data Bank software technology.",
      BENGALURU8_REFS,
    ),
    fireSafetySystems: sourced("Fire hydrant and Fire prevention system.", BENGALURU8_REFS),
    weighbridgeCapacity: sourced("Electronic weighbridge with 120 Tons capacity.", BENGALURU8_REFS),
    operatingHours: sourced("Round the clock Delivery / Receipt of Containers.", BENGALURU8_REFS),
    servicesAndCommodities: sourced(
      "Reefer points for handling EXIM reefer containers and PDI check-up. 3 PL facility and dedicated space for customers.",
      BENGALURU8_REFS,
    ),
    cityOfficeAddress: sourced(
      "824, HAL 2nd Stage, 11th Main, 2nd Cross, Indira Nagar, Bengaluru- 560008. Phone: 08040901532",
      BENGALURU8_REFS,
    ),
    contacts: sourced(
      "General Manager — Mr. Thulasi ram B.V. — Cell - +91 8072426831 — Email: gmblr@sattva.in; Operations Manager: — Mr. Ravindar. P — Cell - +91 8072 427043 — Email: opsmgr@sattva.in; Sales/Marketing — salesvemgal@sattva.in, sattvaicdblr@sattva.in; Office Address — Phone: 08152246666",
      BENGALURU8_REFS,
    ),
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
  identity: sourced("Gummidipoondi — 3PL AT GUMMIDIPOONDI", GUMMI_REFS),
  specs: {
    postalAddress: sourced(
      "3PL AT GUMMIDIPOONDI: G2/2, Sipcot Industrial Complex, Gummidipoondi - 601201.",
      GUMMI_REFS,
    ),
    startYear: sourced("2006", GUMMI_REFS),
    operationalStatus: sourced("Started its operations in 2006.", GUMMI_REFS),
    siteLocation: sourced("Located at the SIPCOT INDUSTRIAL ESTATE.", GUMMI_REFS),
    warehouseCapacity: sourced("General Warehouse Area: 42,500 SFT.", GUMMI_REFS),
    openYardArea: sourced("Open Yard Area: 5.5 Acres.", GUMMI_REFS),
    equipmentTonnages: sourced(
      "12 Tons — for handling ODC cargo. 10 Tons — for handling Cargo. To handle 3 Tons Palletized cargo and heavy-duty cargo. Electrically operated Stacker & Battery-Operated truck.",
      GUMMI_REFS,
    ),
    securityCoverage: sourced(
      "Equipped with 24-hour security, CCTV cameras, full compound wall and security gates.",
      GUMMI_REFS,
    ),
    estateInfrastructure: sourced(
      "Quality Power/ Water/Roads from SIPCOT Infrastructure.",
      GUMMI_REFS,
    ),
    servicesAndCommodities: sourced(
      "Provision to create facilities to suit individual customer requirement. Office facility is available for CHAs' and Importer's staff.",
      GUMMI_REFS,
    ),
    // §9 publishes no named-contact block for Gummidipoondi; the only
    // contact line in its Office Address block is displayed as captured.
    contacts: sourced("Phone: +91 99400 55002", GUMMI_REFS),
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
 * Published location-count claim slot (Home §1 Statistics).
 * USER DECISION 2026-12-05: the sourced snapshot value "7" is displayed
 * exactly as published ("7 — Locations"). This is the published
 * statistic, not derived by us: the candidate pages remain 8 geography
 * records, and no counting rule/date is asserted. Field path:
 * "facilities.locationCount".
 */
export const LOCATION_COUNT_FIELD_PATH = "facilities.locationCount";

export const LOCATION_COUNT_CLAIM: EvidenceField<string> = {
  status: "sourced",
  value: "7",
  sourceRefs: [ref("§1 Home — Statistics", HOME_URL)],
  publication: "snapshot-preview",
};
