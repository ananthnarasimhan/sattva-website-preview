/**
 * ST-008 (Agent A) — Allied-service content records (contract v1).
 *
 * Coverage: captured source §§11–13 (Engineering & Construction, Agro
 * Processing, IT services) plus the Home allied blurbs (§1) and the
 * commented/empty source notes in Appendix C. Pages are ST-015 — this
 * module is content only and creates no routes/components.
 *
 * Publication discipline:
 *  - `source*Text` / list fields are CAPTURED-WORDING snapshots:
 *    `status: "sourced"`, `publication: "snapshot-preview"`, descriptive
 *    claim kind. They summarise/quote the captured pages (with definite
 *    copy repairs logged in work-status/ST-008.md) so reviewers can
 *    inspect what the source said. ST-015 MUST frame them as captured
 *    source wording ("captured page described…"), never as confirmed
 *    current offers, and must place the paired unresolved markers
 *    (below) exactly where the corresponding current claim would appear.
 *  - Everything CURRENT — services offered, legal names, project stage/
 *    credentials, partner authorisations, store status, certifications,
 *    capacities, site areas, investment context, Zelos status, contacts —
 *    is an unresolved EvidenceField (needs-confirmation / missing /
 *    withheld) referencing a child issue in ./issues.ts that retains its
 *    stories.md §4 parent ID. Unresolved fields carry NO public value:
 *    exact legal names, investment/capacity/area amounts, and all
 *    factory/personal contact values from the source are deliberately
 *    absent from this deployable file.
 *  - Images are planned AssetRecord IDs only (Agent M owns the registry);
 *    no remote URLs, stock or generated substitutes.
 *  - Option C page-family consumption (ST-015, DESIGN.md/EXPERIENCE.md):
 *    U owns all tokens/layout/primitives — this file encodes no colours,
 *    styles or layout. ST-015 renders `source*Text` as captured-source
 *    text, every unresolved field via the shared MissingData treatment
 *    (white-backed, incl. white inset on blue modules), Engineering's
 *    `publicationDecision` as the visible PageIntro qualifier before
 *    detailed content, and each PlannedAlliedAsset as an informative
 *    media-gap slot (never a decorative omission). See
 *    work-status/ST-008.md "Option C update" for the marker-vs-sourced map.
 */
import type {
  ContextualEvidenceField,
  EvidenceField,
  SourceRef,
  UnresolvedField,
} from "../../contracts/index";
import {
  REF_AGRO_CONTACTS,
  REF_AGRO_INFRASTRUCTURE,
  REF_AGRO_OVERVIEW,
  REF_AGRO_PROJECT,
  REF_ENGINEERING_ADDRESS,
  REF_ENGINEERING_COMMENTED_CARD,
  REF_ENGINEERING_COMMENTED_NAV,
  REF_ENGINEERING_INFRASTRUCTURE,
  REF_ENGINEERING_OVERVIEW,
  REF_HOME_AGRO,
  REF_HOME_ALLIED,
  REF_HOME_IT,
  REF_IT_OVERVIEW,
} from "./issues";

/**
 * A planned (not yet registered) asset slot. `plannedAssetId` is a
 * proposal for Agent M's registry — ST-010/M must confirm or replace it.
 * The EvidenceField itself is unresolved and carries no path/value.
 * Semantics for ST-015: an informative media-gap slot — render via
 * ResponsiveAsset once M registers an approved local asset, otherwise
 * render the unresolved field as an informative white media-gap panel.
 * Do not classify these slots as decorative or omit them silently.
 */
export interface PlannedAlliedAsset {
  plannedAssetId: string;
  field: UnresolvedField<string>;
}

export type AlliedPublicationDecision = "pending-business-decision";

// ------------------------------------------------------------------ Hub

export interface AlliedHubContent {
  id: "allied-hub";
  /** Frozen route ID (site/src/config/routes.ts); affected by hub fields. */
  routeId: "allied";
  displayTitle: EvidenceField<string>;
  /** §1 Home Agro blurb (captured wording; pair with Agro project-stage marker). */
  agroCardText: EvidenceField<string>;
  /** §1 Home IT blurb (captured wording; pair with IT current-services marker). */
  itCardText: EvidenceField<string>;
  /**
   * Descriptive history only: the Engineering home card exists in the
   * captured source but is commented out / not visible. Its card text is
   * NOT carried as a live card (pending DATA-ALLIED-ENGINEERING-PUBLICATION-DECISION).
   */
  engineeringCardVisibility: EvidenceField<string>;
  agroCardImage: PlannedAlliedAsset;
  itCardImage: PlannedAlliedAsset;
  engineeringCardImage: PlannedAlliedAsset;
}

