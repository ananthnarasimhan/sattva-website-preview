/**
 * ST-007 (Agent L) — logistics service content (source §§6–9) plus the
 * sourced Home §1 rail / warehousing / transport descriptions reused
 * with their actual source context (stories ST-007/ST-012).
 *
 * Publication model (USER DECISION 2026-12-05, "Show all existing data
 * as-is"):
 *  - `overview`, `highlights`, Home `description` and every `claims`
 *    value are captured source copy shown exactly as published, as
 *    sourced "snapshot-preview" fields with sourceRefs. Sourced
 *    snapshot is NOT verified/approved and nothing is badged verified.
 *    Claim-kind contexts for ST-012 validation remain as previously
 *    mapped in work-status/ST-007.md §6 (warehousingSpaceFigure→
 *    capacity; start years/fleetSize→numeric-current; infrastructure/
 *    shipping-line/park/cold-storage/open-access/project/opening→
 *    operational-current; customs/bonded/export→certification;
 *    pilferage/bonded-benefit→other-high-risk; cost/bonded-benefit/
 *    efficiency→commercial; placeNameSpelling→identity) — display is
 *    by owner decision despite the snapshot/high-risk validator rule,
 *    and the issue records in ./issues.ts stay registered as the
 *    review tracker (reconciliation is coordinator/R follow-up).
 *  - The §6 published editing instruction sentence about warehousing
 *    space is OMITTED; its `warehousingSpaceFigure` claim displays
 *    only the underlying figure ("10,00,000 sq.ft", which also appears
 *    in the Home §1 statistics) with the instruction verb removed.
 *  - Definite spelling fix logged in work-status/ST-007.md §10:
 *    §6 fleet wording "Trailors" is displayed as "Trailers".
 *  - Home rail/warehousing/transport cards are reuse context only —
 *    there is no standalone rail, warehousing or transport service
 *    record or route, and none may be created from them.
 *  - No invented rail connectivity, customs services, SLAs, contacts,
 *    coordinates or customers.
 */
import type { EvidenceField } from "../../contracts/evidence-field";
import type { SourceRef } from "../../contracts/source-ref";

const DOC = "sattva-website-content.md";
const H4PL_URL = "https://sattva.in/4pl-logistics.php";
const CFS_URL = "https://sattva.in/cfs.php";
const ICD_URL = "https://sattva.in/icd.php";
const PARKS_URL = "https://sattva.in/logistics-parks.php";
const HOME_URL = "https://sattva.in/";

const ref = (section: string, sourceUrl?: string): SourceRef =>
  sourceUrl ? { document: DOC, section, sourceUrl } : { document: DOC, section };

/** Captured descriptive copy (snapshot-preview; never "approved"). */
function sourcedText(value: string, sourceRefs: SourceRef[]): EvidenceField<string> {
  return { status: "sourced", value, sourceRefs, publication: "snapshot-preview" };
}
/**
 * Captured claim wording shown as-is (snapshot-preview; never
 * "approved"/verified). The local type is EvidenceField<string>; the
 * `claims` records accept it as EvidenceField<unknown>.
 */
function claimText(value: string, sourceRefs: SourceRef[]): EvidenceField<string> {
  return { status: "sourced", value, sourceRefs, publication: "snapshot-preview" };
}

const S6_REFS: SourceRef[] = [ref("§6 4PL Logistics (Overview; Services)", H4PL_URL)];
const S6_INFRA_REFS: SourceRef[] = [ref("§6 4PL Logistics (Infrastructure)", H4PL_URL)];
const S7_REFS: SourceRef[] = [ref("§7 Container Freight Stations (Overview)", CFS_URL)];
const S8_REFS: SourceRef[] = [ref("§8 Inland Container Depots (Overview)", ICD_URL)];
const S9_REFS: SourceRef[] = [ref("§9 Logistics Park (Overview)", PARKS_URL)];
const HOME_REFS: SourceRef[] = [ref("§1 Home — Logistics Services cards", HOME_URL)];

/**
 * One §§6–9 service overview. `claims` keys are stable short-names for
 * ST-012 specification/claim slots; claim values are captured source
 * wording shown as-is (snapshot-preview) per the 2026-12-05 decision.
 */
