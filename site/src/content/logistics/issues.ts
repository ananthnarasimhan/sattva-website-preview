/**
 * ST-007 (Agent L) — logistics service DataIssues (source §§6–9 + Home
 * §1 reused descriptions).
 *
 * Public-safe records only: no source values for the unresolved claims,
 * no personal contact details. Every issue is referenced by an
 * unresolved EvidenceField claim in ./services.ts (fieldPaths:
 * "logistics.<service>.claims.<key>" /
 * "logistics.homeDescriptions.<id>.claims.<key>"). Absolute marketing
 * claims (pilferage elimination, exclusivity, round-the-clock
 * operations, efficiency/cost benefits) are needs-confirmation fields,
 * never presented as fact. Reviewer is a ROLE only.
 */
import type { DataIssue, IssuePriority } from "../../contracts/data-issue";
import type { SourceRef } from "../../contracts/source-ref";

const DOC = "sattva-website-content.md";
const H4PL_URL = "https://sattva.in/4pl-logistics.php";
const CFS_URL = "https://sattva.in/cfs.php";
const ICD_URL = "https://sattva.in/icd.php";
const PARKS_URL = "https://sattva.in/logistics-parks.php";
const HOME_URL = "https://sattva.in/";

const ref = (section: string, sourceUrl?: string): SourceRef =>
  sourceUrl ? { document: DOC, section, sourceUrl } : { document: DOC, section };

const OPS = "operations lead";
const COMPLIANCE = "compliance lead";

const S6 = [ref("§6 4PL Logistics (Overview; Services; Infrastructure)", H4PL_URL)];
const S7 = [ref("§7 Container Freight Stations (Overview)", CFS_URL)];
const S8 = [ref("§8 Inland Container Depots (Overview)", ICD_URL)];
const S9 = [ref("§9 Logistics Park (Overview)", PARKS_URL)];
const HOME_SVC = [ref("§1 Home — Logistics Services cards", HOME_URL)];

function issue(
  id: string,
  label: string,
  fieldPaths: string[],
  requestedInfo: string,
  requestedReviewerRole: string,
  sourceRefs: SourceRef[],
  affectedRoutes: string[],
  priority: IssuePriority = "P1",
): DataIssue {
  return {
    id,
    label,
    fieldPaths,
    status: "needs-confirmation",
    requestedInfo,
    requestedReviewerRole,
    sourceRefs,
    affectedRoutes,
    priority,
    publicationBlocked: true,
  };
}