export const alliedHub: AlliedHubContent = {
  id: "allied-hub",
  routeId: "allied",
  displayTitle: {
    status: "sourced",
    value: "Allied Services",
    sourceRefs: [REF_HOME_ALLIED],
    publication: "snapshot-preview",
  },
  agroCardText: {
    status: "sourced",
    // Definite repair applied in captured wording: "Grouphas" -> "Group has".
    value:
      "Sattva Group has successfully established the Cashew Agri Export Zone in five contiguous cashew producing districts of Tamil Nadu, for processing and marketing of cashew kernels.",
    sourceRefs: [REF_HOME_AGRO],
    publication: "snapshot-preview",
  },
  itCardText: {
    status: "sourced",
    // Definite repair: curly apostrophe in "Group's" normalised.
    value:
      "Sattva Group's IT Division has strengthened its foothold in fields such as Software Export, Information Services, Business Automation, Infrastructure Installation, and IT Security Services.",
    sourceRefs: [REF_HOME_IT],
    publication: "snapshot-preview",
  },
  engineeringCardVisibility: {
    status: "sourced",
    value:
      "Visibility history in the captured source: an Engineering and Construction card exists in the home-page source but is commented out and is not visible, and a commented-out Allied Services navigation item for Engineering appears in the menu source on some pages. The Engineering page itself is present in the captured source (§11).",
    sourceRefs: [REF_ENGINEERING_COMMENTED_CARD, REF_ENGINEERING_COMMENTED_NAV],
    publication: "snapshot-preview",
  },
  agroCardImage: {
    plannedAssetId: "asset-allied-agro-home-card",
    field: {
      status: "missing",
      issueId: "DATA-ALLIED-AGRO-ASSET",
      sourceRefs: [REF_HOME_AGRO],
    },
  },
  itCardImage: {
    plannedAssetId: "asset-allied-it-home-card",
    field: {
      status: "missing",
      issueId: "DATA-ALLIED-IT-ASSET",
      sourceRefs: [REF_HOME_IT],
    },
  },
  engineeringCardImage: {
    plannedAssetId: "asset-allied-engineering-home-card",
    field: {
      status: "missing",
      issueId: "DATA-ALLIED-ENGINEERING-ASSET",
      sourceRefs: [REF_ENGINEERING_COMMENTED_CARD],
    },
  },
};

// ------------------------------------------------------------ Engineering

export interface EngineeringAlliedContent {
  id: "allied-engineering";
  routeId: "allied-engineering";
  parentIssueId: "DATA-ALLIED-ENGINEERING";
  displayTitle: EvidenceField<string>;
  /**
   * MUST be rendered by ST-015 as the visible pending-decision qualifier
   * in the PageIntro position on the Engineering page (before detailed
   * content; visible text, not a tiny tag or hidden disclosure) and on
   * the hub record if shown review-only. The page is not evidence the
   * service is currently offered.
   */
  publicationDecision: UnresolvedField<AlliedPublicationDecision>;
  legalEntityName: UnresolvedField<string>;
  mainOfficeAddress: UnresolvedField<string>;
  projectCredentials: UnresolvedField<string>;
  currentServices: UnresolvedField<string>;
  infrastructureScope: UnresolvedField<string>;
  /** Captured-wording summary of §11 Overview (snapshot only). */
  sourceOverviewText: EvidenceField<string>;
  /** Captured Infrastructure list, snapshot only (see infrastructureScope). */
  infrastructureListText: EvidenceField<readonly string[]>;
  infrastructureImage: PlannedAlliedAsset;
  // NOTE: no hiddenManagementPanel field is provided. The commented-out
  // Management panel is disposed of by exclusion
  // DATA-ALLIED-ENGINEERING-MANAGEMENT-PANEL (see ./issues.ts
  // alliedExclusions) and must NOT be restored or rendered by ST-015.
}