export interface LogisticsServiceRecord {
  /** Implementation ID, e.g. "4pl". Not a business fact. */
  id: string;
  /** Manifest routeId of the service page (ST-012 builds the page). */
  routeId: string;
  /** Sourced service label. */
  title: string;
  sourceRefs: SourceRef[];
  /** Captured descriptive overview copy (snapshot-preview). */
  overview: EvidenceField<string>;
  /** Captured descriptive service points, where the source lists them. */
  highlights: EvidenceField<string>[];
  /** High-risk claims as captured snapshot fields (see ./issues.ts tracker). */
  claims: Record<string, EvidenceField<unknown>>;
  /** FacilityCandidate IDs actually listed in this service section. */
  facilityCandidateIds: string[];
  /** Home §1 description IDs approved contextually for reuse on this page. */
  reusedHomeDescriptionIds: string[];
}

export const LOGISTICS_SERVICES: readonly LogisticsServiceRecord[] = [
  {
    id: "4pl",
    routeId: "logistics-4pl",
    title: "4PL Logistics",
    sourceRefs: S6_REFS,
    overview: sourcedText(
      "As a 4PL Logistics provider, we assemble resources, capabilities and technology of our own and of our 3PL providers - Truckers, Forwarders, Custom House Agents, etc., and design, build, and run comprehensive supply chain solutions. We can also work with your existing 3PL provider and help you manage your goods and streamline the entire process. Our logistics specialists combine global industry knowledge with their practical experiences to give you the optimal service to move your cargo, effectively and efficiently.",
      S6_REFS,
    ),
    highlights: [
      sourcedText(
        "Order completion and dispatch planning, packing and distribution, physical transportation, In-transit monitoring, confirmation of deliveries, payment to transporters and providing MIS.",
        S6_REFS,
      ),
      sourcedText(
        "Invoice management, Call Contacts, Warehouse/Distribution facilities etc.",
        S6_REFS,
      ),
      sourcedText(
        "Implementation Center (Business Process Analysis/ Scoping and development of all activities into an Open Systems framework).",
        S6_REFS,
      ),
      sourcedText(
        "Product / Skill Center (Supply Chain engineering); IT System Center (the pure IT selection for design and implementation/connectivity).",
        S6_REFS,
      ),
    ],
    claims: {
      startedOperations: claimText("Started its operations in 1996.", S6_INFRA_REFS),
      networkInfrastructureClaims: claimText(
        "State of the Art Container Freight Stations (CFS). Well-equipped Inland Container Depot (ICD) with Container Rail Terminal and Domestic Rail Terminal. Pioneering Logistics Parks with excellent connectivity through road and rail.",
        S6_INFRA_REFS,
      ),
      // Source spelling "Trailors" fixed to "Trailers" (definite
      // spelling; logged in work-status/ST-007.md §10).
      fleetSize: claimText(
        "Fleet of our own and Contracted Transport of over 500 Trailers and Trucks.",
        S6_INFRA_REFS,
      ),
      // The §6 editing-instruction sentence is omitted; only the
      // underlying figure is displayed, with the instruction verb
      // ("change warehousing space as…") removed (see §10).
      warehousingSpaceFigure: claimText("Warehousing space: 10,00,000 sq.ft.", S6_INFRA_REFS),
    },
    facilityCandidateIds: [],
    reusedHomeDescriptionIds: ["4pl", "container-rail-terminal", "transportation"],
  },
  {
    id: "cfs",
    routeId: "logistics-cfs",
    title: "Container Freight Stations",
    sourceRefs: S7_REFS,
    overview: sourcedText(
      "Our Container Freight Stations (CFS) take care of the entire process from storage to delivery, and transport your cargo efficiently, safely and securely. Our CFS are supported by leading Customs Brokers (CHAs).",
      S7_REFS,
    ),
    highlights: [],
    claims: {
      customsNotified: claimText("customs notified Container Freight Stations (CFS)", S7_REFS),
      shippingLineCoverage: claimText(
        "Almost all Shipping Lines are moving their import containers to our CFS.",
        S7_REFS,
      ),
      publicBondedWarehouses: claimText(
        "Ours is one of the few CFS that encompasses Public Bonded Warehouses (open and covered) within the premises.",
        S7_REFS,
      ),
      pilferageRiskElimination: claimText(
        "It facilitates better logistics, avoids additional transport and handling charges, and completely eliminates the risk of pilferage during transit.",
        S7_REFS,
      ),
    },
    // Visible §7 location tabs only. The commented-out Bengaluru CFS tab
    // is excluded (see ST-007 ledger / facilityIssueExclusions pattern).
    facilityCandidateIds: [
      "facility-manali",
      "facility-vichoor",
      "facility-ambur",
      "facility-visakhapatnam",
    ],
    reusedHomeDescriptionIds: ["cfs", "export-warehousing", "public-bonded-warehousing"],
  },
  {
    id: "icd",
    routeId: "logistics-icd",
    title: "Inland Container Depots",
    sourceRefs: S8_REFS,
    overview: sourcedText(
      "Containers from gateway ports can be brought directly to our Inland Container Depots (ICD). Import, export and duty paid cargo can all be moved through our facilities. Importers can keep goods under the Public Bonded Warehouse.",
      S8_REFS,
    ),
    highlights: [],
    claims: {
      onPremisesCustomsProcessing: claimText(
        "Containers from gateway ports can be brought directly to our Inland Container Depots (ICD) and the processing of the bill of entry, customs examination and payment of duty can be done on premises, saving time and money.",
        S8_REFS,
      ),
      publicBondedWarehouseBenefit: claimText(
        "Importers have an additional advantage of keeping the goods under the Public Bonded Warehouse, which eliminates additional handling, transportation and creation of bonded storage area. This also helps them clear the cargo in piecemeal to reduce the financial strain on transport and time.",
        S8_REFS,
      ),
    },
    facilityCandidateIds: ["facility-arakkonam", "facility-pondicherry", "facility-bengaluru"],
    reusedHomeDescriptionIds: [
      "icd",
      "container-rail-terminal",
      "export-warehousing",
      "public-bonded-warehousing",
      "bengaluru-announcement",
      "multimodal-logistics",
    ],
  },
  {
    id: "parks",
    routeId: "logistics-parks",
    title: "Logistics Parks",
    sourceRefs: S9_REFS,
    overview: sourcedText(
      "Transportation costs represent a significant portion of total distribution and logistics expenses. Our logistics parks set up logistics and support services directly at major industrial belts, and can move cargo from factories and manufacturing plants to ports and ICDs, and vice versa. Plan your inventories and keep track of them without any hindrance.",
      S9_REFS,
    ),
    highlights: [],
    claims: {
      parkFacilities: claimText(
        "With state-of-the-art warehousing, cold storage and transportation facilities our logistics parks can move your cargo from your factories and manufacturing plants to ports and ICDs, and vice versa, with ease.",
        S9_REFS,
      ),
      coldStorage: claimText(
        "With state-of-the-art warehousing, cold storage and transportation facilities our logistics parks can move your cargo from your factories and manufacturing plants to ports and ICDs, and vice versa, with ease.",
        S9_REFS,
      ),
      costBenefitClaim: claimText(
        "Our logistics park makes it easy and cheap by setting up logistics and support services directly at major industrial belts.",
        S9_REFS,
      ),
    },
    facilityCandidateIds: ["facility-gummidipoondi", "facility-pondicherry", "facility-bengaluru"],
    reusedHomeDescriptionIds: ["logistics-parks", "bengaluru-announcement"],
  },
];