export const issues: DataIssue[] = [
  // --------------------------------------------------------------- 4PL (§6)
  issue(
    "DATA-FACILITIES-4PL-WAREHOUSING-FIGURE",
    "approved total warehousing space figure",
    ["logistics.4pl.claims.warehousingSpaceFigure"],
    "Supply the approved current total warehousing space figure for publication, with its scope and date. The published editing instruction that carried a figure has been removed and its number is retained only in the restricted ST-007 ledger.",
    OPS, S6, ["logistics-4pl"],
  ),
  issue(
    "DATA-LOGISTICS-4PL-START-YEAR",
    "4PL operations start year",
    ["logistics.4pl.claims.startedOperations"],
    "Confirm the operations start year to be published for 4PL logistics.",
    OPS, S6, ["logistics-4pl"], "P2",
  ),
  issue(
    "DATA-LOGISTICS-4PL-INFRASTRUCTURE-CLAIMS",
    "4PL infrastructure network claims",
    ["logistics.4pl.claims.networkInfrastructureClaims"],
    "Confirm which infrastructure-network wording for 4PL (facilities quality, rail terminal provision and road/rail connectivity of parks) is current and publishable, with evidence references.",
    OPS, S6, ["logistics-4pl"],
  ),
  issue(
    "DATA-LOGISTICS-TRANSPORT-FLEET-SIZE",
    "owned and contracted fleet size",
    [
      "logistics.4pl.claims.fleetSize",
      "logistics.homeDescriptions.transportation.claims.fleetSize",
    ],
    "Confirm the current owned/contracted fleet size figure, its definition and date, if a number is to be published. No fleet number may be carried into public fields from the captured copy.",
    OPS, [...S6, ...HOME_SVC], ["logistics-4pl", "logistics", "home"],
  ),

  // --------------------------------------------------------------- CFS (§7)
  issue(
    "DATA-FACILITIES-SPECS-CFS-CUSTOMS-NOTIFIED",
    "CFS customs notification status",
    ["logistics.cfs.claims.customsNotified"],
    "Confirm the current customs notification status applicable to the container freight stations, per facility where it differs, with evidence references for approval.",
    COMPLIANCE, S7, ["logistics-cfs"],
  ),
  issue(
    "DATA-LOGISTICS-CFS-SHIPPING-LINES",
    "shipping-line usage claim for CFS facilities",
    ["logistics.cfs.claims.shippingLineCoverage"],
    "Supply a dated, evidenced basis for any shipping-line coverage wording for the CFS facilities, or approve replacement wording. No near-universal coverage claim may be published from captured copy alone.",
    OPS, S7, ["logistics-cfs"],
  ),
  issue(
    "DATA-FACILITIES-SPECS-PILFERAGE-ABSOLUTE",
    "pilferage-risk elimination claim",
    ["logistics.cfs.claims.pilferageRiskElimination"],
    "Confirm whether any pilferage-risk wording may be published, or approve replacement wording. Absolute elimination wording from captured copy must not be presented as fact.",
    COMPLIANCE, S7, ["logistics-cfs"],
  ),
  issue(
    "DATA-LOGISTICS-CFS-BONDED-WAREHOUSES",
    "public bonded warehouses within CFS premises",
    [
      "logistics.cfs.claims.publicBondedWarehouses",
      "logistics.homeDescriptions.cfs.claims.bondedWarehousingOnPremises",
    ],
    "Confirm, per CFS facility, whether public bonded warehousing (open and covered) is within the premises and currently authorised, with evidence references for approval.",
    COMPLIANCE, [...S7, ...HOME_SVC], ["logistics-cfs", "home"],
  ),

  // --------------------------------------------------------------- ICD (§8)
  issue(
    "DATA-LOGISTICS-ICD-CUSTOMS-PROCESSING",
    "on-premises customs processing at ICDs",
    ["logistics.icd.claims.onPremisesCustomsProcessing"],
    "Confirm which bill-of-entry, customs examination and duty-payment steps are currently completed on premises at each ICD, with evidence references for approval.",
    COMPLIANCE, S8, ["logistics-icd"],
  ),
  issue(
    "DATA-LOGISTICS-ICD-BONDED-BENEFIT",
    "public bonded warehouse benefit wording for ICDs",
    ["logistics.icd.claims.publicBondedWarehouseBenefit"],
    "Approve publishable wording for the public bonded warehouse benefit at ICDs (handling/transport avoidance and piecemeal clearance). Absolute benefit wording from captured copy must not be presented as fact.",
    OPS, S8, ["logistics-icd"],
  ),

  // ------------------------------------------------------------- Parks (§9)
  issue(
    "DATA-LOGISTICS-PARKS-COLD-STORAGE",
    "cold storage at logistics parks",
    ["logistics.parks.claims.coldStorage"],
    "Confirm whether cold storage is currently available at the logistics parks, at which candidate(s), and its capacity scope if published. No cold-storage service may be inferred for a park whose section does not assert it.",
    OPS, S9, ["logistics-parks"],
  ),
  issue(
    "DATA-LOGISTICS-PARKS-FACILITIES",
    "logistics park warehousing and transport facilities claim",
    ["logistics.parks.claims.parkFacilities"],
    "Confirm which state-of-the-art warehousing and transportation facility wording for the logistics parks is current and publishable.",
    OPS, S9, ["logistics-parks"],
  ),
  issue(
    "DATA-LOGISTICS-PARKS-COST-CLAIM",
    "logistics park cost-benefit wording",
    ["logistics.parks.claims.costBenefitClaim"],
    "Approve publishable wording for any cost/ease benefit claim for the logistics parks, or remove the claim. No comparative cost claim may be published from captured copy alone.",
    OPS, S9, ["logistics-parks"], "P2",
  ),

  // ------------------------------------------- Home §1 reused descriptions
  issue(
    "DATA-LOGISTICS-HOME-ICD-RAIL",
    "road and rail transhipment wording for ICDs",
    ["logistics.homeDescriptions.icd.claims.roadAndRailServices"],
    "Confirm which road/rail transhipment wording for the ICDs is current and publishable, per facility where rail provision differs.",
    OPS, HOME_SVC, ["home", "logistics-icd"],
  ),
  issue(
    "DATA-LOGISTICS-HOME-RAIL-OPEN-ACCESS",
    "open-access container rail terminal wording",
    ["logistics.homeDescriptions.container-rail-terminal.claims.openAccess"],
    "Confirm the current open-access status and pan-India operator wording for the container rail terminals, with evidence references. This Home description is reuse context only, not a standalone service.",
    OPS, HOME_SVC, ["home", "logistics-icd", "logistics-4pl"],
  ),
  issue(
    "DATA-LOGISTICS-EXPORT-WAREHOUSING-CUSTOMS",
    "export warehousing customs-processing and machinery claim",
    ["logistics.homeDescriptions.export-warehousing.claims.exportWarehousingCapabilities"],
    "Confirm the current export warehousing capabilities (shared/dedicated space, in-house customs processing, warehouse machinery) and where each applies, with evidence references for approval.",
    COMPLIANCE, HOME_SVC, ["home", "logistics-cfs", "logistics-icd"],
  ),
  issue(
    "DATA-LOGISTICS-HOME-BONDED-BENEFIT",
    "bonded warehousing charge-avoidance wording",
    ["logistics.homeDescriptions.public-bonded-warehousing.claims.bondedBenefitClaim"],
    "Approve publishable wording for the bonded-warehousing benefit (additional transport/handling charges) or remove the claim. Absolute charge-avoidance wording from captured copy must not be presented as fact.",
    OPS, HOME_SVC, ["home", "logistics-cfs", "logistics-icd"],
  ),
  issue(
    "DATA-LOGISTICS-TRANSPORT-EFFICIENCY",
    "transportation speed, cost and fuel-efficiency wording",
    ["logistics.homeDescriptions.transportation.claims.efficiencyClaim"],
    "Approve publishable wording for any speed/cost/fuel-efficiency claim for transportation, or remove the claim. No comparative efficiency claim may be published from captured copy alone.",
    OPS, HOME_SVC, ["home", "logistics-4pl", "logistics"], "P2",
  ),
  issue(
    "DATA-LOGISTICS-HOME-BENGALURU-OPENING",
    "Bengaluru opening announcement dating and status",
    ["logistics.homeDescriptions.bengaluru-announcement.claims.openingStatusAndDate"],
    "Date the captured Home announcement of a new Bengaluru ICD/warehouse and confirm current operational status wording before any 'new/opened' status is published.",
    OPS, [ref("§1 Home — New ICD and Warehouse at Bengaluru (announcement)", HOME_URL)],
    ["home", "logistics-icd", "logistics-parks", "location-bengaluru"],
  ),
  issue(
    "DATA-LOGISTICS-HOME-ROAD-RAIL-PROJECT",
    "road-rail project collaboration and benefit claim",
    ["logistics.homeDescriptions.multimodal-logistics.claims.roadRailProject"],
    "Confirm the current status/wording of the road-rail project and its named collaboration, and approve publishable wording for any carbon-footprint benefit claim, with evidence references.",
    OPS, [ref("§1 Home — Multi-modal Logistics", HOME_URL)], ["home", "logistics-icd", "logistics-4pl"], "P2",
  ),
];