export const engineering: EngineeringAlliedContent = {
  id: "allied-engineering",
  routeId: "allied-engineering",
  parentIssueId: "DATA-ALLIED-ENGINEERING",
  displayTitle: {
    status: "sourced",
    value: "Engineering & Construction",
    sourceRefs: [REF_ENGINEERING_OVERVIEW],
    publication: "snapshot-preview",
  },
  publicationDecision: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-ENGINEERING-PUBLICATION-DECISION",
    sourceRefs: [REF_ENGINEERING_OVERVIEW, REF_ENGINEERING_COMMENTED_NAV, REF_ENGINEERING_COMMENTED_CARD],
  },
  legalEntityName: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-ENGINEERING-LEGAL-NAME",
    sourceRefs: [REF_ENGINEERING_OVERVIEW],
  },
  mainOfficeAddress: {
    status: "missing",
    issueId: "DATA-ALLIED-ENGINEERING-ADDRESS",
    sourceRefs: [REF_ENGINEERING_ADDRESS],
  },
  projectCredentials: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-ENGINEERING-PROJECT-CREDENTIALS",
    sourceRefs: [REF_ENGINEERING_OVERVIEW],
  },
  currentServices: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-ENGINEERING-CURRENT-SERVICES",
    sourceRefs: [REF_ENGINEERING_OVERVIEW],
  },
  infrastructureScope: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-ENGINEERING-CURRENT-SERVICES",
    sourceRefs: [REF_ENGINEERING_INFRASTRUCTURE],
  },
  sourceOverviewText: {
    status: "sourced",
    // Captured-wording summary. Definite repairs in retained phrases:
    // "leadingCivil" -> "leading Civil"; comma spacing in the organisation
    // list; "HIGHWAYS, IIT CHENNAI" case normalised. The dangling fragment
    // after "South India." in the source is omitted, not completed.
    // The exact legal-style company name opening the source paragraph is
    // deliberately NOT reproduced here (see legalEntityName marker).
    value:
      "The captured page described the business as the Engineering arm of Sattva Group, with a young and energetic technical team guided by experienced specialists, and used strong wording about its design, construction and quality principles in South India, including the captured phrase 'one of the leading Civil Engineering Construction Companies in South India'. It listed factory buildings, warehouses, power stations, water & sewerage treatment plants, and commercial buildings as types of construction it engaged in, and named Tamil Nadu State PWD, CMWSSB, Highways, and IIT Chennai among the organisations for which it said projects were executed, using Class I contractor wording.",
    sourceRefs: [REF_ENGINEERING_OVERVIEW],
    publication: "snapshot-preview",
  },
  infrastructureListText: {
    status: "sourced",
    // Captured list items (snapshot inventory only). Definite repairs:
    // "Equipment&Measuring" -> "Equipment & Measuring"; spacing before the
    // em dash in the Openwell item. Verify-only items are retained
    // unchanged (see work-status/ST-008.md copy-repair log).
    value: [
      "Electrical Motors & Pumps",
      "Domestic — Monoblock",
      "Bore Submersible",
      "Openwell Submersible — Monoblock Horizontal and Vertical Type",
      "Petrol Start / Diesel Engines",
      "Water Storage and Handling",
      "Lab Equipment & Measuring Instruments",
    ],
    sourceRefs: [REF_ENGINEERING_INFRASTRUCTURE],
    publication: "snapshot-preview",
  },
  infrastructureImage: {
    plannedAssetId: "asset-allied-engineering-infrastructure",
    field: {
      status: "missing",
      issueId: "DATA-ALLIED-ENGINEERING-ASSET",
      sourceRefs: [REF_ENGINEERING_INFRASTRUCTURE],
    },
  },
};

// -------------------------------------------------------------------- Agro