export function getLogisticsServiceById(id: string): LogisticsServiceRecord | undefined {
  return LOGISTICS_SERVICES.find((s) => s.id === id);
}

export function getLogisticsServiceByRouteId(routeId: string): LogisticsServiceRecord | undefined {
  return LOGISTICS_SERVICES.find((s) => s.routeId === routeId);
}

// -------------------------------------------- Home §1 reused descriptions

/**
 * A Home §1 Logistics Services card / announcement captured in §1
 * (lines for the service cards, the Bengaluru announcement and the
 * multi-modal block). Reuse is contextual only: `serviceRouteIds`
 * lists the §§6–9 service pages where ST-012 may reuse the captured
 * description with its Home source context. None of these is a
 * standalone service or route.
 */
export interface HomeLogisticsDescription {
  /** Implementation ID referenced by LogisticsServiceRecord.reusedHomeDescriptionIds. */
  id: string;
  /** Sourced card/section heading. */
  title: string;
  /** Captured descriptive copy (snapshot-preview). */
  description: EvidenceField<string>;
  /** High-risk parts split out as captured snapshot claim fields. */
  claims: Record<string, EvidenceField<unknown>>;
  sourceRefs: SourceRef[];
  /** Actual source context the description must keep when reused. */
  reuseContext: string;
  /** Service-page routeIds (manifest) where reuse is contextually approved. */
  serviceRouteIds: string[];
  /** FacilityCandidate IDs only where the Home text is directly about that candidate. */
  facilityCandidateIds: string[];
}

