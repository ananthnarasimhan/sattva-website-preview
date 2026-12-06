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
 *    current offers.
 *  - OWNER DECISION 2026-12-05 (supplementary ST-008 conversion):
 *    "Show all existing data as-is." For this preview only, unresolved
 *    allied fields whose values are actually stated in captured
 *    §§11–13 / §1 Home blurbs are converted to sourced snapshot-preview
 *    captured text/values (legal/display names as stated, Agro stage /
 *    investment / site / capacity / certification / by-product /
 *    infrastructure values, §12 contact values as published, IT services /
 *    partner list / store / Zelos as captured). These are display
 *    snapshots, NOT verification or approval: `publication: "snapshot-preview"`,
 *    classified `descriptive` in ALLIED_EVIDENCE_FIELDS (captured wording,
 *    not an approved current claim). The corresponding DataIssues remain
 *    registered in ./issues.ts (tracker) for verification before any
 *    approved/live use, dispositioned for coverage by ./issues.ts
 *    `alliedExclusions` (exactly-one-disposition rule; see that file).
 *  - Fields with NO value in the captured source stay unresolved:
 *    Engineering `mainOfficeAddress` is `missing` (the §11 heading has no
 *    address text) and planned assets stay `missing`. Unresolved fields
 *    carry NO public value and reference a child issue in ./issues.ts.
 *    The commented-out Engineering management panel stays EXCLUDED
 *    (hidden/commented content is not existing published data).
 *  - Images are planned AssetRecord IDs only (Agent M owns the registry);
 *    no remote URLs, stock or generated substitutes.
 *  - Option C page-family consumption (ST-015, DESIGN.md/EXPERIENCE.md):
 *    U owns all tokens/layout/primitives — this file encodes no colours,
 *    styles or layout. ST-015 renders `source*Text` as captured-source
 *    text, every remaining unresolved field via the shared MissingData
 *    treatment (white-backed, incl. white inset on blue modules),
 *    Engineering's `publicationDecision` as visible text (sourced
 *    snapshot per owner decision 2026-12-05 — renders as text via
 *    EvidenceText, no longer a marker) in the PageIntro qualifier
 *    position before detailed content, and each PlannedAlliedAsset as an
 *    informative media-gap slot (never a decorative omission). See
 *    work-status/ST-008.md "Option C update" + 2026-12-05 conversion
 *    section for the updated marker-vs-sourced map.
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

// Former AlliedPublicationDecision ("pending-business-decision") is
// superseded for this preview by owner decision 2026-12-05: the field is
// now a sourced snapshot-preview string stating that display decision
// (see engineering.publicationDecision). The tracker issue
// DATA-ALLIED-ENGINEERING-PUBLICATION-DECISION remains registered.

// ------------------------------------------------------------------ Hub