export interface AgroAlliedContent {
  id: "allied-agro";
  routeId: "allied-agro";
  parentIssueId: "DATA-ALLIED-AGRO";
  displayTitle: EvidenceField<string>;
  legalEntityName: UnresolvedField<string>;
  currentServices: UnresolvedField<string>;
  projectStage: UnresolvedField<string>;
  farmerProgrammes: UnresolvedField<string>;
  employmentClaims: UnresolvedField<string>;
  investmentEstimate: UnresolvedField<string>;
  projectSite: UnresolvedField<string>;
  factorySiteArea: UnresolvedField<string>;
  landArea: UnresolvedField<string>;
  capacityOnCompletion: UnresolvedField<string>;
  certifications: UnresolvedField<string>;
  proposedByProducts: UnresolvedField<string>;
  factoryBuildingAreas: UnresolvedField<string>;
  machineryScope: UnresolvedField<string>;
  corporateOfficeContact: UnresolvedField<string>;
  factoryIContact: UnresolvedField<string>;
  factoryIIContact: UnresolvedField<string>;
  /** Captured-wording summaries of §12 (snapshot only; see paired markers). */
  sourceOverviewText: EvidenceField<string>;
  sourceAezText: EvidenceField<string>;
  sourceProjectText: EvidenceField<string>;
  sourceProgrammesText: EvidenceField<string>;
  sourceByProductsText: EvidenceField<string>;
  sourceClosingText: EvidenceField<string>;
  /** Captured Infrastructure lines, snapshot only (see scope markers). */
  infrastructureListText: EvidenceField<readonly string[]>;
}