export const HOME_LOGISTICS_DESCRIPTIONS: readonly HomeLogisticsDescription[] = [
  {
    id: "cfs",
    title: "CFS",
    description: sourcedText(
      "Our Container Freight Stations offer storage, consolidation, and transportation of all types of import and export cargo, with bonded warehousing facility on premises.",
      HOME_REFS,
    ),
    claims: {
      bondedWarehousingOnPremises: claimText("bonded warehousing facility on premises", HOME_REFS),
    },
    sourceRefs: HOME_REFS,
    reuseContext:
      "Home Logistics Services card for CFS; reuse only within the CFS service context with this Home context — not a standalone service.",
    serviceRouteIds: ["logistics-cfs"],
    facilityCandidateIds: [],
  },
  {
    id: "icd",
    title: "ICD",
    description: sourcedText(
      "Our Inland Container Depots provide logistics services for transhipment of cargo from gateway ports to inland destinations, through road and rail.",
      HOME_REFS,
    ),
    claims: {
      roadAndRailServices: claimText("through road and rail", HOME_REFS),
    },
    sourceRefs: HOME_REFS,
    reuseContext:
      "Home Logistics Services card for ICD; reuse only within the ICD service context — not a standalone service.",
    serviceRouteIds: ["logistics-icd"],
    facilityCandidateIds: [],
  },
  {
    id: "4pl",
    title: "4PL Logistics",
    description: sourcedText(
      "We design, build, and run comprehensive supply chain solutions by assembling resources, capabilities and technology of our own and of our 3PL providers - Truckers, Forwarders, Custom House Agents, etc.",
      HOME_REFS,
    ),
    claims: {},
    sourceRefs: HOME_REFS,
    reuseContext:
      "Home Logistics Services card for 4PL Logistics; reuse only within the 4PL service context — not a standalone service.",
    serviceRouteIds: ["logistics-4pl"],
    facilityCandidateIds: [],
  },
  {
    id: "container-rail-terminal",
    title: "Container Rail Terminal",
    description: sourcedText(
      "Our open access Container Rail Terminals allow pan India private cargo train operators to store and transport goods across the country.",
      HOME_REFS,
    ),
    claims: {
      openAccess: claimText(
        "Our open access Container Rail Terminals allow pan India private cargo train operators to store and transport goods across the country.",
        HOME_REFS,
      ),
    },
    sourceRefs: HOME_REFS,
    reuseContext:
      "Home Logistics Services card (Container Rail Terminal). Reuse only as rail context within the ICD/4PL service pages; no standalone rail service or route exists in this preview.",
    serviceRouteIds: ["logistics-icd", "logistics-4pl"],
    facilityCandidateIds: [],
  },
  {
    id: "export-warehousing",
    title: "Export Warehousing",
    description: sourcedText(
      "Our export services include shared and dedicated warehousing spaces, in-house customs processing, and state of the art warehouse machinery.",
      HOME_REFS,
    ),
    claims: {
      exportWarehousingCapabilities: claimText(
        "Our export services include shared and dedicated warehousing spaces, in-house customs processing, and state of the art warehouse machinery.",
        HOME_REFS,
      ),
    },
    sourceRefs: HOME_REFS,
    reuseContext:
      "Home Logistics Services card (Export Warehousing). Reuse only as warehousing context within the CFS/ICD service pages; not a standalone warehousing service.",
    serviceRouteIds: ["logistics-cfs", "logistics-icd"],
    facilityCandidateIds: [],
  },
  {
    id: "public-bonded-warehousing",
    title: "Public Bonded Warehousing",
    description: sourcedText(
      "Having bonded warehousing within the premises leads to better logistics. Importers can avoid additional transport and handling charges.",
      HOME_REFS,
    ),
    claims: {
      bondedBenefitClaim: claimText(
        "Having bonded warehousing within the premises leads to better logistics. Importers can avoid additional transport and handling charges.",
        HOME_REFS,
      ),
    },
    sourceRefs: HOME_REFS,
    reuseContext:
      "Home Logistics Services card (Public Bonded Warehousing). Reuse only as bonded-warehousing context within the CFS/ICD service pages; not a standalone service.",
    serviceRouteIds: ["logistics-cfs", "logistics-icd"],
    facilityCandidateIds: [],
  },
  {
    id: "logistics-parks",
    title: "Logistics Parks",
    description: sourcedText(
      "Emergence of manufacturing clusters necessitates multi-modal logistics facilities to create a support ecosystem for the industries in the vicinity.",
      HOME_REFS,
    ),
    claims: {},
    sourceRefs: HOME_REFS,
    reuseContext:
      "Home Logistics Services card for Logistics Parks; reuse only within the Logistics Parks service context — not a standalone service.",
    serviceRouteIds: ["logistics-parks"],
    facilityCandidateIds: [],
  },
  {
    id: "transportation",
    title: "Transportation",
    // Captured card copy with the fleet number split into the
    // fleetSize claim below (shown as-is per the 2026-12-05 decision).
    description: sourcedText(
      "A fleet of our own and contracted transport incorporates best practices for speedy, cost and fuel efficient transportation.",
      HOME_REFS,
    ),
    claims: {
      fleetSize: claimText("over 500 Trailers and Trucks", HOME_REFS),
      efficiencyClaim: claimText(
        "incorporates best practices for speedy, cost and fuel efficient transportation",
        HOME_REFS,
      ),
    },
    sourceRefs: HOME_REFS,
    reuseContext:
      "Home Logistics Services card (Transportation). Reuse only as transport context within the 4PL service page / logistics hub; not a standalone transport service. The captured fleet number is carried in the fleetSize claim.",
    serviceRouteIds: ["logistics-4pl", "logistics"],
    facilityCandidateIds: [],
  },
  {
    id: "bengaluru-announcement",
    title: "New ICD and Warehouse at Bengaluru",
    description: sourcedText(
      "We have opened a new Inland Container Depot and Public Bonded Warehouse in Vemagal Industrial Area of Kolar Taluk, Bengaluru, to provide logistics support to exporters and importers in the Chennai-Bengaluru Industrial Corridor.",
      [ref("§1 Home — New ICD and Warehouse at Bengaluru (announcement)", HOME_URL)],
    ),
    claims: {
      openingStatusAndDate: claimText(
        "We have opened a new Inland Container Depot and Public Bonded Warehouse in Vemagal Industrial Area of Kolar Taluk, Bengaluru, to provide logistics support to exporters and importers in the Chennai-Bengaluru Industrial Corridor.",
        [ref("§1 Home — New ICD and Warehouse at Bengaluru (announcement)", HOME_URL)],
      ),
      // Primary variant (owner decision): §8 "Vemgal" wins over the
      // Home announcement's "Vemagal" (discarded variant logged only
      // in work-status/ST-007.md §10).
      placeNameSpelling: claimText("Vemgal", [
        ref("§8 Inland Container Depots — Bengaluru (Office Address)", ICD_URL),
        ref("§1 Home — New ICD and Warehouse at Bengaluru (announcement)", HOME_URL),
      ]),
    },
    sourceRefs: [ref("§1 Home — New ICD and Warehouse at Bengaluru (announcement)", HOME_URL)],
    reuseContext:
      "Captured Home announcement headed 'New ICD and Warehouse at Bengaluru' — a dated announcement snapshot about the single Bengaluru candidate, not a standalone service and not verified current status. Its place-name spelling is superseded for display by the §8 primary variant (placeNameSpelling claim: 'Vemgal').",
    serviceRouteIds: ["logistics-icd", "logistics-parks"],
    facilityCandidateIds: ["facility-bengaluru"],
  },
  {
    id: "multimodal-logistics",
    title: "Multi-modal Logistics",
    description: sourcedText(
      "Integrating different modes of transport adds value to supply chain while reducing carbon footprint. We established the Road-Rail Project in collaboration with APL to move goods across the country efficiently.",
      [ref("§1 Home — Multi-modal Logistics", HOME_URL)],
    ),
    claims: {
      roadRailProject: claimText(
        "We established the Road-Rail Project in collaboration with APL to move goods across the country efficiently.",
        [ref("§1 Home — Multi-modal Logistics", HOME_URL)],
      ),
    },
    sourceRefs: [ref("§1 Home — Multi-modal Logistics", HOME_URL)],
    reuseContext:
      "Home multi-modal logistics block. Reuse only as road-rail context within the ICD/4PL service pages; not a standalone service.",
    serviceRouteIds: ["logistics-icd", "logistics-4pl"],
    facilityCandidateIds: [],
  },
];

export function getHomeLogisticsDescriptionById(id: string): HomeLogisticsDescription | undefined {
  return HOME_LOGISTICS_DESCRIPTIONS.find((d) => d.id === id);
}