export interface AlliedHubContent {
  id: "allied-hub";
  /** Frozen route ID (site/src/config/routes.ts); affected by hub fields. */
  routeId: "allied";
  displayTitle: EvidenceField<string>;
  /** §1 Home Agro blurb (captured wording; hub pairs it with sourced Agro projectStage snapshot text). */
  agroCardText: EvidenceField<string>;
  /** §1 Home IT blurb (captured wording; hub pairs it with sourced IT currentServices snapshot text). */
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
   * Owner decision 2026-12-05: sourced snapshot-preview display text
   * (was unresolved pending-decision). ST-015 renders it via EvidenceText
   * as the visible PageIntro qualifier (before detailed content) and on
   * the hub record — now as plain text, not a MissingData marker. Wording
   * states a display decision only; it is not a verification claim.
   */
  publicationDecision: EvidenceField<string>;
  /** Legal name as stated in §11 intro — sourced snapshot per owner decision. */
  legalEntityName: EvidenceField<string>;
  /** STAYS missing: §11 "Main Office Address" heading has no address text. */
  mainOfficeAddress: UnresolvedField<string>;
  /** Captured §11 project/contractor wording — sourced snapshot. */
  projectCredentials: EvidenceField<string>;
  /** Captured §11 construction types — sourced snapshot. */
  currentServices: EvidenceField<string>;
  /** Captured §11 Infrastructure list scope — sourced snapshot. */
  infrastructureScope: EvidenceField<string>;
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
    status: "sourced",
    // Owner decision 2026-12-05 to display existing content as-is in this
    // preview. Truthful display-decision wording only — not a claim that
    // the service is verified/current. Tracker issue retained.
    value:
      "Engineering & Construction — shown as published on the current website (owner decision 2026-12-05 to display existing content as-is in this preview)",
    sourceRefs: [REF_ENGINEERING_OVERVIEW, REF_ENGINEERING_COMMENTED_NAV, REF_ENGINEERING_COMMENTED_CARD],
    publication: "snapshot-preview",
  },
  legalEntityName: {
    status: "sourced",
    // Exact legal-style name as stated opening §11 Overview:
    // "SATTVA ENGINEERING CONSTRUCTION PRIVATE LIMITED is the
    // Engineering arm of Sattva Group."
    value: "SATTVA ENGINEERING CONSTRUCTION PRIVATE LIMITED",
    sourceRefs: [REF_ENGINEERING_OVERVIEW],
    publication: "snapshot-preview",
  },
  mainOfficeAddress: {
    status: "missing",
    issueId: "DATA-ALLIED-ENGINEERING-ADDRESS",
    sourceRefs: [REF_ENGINEERING_ADDRESS],
  },
  projectCredentials: {
    status: "sourced",
    // Captured §11 wording (definite repairs as in sourceOverviewText:
    // comma spacing, "HIGHWAYS, IIT CHENNAI" case normalised to
    // "Highways, IIT Chennai"). Snapshot-preview display only.
    value:
      "We have executed projects for Tamil Nadu State PWD, CMWSSB, Highways, IIT Chennai and for many other public sectors, as class I contractor.",
    sourceRefs: [REF_ENGINEERING_OVERVIEW],
    publication: "snapshot-preview",
  },
  currentServices: {
    status: "sourced",
    // Captured §11 Overview sentence, snapshot-preview display only.
    value:
      "We engage in construction of Factory Buildings, Warehouses, Power Stations, Water & Sewerage Treatment Plants, and Commercial Buildings.",
    sourceRefs: [REF_ENGINEERING_OVERVIEW],
    publication: "snapshot-preview",
  },
  infrastructureScope: {
    status: "sourced",
    // Captured §11 Infrastructure list items as published (same items as
    // infrastructureListText; definite repairs already logged there).
    value:
      "Electrical Motors & Pumps; Domestic — Monoblock; Bore Submersible; Openwell Submersible — Monoblock Horizontal and Vertical Type; Petrol Start / Diesel Engines; Water Storage and Handling; Lab Equipment & Measuring Instruments",
    sourceRefs: [REF_ENGINEERING_INFRASTRUCTURE],
    publication: "snapshot-preview",
  },
  sourceOverviewText: {
    status: "sourced",
    // Captured-wording summary. Definite repairs in retained phrases:
    // "leadingCivil" -> "leading Civil"; comma spacing in the organisation
    // list; "HIGHWAYS, IIT CHENNAI" case normalised. The dangling fragment
    // after "South India." in the source is omitted, not completed.
    // The exact legal-style company name opening the source paragraph is
    // carried in the sourced legalEntityName field (owner decision
    // 2026-12-05), not repeated in this summary.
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
  // All fields below converted 2026-12-05 (owner "show all existing data
  // as-is") to sourced snapshot-preview captured values from §12, where
  // the source states them. Tracker issues remain registered for
  // verification before approved/live use (see ./issues.ts alliedExclusions).
  legalEntityName: EvidenceField<string>;
  currentServices: EvidenceField<string>;
  projectStage: EvidenceField<string>;
  farmerProgrammes: EvidenceField<string>;
  employmentClaims: EvidenceField<string>;
  investmentEstimate: EvidenceField<string>;
  projectSite: EvidenceField<string>;
  factorySiteArea: EvidenceField<string>;
  landArea: EvidenceField<string>;
  capacityOnCompletion: EvidenceField<string>;
  certifications: EvidenceField<string>;
  proposedByProducts: EvidenceField<string>;
  factoryBuildingAreas: EvidenceField<string>;
  machineryScope: EvidenceField<string>;
  corporateOfficeContact: EvidenceField<string>;
  factoryIContact: EvidenceField<string>;
  factoryIIContact: EvidenceField<string>;
  /** Captured-wording summaries of §12 (snapshot only; see paired sourced snapshot fields). */
  sourceOverviewText: EvidenceField<string>;
  sourceAezText: EvidenceField<string>;
  sourceProjectText: EvidenceField<string>;
  sourceProgrammesText: EvidenceField<string>;
  sourceByProductsText: EvidenceField<string>;
  sourceClosingText: EvidenceField<string>;
  /** Captured Infrastructure lines, snapshot only (see sourced scope fields). */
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
    status: "sourced",
    // Exact company name as stated opening §12 Overview:
    // "SATTVA Agro Expo Pvt. Ltd. has an established history…"
    value: "SATTVA Agro Expo Pvt. Ltd.",
    sourceRefs: [REF_AGRO_OVERVIEW],
    publication: "snapshot-preview",
  },
  currentServices: {
    status: "sourced",
    // Captured §12 Overview sentences (definite repair retained:
    // "first of its kind" -> "first-of-its-kind").
    value:
      "SATTVA Agro Expo Pvt. Ltd. has an established history in Processing and Marketing of Cashew kernels. It is the first-of-its-kind venture in Tamil Nadu (TN), formed to address the new opportunities in the export Cashew market, viz., organic cashew processed with Food Safety certification (HACCP).",
    sourceRefs: [REF_AGRO_OVERVIEW, REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  projectStage: {
    status: "sourced",
    // Captured §12 pending language verbatim (amounts in sister fields).
    value:
      "Sattva is in an advanced stage of establishing a modern cashew processing and packaging facility at Kattandikuppam Village, about 12 kms. from Panruti, near Cuddalore.",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  farmerProgrammes: {
    status: "sourced",
    // Captured §12 programmes paragraph (definite agreement repair:
    // "farms has been planned" -> "farms have been planned").
    value:
      "Model cashew demonstration farms have been planned to train the farmers in best practices. A gradual but definite change from conventional to organic farming will be effected among its contract farmers and sustainable development practices followed. Several Self Help Groups (SHG) of the small farmers have been formed to enable contract farming and formation of Export Production Villages (EPV) for this purpose. A training centre to educate workers on cashew processing techniques, personal hygiene and sanitation, etc. has been established.",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  employmentClaims: {
    status: "sourced",
    value:
      "Sattva takes pride in this project that generates employment in the backward region and in contributing to the upliftment of the socially downtrodden. The cashew farmers form an important part of the supply chain.",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  investmentEstimate: {
    status: "sourced",
    // Exact captured amount from §12 project paragraph.
    value: "Rs. 14.99 Crores (USD 3.25 Million)",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  projectSite: {
    status: "sourced",
    // Captured §12 site wording.
    value:
      "Kattandikuppam Village amidst lush green cashew farms, located about 12 kms. from Panruti, near Cuddalore",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  factorySiteArea: {
    status: "sourced",
    value: "25,000 sq. mt. factory site",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  landArea: {
    status: "sourced",
    // §12 Infrastructure line "Land: Two and Half acre" (definite repair:
    // "Two-and-a-half acres" as in infrastructureListText).
    value: "Two-and-a-half acres",
    sourceRefs: [REF_AGRO_INFRASTRUCTURE],
    publication: "snapshot-preview",
  },
  capacityOnCompletion: {
    status: "sourced",
    value:
      "On completion of the 3 phases, the project will have a capacity to produce around 12000 Tonnes/annum of Cashew Nuts by adopting Good Manufacturing Practices (GMP).",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  certifications: {
    status: "sourced",
    // Captured §12 certification-related wording, snapshot only.
    value:
      "organic cashew processed with Food Safety certification (HACCP); cashew kernels of international quality, assuring food safety of the product; by adopting Good Manufacturing Practices (GMP)",
    sourceRefs: [REF_AGRO_OVERVIEW, REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  proposedByProducts: {
    status: "sourced",
    // Captured §12 proposal sentence verbatim ("proposes to establish").
    value:
      "Sattva also proposes to establish facilities for production of by-products such as Cashew Nut Shell Liquid (CNSL), a stream of exportable derivative chemicals from CNSL and bio-fuel briquettes from cashew husk and shell.",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  factoryBuildingAreas: {
    status: "sourced",
    // Captured §12 Infrastructure building lines (6000-style repair only
    // in list text; figures here as captured).
    value:
      "9,640 SFT of Shelling Unit; 20,700 SFT of Peeling and Packaging Unit; 2000 SFT of Utilities Unit (Rest room, Store Room, Generator Room)",
    sourceRefs: [REF_AGRO_INFRASTRUCTURE],
    publication: "snapshot-preview",
  },
  machineryScope: {
    status: "sourced",
    // Captured §12 Machinery list items as published, verbatim including
    // "Borma Dryer" and "stand by" (list text above applies the logged
    // definite repairs "Machinery:" / "standby").
    value:
      "Boiler with Cooking Vessel; Shelling Tables; Solar Hot Air Generator System; Borma Dryer; Peeling and Grading Tables; Grading Conveyor; Flexi Pouch Packing System; Tin Packing System; Carton sealing and strapping machine; A stand by 125 kVA Generator",
    sourceRefs: [REF_AGRO_INFRASTRUCTURE],
    publication: "snapshot-preview",
  },
  // Owner decision 2026-12-05: §12 corporate/factory contact VALUES as
  // published are now shown in this preview (was withheld). Transcribed
  // exactly from the §12 contact blocks (spacing before punctuation in
  // the corporate name line normalised only). Tracker issue retained
  // for verification before approved/live use.
  corporateOfficeContact: {
    status: "sourced",
    value:
      "Mr. R.S. Govindhen. Mobile: +91-9841022613 Phone: +91-44-28173502, +91-44-28173503 Email: govi@sattva.in Fax: +91-44-28173508",
    sourceRefs: [REF_AGRO_CONTACTS],
    publication: "snapshot-preview",
  },
  factoryIContact: {
    status: "sourced",
    value: "Mr. T.S.R. Govindarajulu +91- 9841813561, 91-4142- 249197",
    sourceRefs: [REF_AGRO_CONTACTS],
    publication: "snapshot-preview",
  },
  factoryIIContact: {
    status: "sourced",
    value: "Phone +91-4142 - 216495",
    sourceRefs: [REF_AGRO_CONTACTS],
    publication: "snapshot-preview",
  },
  sourceOverviewText: {
    status: "sourced",
    // Definite repair in retained phrase: "first of its kind" ->
    // "first-of-its-kind". "viz.," retained (style review, not definite).
    // Exact legal company name opening the source paragraph is carried
    // in the sourced legalEntityName field, not repeated here.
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
    // Investment / factory-site area / on-completion capacity figures are
    // carried in the sourced investmentEstimate / factorySiteArea /
    // capacityOnCompletion fields (owner decision 2026-12-05), not
    // repeated in this summary.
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
    // this summary. Programme wording is carried in the sourced
    // farmerProgrammes field; "etc." retained as in source.
    value:
      "Model cashew demonstration farms have been planned to train the farmers in best practices, the captured page said. It described a gradual but definite change from conventional to organic farming among its contract farmers, sustainable development practices to be followed, Self Help Groups (SHG) of small farmers formed to enable contract farming and formation of Export Production Villages (EPV) for this purpose, and a training centre established to educate workers on cashew processing techniques, personal hygiene and sanitation, etc.",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  sourceByProductsText: {
    status: "sourced",
    value:
      "The captured page also used 'proposes to establish' language for facilities for the production of by-products such as Cashew Nut Shell Liquid (CNSL), a stream of exportable derivative chemicals from CNSL and bio-fuel briquettes from cashew husk and shell. The wording is a proposal in the source, not a statement of completed facilities.",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  sourceClosingText: {
    status: "sourced",
    value:
      "The captured page presented the project as generating employment in the region, contributing to the upliftment of socially disadvantaged people, and described cashew farmers as an important part of the supply chain.",
    sourceRefs: [REF_AGRO_PROJECT],
    publication: "snapshot-preview",
  },
  infrastructureListText: {
    status: "sourced",
    // Captured Infrastructure lines (snapshot inventory only). Definite
    // repairs: heading "Machineries" -> "Machinery"; "Two and Half acre"
    // -> "Two-and-a-half acres"; "2000 SFT" -> "2,000 SFT";
    // "stand by" -> "standby". Verify-only equipment name "Borma Dryer"
    // retained unchanged. Scope figures are also carried in the sourced
    // factoryBuildingAreas / machineryScope / landArea fields.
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
  // All fields below converted 2026-12-05 (owner "show all existing data
  // as-is") to sourced snapshot-preview captured values from §13, where
  // the source states them. Tracker issues remain registered for
  // verification before approved/live use (see ./issues.ts alliedExclusions).
  operatingEntityName: EvidenceField<string>;
  zelosEntityName: EvidenceField<string>;
  currentServices: EvidenceField<string>;
  partnerAuthorisations: EvidenceField<string>;
  retailStoreStatus: EvidenceField<string>;
  obsoleteBranding: EvidenceField<string>;
  zelosStatus: EvidenceField<string>;
  /** Captured-wording summaries of §13 (snapshot only; see paired sourced snapshot fields). */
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
    status: "sourced",
    // Company name as stated in §13: "Sri Sattva Open Systems has carved
    // an inimitable niche for itself in excellence in client/server
    // computing."
    value: "Sri Sattva Open Systems",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  zelosEntityName: {
    status: "sourced",
    // Exact company name as stated in §13.
    value: "Zelos Technologies (India) Pvt. Ltd.",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  currentServices: {
    status: "sourced",
    // Captured §13 service areas as published (snapshot only).
    value:
      "Sattva Group's IT Division is one of the leading IT Service provider in South India, with business interests in fields like Software export, Information Services, Business Automation, Infrastructure Installation, and IT Security Services. The IT division has also ventured into software development and software export area.",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  partnerAuthorisations: {
    status: "sourced",
    // Captured §13 partner/service-provider sentences (definite spelling
    // repair retained: source "Lenova" -> "Lenovo", as in
    // sourcePartnersText; brand casing "CISCO"/"Dlink" retained).
    value:
      "Our partners list include Compaq, HP, IBM, Acer, Lenovo, Microsoft, CISCO, Dlink, Symantec, Citrix, Samsung, Sony, and Oracle. We are also the service provider for HP, Acer and IBM.",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  retailStoreStatus: {
    status: "sourced",
    // Captured §13 store sentences (definite repairs retained:
    // "hands- on" -> "hands-on"; curly apostrophes normalised).
    value:
      "The company has established an exclusive HP retail store in Adyar where entire IT solutions are showcased for customers to have hands-on experience. There is a \"Special Experience Zone\" for the children with home PCs/Games/Entertainment software, photo-smart printers, television connectivity, etc.",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  obsoleteBranding: {
    status: "sourced",
    // Branding as captured in the §13 partner list, shown as published
    // in this snapshot preview (no current-authorisation claim added).
    value:
      "Partners list as captured: Compaq, HP, IBM, Acer, Lenovo, Microsoft, CISCO, Dlink, Symantec, Citrix, Samsung, Sony, and Oracle",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  zelosStatus: {
    status: "sourced",
    // Captured §13 Zelos sentences (definite repairs retained: separate
    // sentences after "name."; "under Zelos name" -> "under the name
    // Zelos" in sourceZelosText; wording here otherwise as captured).
    value:
      "The IT division has also ventured into software development and software export area and promoted an unit under Software Technology park for software exports under Zelos name. Zelos Technologies (India) Pvt. Ltd. was started in 1998 as a 100% Export Oriented Unit (EOU) registered with the Software Technology Parks of India (STPI), at Chennai (formerly Madras), South India.",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  sourceOverviewText: {
    status: "sourced",
    // Definite repair: curly apostrophe in "Group's" normalised.
    // Superlative sales wording in the source ("one of the leading",
    // "inimitable niche", "ever expanding") is paraphrased out of this
    // descriptive summary; service areas are carried in the sourced
    // currentServices field. Operating-company name is carried in the
    // sourced operatingEntityName field, not repeated here.
    value:
      "The captured page described Sattva Group's IT Division as an IT service provider in South India, with business interests in fields like software export, information services, business automation, infrastructure installation, and IT security services. It described an operating company with a specialisation in client/server computing, an expanding client base and strategic alliances in the source wording.",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  sourcePartnersText: {
    status: "sourced",
    // Definite spelling repair in the captured brand list: "Lenova" ->
    // "Lenovo". Authorisation itself is NOT confirmed by this repair;
    // partner wording is carried in the sourced partnerAuthorisations /
    // obsoleteBranding fields. Brand-name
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
      "The captured page described an exclusive HP retail store in Adyar where entire IT solutions are showcased for customers to have hands-on experience, with a 'Special Experience Zone' for children with home PCs/games/entertainment software, photo-smart printers, television connectivity, etc., in its wording.",
    sourceRefs: [REF_IT_OVERVIEW],
    publication: "snapshot-preview",
  },
  sourceZelosText: {
    status: "sourced",
    // Definite repairs in retained phrases: sentence spacing after
    // "name." -> separate sentences; "under Zelos name" -> "under the
    // name Zelos"; "an unit" -> "a unit". Exact Zelos legal name is
    // carried in the sourced zelosEntityName / zelosStatus fields.
    value:
      "The captured page described venturing into software development and software export and promoting a unit under the name Zelos. It gave 1998 start wording for a Zelos Technologies company in Chennai (formerly Madras), South India, as a 100% Export Oriented Unit (EOU) registered with the Software Technology Parks of India (STPI).",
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
 * `validateFieldIssueReferences` against ./issues.ts). Per owner decision
 * 2026-12-05, converted fields are sourced snapshot-preview captured
 * wording and are classified `descriptive` here (preview display of what
 * the source published, NOT an approved current/legal/commercial claim —
 * consumers must not reclassify them as approved without verification;
 * tracker issues remain in ./issues.ts). Remaining unresolved fields
 * (Engineering address, planned assets) keep their claim kinds. The
 * excluded Engineering management panel has no field here by design.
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

  // Engineering (converted fields descriptive snapshot; address unresolved)
  { fieldPath: "allied.engineering.displayTitle", field: engineering.displayTitle },
  { fieldPath: "allied.engineering.publicationDecision", field: engineering.publicationDecision, claimKind: "descriptive" },
  { fieldPath: "allied.engineering.legalEntityName", field: engineering.legalEntityName, claimKind: "descriptive" },
  { fieldPath: "allied.engineering.mainOfficeAddress", field: engineering.mainOfficeAddress, claimKind: "identity" },
  { fieldPath: "allied.engineering.projectCredentials", field: engineering.projectCredentials, claimKind: "descriptive" },
  { fieldPath: "allied.engineering.currentServices", field: engineering.currentServices, claimKind: "descriptive" },
  { fieldPath: "allied.engineering.infrastructureScope", field: engineering.infrastructureScope, claimKind: "descriptive" },
  { fieldPath: "allied.engineering.sourceOverviewText", field: engineering.sourceOverviewText },
  { fieldPath: "allied.engineering.infrastructureListText", field: engineering.infrastructureListText },
  { fieldPath: "allied.engineering.infrastructureImage", field: engineering.infrastructureImage.field, claimKind: "descriptive" },

  // Agro (all converted 2026-12-05 to descriptive snapshot-preview)
  { fieldPath: "allied.agro.displayTitle", field: agro.displayTitle },
  { fieldPath: "allied.agro.legalEntityName", field: agro.legalEntityName, claimKind: "descriptive" },
  { fieldPath: "allied.agro.currentServices", field: agro.currentServices, claimKind: "descriptive" },
  { fieldPath: "allied.agro.projectStage", field: agro.projectStage, claimKind: "descriptive" },
  { fieldPath: "allied.agro.farmerProgrammes", field: agro.farmerProgrammes, claimKind: "descriptive" },
  { fieldPath: "allied.agro.employmentClaims", field: agro.employmentClaims, claimKind: "descriptive" },
  { fieldPath: "allied.agro.investmentEstimate", field: agro.investmentEstimate, claimKind: "descriptive" },
  { fieldPath: "allied.agro.projectSite", field: agro.projectSite, claimKind: "descriptive" },
  { fieldPath: "allied.agro.factorySiteArea", field: agro.factorySiteArea, claimKind: "descriptive" },
  { fieldPath: "allied.agro.landArea", field: agro.landArea, claimKind: "descriptive" },
  { fieldPath: "allied.agro.capacityOnCompletion", field: agro.capacityOnCompletion, claimKind: "descriptive" },
  { fieldPath: "allied.agro.certifications", field: agro.certifications, claimKind: "descriptive" },
  { fieldPath: "allied.agro.proposedByProducts", field: agro.proposedByProducts, claimKind: "descriptive" },
  { fieldPath: "allied.agro.factoryBuildingAreas", field: agro.factoryBuildingAreas, claimKind: "descriptive" },
  { fieldPath: "allied.agro.machineryScope", field: agro.machineryScope, claimKind: "descriptive" },
  { fieldPath: "allied.agro.corporateOfficeContact", field: agro.corporateOfficeContact, claimKind: "descriptive" },
  { fieldPath: "allied.agro.factoryIContact", field: agro.factoryIContact, claimKind: "descriptive" },
  { fieldPath: "allied.agro.factoryIIContact", field: agro.factoryIIContact, claimKind: "descriptive" },
  { fieldPath: "allied.agro.sourceOverviewText", field: agro.sourceOverviewText },
  { fieldPath: "allied.agro.sourceAezText", field: agro.sourceAezText },
  { fieldPath: "allied.agro.sourceProjectText", field: agro.sourceProjectText },
  { fieldPath: "allied.agro.sourceProgrammesText", field: agro.sourceProgrammesText },
  { fieldPath: "allied.agro.sourceByProductsText", field: agro.sourceByProductsText },
  { fieldPath: "allied.agro.sourceClosingText", field: agro.sourceClosingText },
  { fieldPath: "allied.agro.infrastructureListText", field: agro.infrastructureListText },

  // IT (all converted 2026-12-05 to descriptive snapshot-preview)
  { fieldPath: "allied.it.displayTitle", field: itServices.displayTitle },
  { fieldPath: "allied.it.operatingEntityName", field: itServices.operatingEntityName, claimKind: "descriptive" },
  { fieldPath: "allied.it.zelosEntityName", field: itServices.zelosEntityName, claimKind: "descriptive" },
  { fieldPath: "allied.it.currentServices", field: itServices.currentServices, claimKind: "descriptive" },
  { fieldPath: "allied.it.partnerAuthorisations", field: itServices.partnerAuthorisations, claimKind: "descriptive" },
  { fieldPath: "allied.it.retailStoreStatus", field: itServices.retailStoreStatus, claimKind: "descriptive" },
  { fieldPath: "allied.it.obsoleteBranding", field: itServices.obsoleteBranding, claimKind: "descriptive" },
  { fieldPath: "allied.it.zelosStatus", field: itServices.zelosStatus, claimKind: "descriptive" },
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