export const agro: AgroAlliedContent = {
  id: "allied-agro",
  routeId: "allied-agro",
  parentIssueId: "DATA-ALLIED-AGRO",
  displayTitle: {
    status: "sourced",
    value: "Agro Processing",
    sourceRefs: [REF_AGRO_OVERVIEW],
    publication: "snapshot-preview",
  },
  legalEntityName: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-LEGAL-NAME",
    sourceRefs: [REF_AGRO_OVERVIEW],
  },
  currentServices: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-CURRENT-SERVICES",
    sourceRefs: [REF_AGRO_OVERVIEW, REF_AGRO_PROJECT],
  },
  projectStage: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-PROJECT-STAGE",
    sourceRefs: [REF_AGRO_PROJECT],
  },
  farmerProgrammes: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-PROJECT-STAGE",
    sourceRefs: [REF_AGRO_PROJECT],
  },
  employmentClaims: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-PROJECT-STAGE",
    sourceRefs: [REF_AGRO_PROJECT],
  },
  investmentEstimate: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-INVESTMENT-CONTEXT",
    sourceRefs: [REF_AGRO_PROJECT],
  },
  projectSite: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-SITE-AREA-SCOPE",
    sourceRefs: [REF_AGRO_PROJECT],
  },
  factorySiteArea: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-SITE-AREA-SCOPE",
    sourceRefs: [REF_AGRO_PROJECT],
  },
  landArea: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-SITE-AREA-SCOPE",
    sourceRefs: [REF_AGRO_INFRASTRUCTURE],
  },
  capacityOnCompletion: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-CAPACITY",
    sourceRefs: [REF_AGRO_PROJECT],
  },
  certifications: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-CERTIFICATIONS",
    sourceRefs: [REF_AGRO_OVERVIEW, REF_AGRO_PROJECT],
  },
  proposedByProducts: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-BY-PRODUCTS",
    sourceRefs: [REF_AGRO_PROJECT],
  },
  factoryBuildingAreas: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-INFRASTRUCTURE-SCOPE",
    sourceRefs: [REF_AGRO_INFRASTRUCTURE],
  },
  machineryScope: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-AGRO-INFRASTRUCTURE-SCOPE",
    sourceRefs: [REF_AGRO_INFRASTRUCTURE],
  },
  // Withheld: captured §12 contact blocks (corporate office / Factory I /
  // Factory II) are NOT reproduced in any form in this file.
  corporateOfficeContact: {
    status: "withheld",
    issueId: "DATA-ALLIED-AGRO-CONTACTS-WITHHELD",
    sourceRefs: [REF_AGRO_CONTACTS],
  },
  factoryIContact: {
    status: "withheld",
    issueId: "DATA-ALLIED-AGRO-CONTACTS-WITHHELD",
    sourceRefs: [REF_AGRO_CONTACTS],
  },
  factoryIIContact: {
    status: "withheld",
    issueId: "DATA-ALLIED-AGRO-CONTACTS-WITHHELD",
    sourceRefs: [REF_AGRO_CONTACTS],
  },
  sourceOverviewText: {
    status: "sourced",
    // Definite repair in retained phrase: "first of its kind" ->
    // "first-of-its-kind". "viz.," retained (style review, not definite).
    // Exact legal company name opening the source paragraph is not
    // reproduced here (see legalEntityName marker).
    value:
      "The captured page introduced the Agro venture as having a history in the processing and marketing of cashew kernels, presented as a first-of-its-kind venture in Tamil Nadu (TN) formed to address new opportunities in the export cashew market, viz., organic cashew processed with food safety certification (HACCP) in the source wording.",
    sourceRefs: [REF_AGRO_OVERVIEW],
    publication: "snapshot-preview",
  },
  sourceAezText: {
    status: "sourced",
    // Definite repair: "export worthy" -> "export-worthy".
    value:
      "The captured page described a partnership with Tamil Nadu Industrial Development Corporation (TIDCO) in the establishment of a Cashew Agri Export Zone (AEZ) in five contiguous cashew-producing districts of Cuddalore, Perambalur, Thanjavur, Pudukkottai and Sivaganga. It described the project's aim as producing cashew kernels of international quality, assuring food safety of the product, export-worthy packing, usage of solar drying and improved processing techniques.",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  sourceProjectText: {
    status: "sourced",
    // Pending-project language retained as captured description.
    // Definite repair in retained phrase: "12 kms." -> "12 km".
    // Captured investment amount, factory-site area amount and
    // on-completion capacity amount are deliberately NOT reproduced in
    // this summary (see investmentEstimate / factorySiteArea /
    // capacityOnCompletion markers; figures stay in the restricted source).
    value:
      "The captured page described Sattva as being in an advanced stage of establishing a modern cashew processing and packaging facility at Kattandikuppam Village, about 12 km from Panruti, near Cuddalore, and gave captured investment, site-area and on-completion capacity figures for the project in the following source sentences.",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  sourceProgrammesText: {
    status: "sourced",
    // Definite agreement repair in retained sentence: "farms has been
    // planned" -> "farms have been planned" (final-audit RB-12 omission).
    // Sentence-spacing error after "purpose." in the source is moot in
    // this summary. Programme status itself remains unconfirmed (see
    // farmerProgrammes marker); "etc." retained as in source.
    value:
      "Model cashew demonstration farms have been planned to train the farmers in best practices, the captured page said. It described a gradual but definite change from conventional to organic farming among its contract farmers, sustainable development practices to be followed, Self Help Groups (SHG) of small farmers formed to enable contract farming and formation of Export Production Villages (EPV) for this purpose, and a training centre established to educate workers on cashew processing techniques, personal hygiene and sanitation, etc.",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  sourceByProductsText: {
    status: "sourced",
    value:
      "The captured page also used 'proposes to establish' language for facilities for the production of by-products such as Cashew Nut Shell Liquid (CNSL), a stream of exportable derivative chemicals from CNSL and bio-fuel briquettes from cashew husk and shell. The wording is a proposal in the source, not a statement of completed facilities (see proposedByProducts marker).",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  sourceClosingText: {
    status: "sourced",
    value:
      "The captured page presented the project as generating employment in the region, contributing to the upliftment of socially disadvantaged people, and described cashew farmers as an important part of the supply chain (see employmentClaims marker).",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  infrastructureListText: {
    status: "sourced",
    // Captured Infrastructure lines (snapshot inventory only). Definite
    // repairs: heading "Machineries" -> "Machinery"; "Two and Half acre"
    // -> "Two-and-a-half acres"; "2000 SFT" -> "2,000 SFT";
    // "stand by" -> "standby". Verify-only equipment name "Borma Dryer"
    // retained unchanged. Current built/installed status is unconfirmed
    // (see factoryBuildingAreas / machineryScope / landArea markers).
    value: [
      "Land: Two-and-a-half acres",
      "Factory Building: 9,640 SFT of Shelling Unit",
      "Factory Building: 20,700 SFT of Peeling and Packaging Unit",
      "Factory Building: 2,000 SFT of Utilities Unit (Rest room, Store Room, Generator Room)",
      "Machinery: Boiler with Cooking Vessel",
      "Machinery: Shelling Tables",
      "Machinery: Solar Hot Air Generator System",
      "Machinery: Borma Dryer",
      "Machinery: Peeling and Grading Tables",
      "Machinery: Grading Conveyor",
      "Machinery: Flexi Pouch Packing System",
      "Machinery: Tin Packing System",
      "Machinery: Carton sealing and strapping machine",
      "Machinery: A standby 125 kVA Generator",
    ],
    sourceRefs: [REF_AGRO_INFRASTRUCTURE],
    publication: "snapshot-preview",
  },
};

// ---------------------------------------------------------------------- IT

export interface ItAlliedContent {
  id: "allied-it";
  routeId: "allied-it";
  parentIssueId: "DATA-ALLIED-IT";
  displayTitle: EvidenceField<string>;
  operatingEntityName: UnresolvedField<string>;
  zelosEntityName: UnresolvedField<string>;
  currentServices: UnresolvedField<string>;
  partnerAuthorisations: UnresolvedField<string>;
  retailStoreStatus: UnresolvedField<string>;
  obsoleteBranding: UnresolvedField<string>;
  zelosStatus: UnresolvedField<string>;
  /** Captured-wording summaries of §13 (snapshot only; see paired markers). */
  sourceOverviewText: EvidenceField<string>;
  sourcePartnersText: EvidenceField<string>;
  sourceStoreText: EvidenceField<string>;
  sourceZelosText: EvidenceField<string>;
}

export const itServices: ItAlliedContent = {
  id: "allied-it",
  routeId: "allied-it",
  parentIssueId: "DATA-ALLIED-IT",
  displayTitle: {
    status: "sourced",
    value: "IT services",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  operatingEntityName: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-IT-LEGAL-NAMES",
    sourceRefs: [REF_IT_OVERVIEW],
  },
  zelosEntityName: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-IT-LEGAL-NAMES",
    sourceRefs: [REF_IT_OVERVIEW],
  },
  currentServices: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-IT-CURRENT-SERVICES",
    sourceRefs: [REF_IT_OVERVIEW],
  },
  partnerAuthorisations: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-IT-PARTNER-AUTHORISATIONS",
    sourceRefs: [REF_IT_OVERVIEW],
  },
  retailStoreStatus: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-IT-RETAIL-STORE-STATUS",
    sourceRefs: [REF_IT_OVERVIEW],
  },
  obsoleteBranding: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-IT-OBSOLETE-BRANDING",
    sourceRefs: [REF_IT_OVERVIEW],
  },
  zelosStatus: {
    status: "needs-confirmation",
    issueId: "DATA-ALLIED-IT-ZELOS-STATUS",
    sourceRefs: [REF_IT_OVERVIEW],
  },
  sourceOverviewText: {
    status: "sourced",
    // Definite repair: curly apostrophe in "Group's" normalised.
    // Superlative sales wording in the source ("one of the leading",
    // "inimitable niche", "ever expanding") is paraphrased out of this
    // descriptive summary; current offer status is unconfirmed (see
    // currentServices marker). Exact operating-company legal name is not
    // reproduced here (see operatingEntityName marker).
    value:
      "The captured page described Sattva Group's IT Division as an IT service provider in South India, with business interests in fields like software export, information services, business automation, infrastructure installation, and IT security services. It described an operating company with a specialisation in client/server computing, an expanding client base and strategic alliances in the source wording.",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  sourcePartnersText: {
    status: "sourced",
    // Definite spelling repair in the captured brand list: "Lenova" ->
    // "Lenovo". Authorisation itself is NOT confirmed by this repair
    // (see partnerAuthorisations / obsoleteBranding markers). Brand-name
    // casing ("CISCO", "Dlink") retained as in source pending verification.
    value:
      "The captured page listed Compaq, HP, IBM, Acer, Lenovo, Microsoft, CISCO, Dlink, Symantec, Citrix, Samsung, Sony, and Oracle in its partners wording, and described the business as also being the service provider for HP, Acer and IBM.",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  sourceStoreText: {
    status: "sourced",
    // Definite repair: "hands- on" -> "hands-on"; curly apostrophes removed.
    value:
      "The captured page described an exclusive HP retail store in Adyar where entire IT solutions are showcased for customers to have hands-on experience, with a 'Special Experience Zone' for children with home PCs/games/entertainment software, photo-smart printers, television connectivity, etc., in its wording (see retailStoreStatus marker).",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  sourceZelosText: {
    status: "sourced",
    // Definite repairs in retained phrases: sentence spacing after
    // "name." -> separate sentences; "under Zelos name" -> "under the
    // name Zelos"; "an unit" -> "a unit". Exact Zelos legal-name suffix
    // is not reproduced here (see zelosEntityName marker); the captured
    // start year is retained in this snapshot summary only.
    value:
      "The captured page described venturing into software development and software export and promoting a unit under the name Zelos. It gave 1998 start wording for a Zelos Technologies company in Chennai (formerly Madras), South India, as a 100% Export Oriented Unit (EOU) registered with the Software Technology Parks of India (STPI) (see zelosStatus marker).",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
};

// --------------------------------------------- grouped export + registries

export const alliedContent = {
  hub: alliedHub,
  engineering,
  agro,
  it: itServices,
} as const;

/** Planned asset IDs proposed for Agent M's registry (ST-010). */
export const PLANNED_ALLIED_ASSET_IDS: readonly string[] = [
  alliedHub.agroCardImage.plannedAssetId,
  alliedHub.itCardImage.plannedAssetId,
  alliedHub.engineeringCardImage.plannedAssetId,
  engineering.infrastructureImage.plannedAssetId,
];

/**
 * Every EvidenceField in this module with its stable fieldPath and claim
 * kind, for contract-v1 validation (`validateEvidenceFields` +
 * `validateFieldIssueReferences` against ./issues.ts). Sourced snapshot
 * texts are classified descriptive (captured wording, not current
 * claims); every current-claim field is unresolved. The excluded
 * Engineering management panel has no field here by design (exclusion
 * disposition in ./issues.ts).
 */
export const ALLIED_EVIDENCE_FIELDS: readonly ContextualEvidenceField<unknown>[] = [
  // Hub (sourced snapshot descriptive + planned assets)
  { fieldPath: "allied.hub.displayTitle", field: alliedHub.displayTitle },
  { fieldPath: "allied.hub.agroCardText", field: alliedHub.agroCardText },
  { fieldPath: "allied.hub.itCardText", field: alliedHub.itCardText },
  { fieldPath: "allied.hub.engineeringCardVisibility", field: alliedHub.engineeringCardVisibility },
  { fieldPath: "allied.hub.agroCardImage", field: alliedHub.agroCardImage.field, claimKind: "descriptive" },
  { fieldPath: "allied.hub.itCardImage", field: alliedHub.itCardImage.field, claimKind: "descriptive" },
  { fieldPath: "allied.hub.engineeringCardImage", field: alliedHub.engineeringCardImage.field, claimKind: "descriptive" },

  // Engineering
  { fieldPath: "allied.engineering.displayTitle", field: engineering.displayTitle },
  { fieldPath: "allied.engineering.publicationDecision", field: engineering.publicationDecision, claimKind: "other-high-risk" },
  { fieldPath: "allied.engineering.legalEntityName", field: engineering.legalEntityName, claimKind: "legal" },
  { fieldPath: "allied.engineering.mainOfficeAddress", field: engineering.mainOfficeAddress, claimKind: "identity" },
  { fieldPath: "allied.engineering.projectCredentials", field: engineering.projectCredentials, claimKind: "commercial" },
  { fieldPath: "allied.engineering.currentServices", field: engineering.currentServices, claimKind: "commercial" },
  { fieldPath: "allied.engineering.infrastructureScope", field: engineering.infrastructureScope, claimKind: "operational-current" },
  { fieldPath: "allied.engineering.sourceOverviewText", field: engineering.sourceOverviewText },
  { fieldPath: "allied.engineering.infrastructureListText", field: engineering.infrastructureListText },
  { fieldPath: "allied.engineering.infrastructureImage", field: engineering.infrastructureImage.field, claimKind: "descriptive" },

  // Agro
  { fieldPath: "allied.agro.displayTitle", field: agro.displayTitle },
  { fieldPath: "allied.agro.legalEntityName", field: agro.legalEntityName, claimKind: "legal" },
  { fieldPath: "allied.agro.currentServices", field: agro.currentServices, claimKind: "commercial" },
  { fieldPath: "allied.agro.projectStage", field: agro.projectStage, claimKind: "operational-current" },
  { fieldPath: "allied.agro.farmerProgrammes", field: agro.farmerProgrammes, claimKind: "operational-current" },
  { fieldPath: "allied.agro.employmentClaims", field: agro.employmentClaims, claimKind: "commercial" },
  { fieldPath: "allied.agro.investmentEstimate", field: agro.investmentEstimate, claimKind: "numeric-current" },
  { fieldPath: "allied.agro.projectSite", field: agro.projectSite, claimKind: "identity" },
  { fieldPath: "allied.agro.factorySiteArea", field: agro.factorySiteArea, claimKind: "capacity" },
  { fieldPath: "allied.agro.landArea", field: agro.landArea, claimKind: "capacity" },
  { fieldPath: "allied.agro.capacityOnCompletion", field: agro.capacityOnCompletion, claimKind: "capacity" },
  { fieldPath: "allied.agro.certifications", field: agro.certifications, claimKind: "certification" },
  { fieldPath: "allied.agro.proposedByProducts", field: agro.proposedByProducts, claimKind: "commercial" },
  { fieldPath: "allied.agro.factoryBuildingAreas", field: agro.factoryBuildingAreas, claimKind: "capacity" },
  { fieldPath: "allied.agro.machineryScope", field: agro.machineryScope, claimKind: "operational-current" },
  { fieldPath: "allied.agro.corporateOfficeContact", field: agro.corporateOfficeContact, claimKind: "contact" },
  { fieldPath: "allied.agro.factoryIContact", field: agro.factoryIContact, claimKind: "contact" },
  { fieldPath: "allied.agro.factoryIIContact", field: agro.factoryIIContact, claimKind: "contact" },
  { fieldPath: "allied.agro.sourceOverviewText", field: agro.sourceOverviewText },
  { fieldPath: "allied.agro.sourceAezText", field: agro.sourceAezText },
  { fieldPath: "allied.agro.sourceProjectText", field: agro.sourceProjectText },
  { fieldPath: "allied.agro.sourceProgrammesText", field: agro.sourceProgrammesText },
  { fieldPath: "allied.agro.sourceByProductsText", field: agro.sourceByProductsText },
  { fieldPath: "allied.agro.sourceClosingText", field: agro.sourceClosingText },
  { fieldPath: "allied.agro.infrastructureListText", field: agro.infrastructureListText },

  // IT
  { fieldPath: "allied.it.displayTitle", field: itServices.displayTitle },
  { fieldPath: "allied.it.operatingEntityName", field: itServices.operatingEntityName, claimKind: "legal" },
  { fieldPath: "allied.it.zelosEntityName", field: itServices.zelosEntityName, claimKind: "legal" },
  { fieldPath: "allied.it.currentServices", field: itServices.currentServices, claimKind: "commercial" },
  { fieldPath: "allied.it.partnerAuthorisations", field: itServices.partnerAuthorisations, claimKind: "legal" },
  { fieldPath: "allied.it.retailStoreStatus", field: itServices.retailStoreStatus, claimKind: "operational-current" },
  { fieldPath: "allied.it.obsoleteBranding", field: itServices.obsoleteBranding, claimKind: "other-high-risk" },
  { fieldPath: "allied.it.zelosStatus", field: itServices.zelosStatus, claimKind: "other-high-risk" },
  { fieldPath: "allied.it.sourceOverviewText", field: itServices.sourceOverviewText },
  { fieldPath: "allied.it.sourcePartnersText", field: itServices.sourcePartnersText },
  { fieldPath: "allied.it.sourceStoreText", field: itServices.sourceStoreText },
  { fieldPath: "allied.it.sourceZelosText", field: itServices.sourceZelosText },
];

/** SourceRefs used by this domain (re-exported for ST-015 convenience). */
export const ALLIED_SOURCE_REFS: readonly SourceRef[] = [
  REF_ENGINEERING_OVERVIEW,
  REF_ENGINEERING_INFRASTRUCTURE,
  REF_ENGINEERING_ADDRESS,
  REF_ENGINEERING_COMMENTED_NAV,
  REF_ENGINEERING_COMMENTED_CARD,
  REF_AGRO_OVERVIEW,
  REF_AGRO_PROJECT,
  REF_AGRO_INFRASTRUCTURE,
  REF_AGRO_CONTACTS,
  REF_HOME_AGRO,
  REF_HOME_ALLIED,
  REF_HOME_IT,
  REF_IT_OVERVIEW,
];
