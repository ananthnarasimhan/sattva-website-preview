/**
 * ST-008 (Agent A) — Allied-domain DataIssue records.
 *
 * Parent groups from stories.md §4 are retained in every child ID:
 *  - DATA-ALLIED-ENGINEERING-*  (parent DATA-ALLIED-ENGINEERING)
 *  - DATA-ALLIED-AGRO-*         (parent DATA-ALLIED-AGRO)
 *  - DATA-ALLIED-IT-*           (parent DATA-ALLIED-IT)
 *
 * Public-safety rules (contract v1): labels/requestedInfo are public-safe
 * (no personal contacts/names as assignees, no email addresses).
 * Reviewers are ROLES only. Issue records themselves carry no contact /
 * amount values — those transcribed values live only in the sourced
 * snapshot-preview EvidenceFields in allied.ts.
 *
 * OWNER DECISION 2026-12-05 ("Show all existing data as-is"):
 * fields whose values are stated in captured §§11–13 were converted in
 * allied.ts to sourced snapshot-preview captured text for this preview.
 * EVERY issue below remains registered in this tracker (this `issues`
 * array is unchanged in count/IDs — verification is still required
 * before any approved/live publication). Converted issues are no longer
 * rendered as MissingData markers, so for coverage validation
 * (`validateIssueCoverage`: exactly one disposition per issue) they are
 * dispositioned via explicit entries in `alliedExclusions` below, each
 * stating the snapshot-preview display disposition. Issues that remain
 * unresolved markers (Engineering address, planned assets) keep their
 * marker disposition; the management-panel issue keeps its exclusion.
 */
import type { DataIssue, IssueExclusion } from "../../contracts/index";
import type { SourceRef } from "../../contracts/index";

const CONTENT_DOC = "sattva-website-content.md";
const CAPTURED_AT = "2026-12-05"; // retrieval date supplied in the source (header/App. D)

export const ALLIED_PARENT_ISSUE_IDS = {
  engineering: "DATA-ALLIED-ENGINEERING",
  agro: "DATA-ALLIED-AGRO",
  it: "DATA-ALLIED-IT",
} as const;

// ------------------------------------------------------- source references

export const REF_ENGINEERING_OVERVIEW: SourceRef = {
  document: CONTENT_DOC,
  section: "§11 Engineering & Construction — Overview",
  sourceUrl: "https://sattva.in/engineering&construction.php",
  capturedAt: CAPTURED_AT,
};
export const REF_ENGINEERING_INFRASTRUCTURE: SourceRef = {
  document: CONTENT_DOC,
  section: "§11 Engineering & Construction — Infrastructure",
  sourceUrl: "https://sattva.in/engineering&construction.php",
  capturedAt: CAPTURED_AT,
};
export const REF_ENGINEERING_ADDRESS: SourceRef = {
  document: CONTENT_DOC,
  section: "§11 Engineering & Construction — Main Office Address (heading only); Appendix C item 6",
  sourceUrl: "https://sattva.in/engineering&construction.php",
  capturedAt: CAPTURED_AT,
};
export const REF_ENGINEERING_COMMENTED_NAV: SourceRef = {
  document: CONTENT_DOC,
  section: "Appendix C item 5 (commented-out Allied Services navigation item); Global navigation note",
  capturedAt: CAPTURED_AT,
};
export const REF_ENGINEERING_COMMENTED_CARD: SourceRef = {
  document: CONTENT_DOC,
  section: "Appendix C item 2 (commented-out Home Engineering card); §1 Home — Allied Services note",
  sourceUrl: "https://sattva.in/",
  capturedAt: CAPTURED_AT,
};
export const REF_ENGINEERING_MANAGEMENT_PANEL: SourceRef = {
  document: "action_tobe_performed.md",
  section: "D5 Engineering & Construction visibility — commented Management panel",
};
export const REF_AGRO_OVERVIEW: SourceRef = {
  document: CONTENT_DOC,
  section: "§12 Agro Processing — Overview",
  sourceUrl: "https://sattva.in/agro-processing.php",
  capturedAt: CAPTURED_AT,
};
export const REF_AGRO_PROJECT: SourceRef = {
  document: CONTENT_DOC,
  section: "§12 Agro Processing — Cashew Agri Export Zone Project",
  sourceUrl: "https://sattva.in/agro-processing.php",
  capturedAt: CAPTURED_AT,
};
export const REF_AGRO_INFRASTRUCTURE: SourceRef = {
  document: CONTENT_DOC,
  section: "§12 Agro Processing — Infrastructure",
  sourceUrl: "https://sattva.in/agro-processing.php",
  capturedAt: CAPTURED_AT,
};
export const REF_AGRO_CONTACTS: SourceRef = {
  document: CONTENT_DOC,
  section: "§12 Agro Processing — Corporate Office / Factory I / Factory II contact blocks (shown as published, snapshot-preview per owner decision 2026-12-05)",
  sourceUrl: "https://sattva.in/agro-processing.php",
  capturedAt: CAPTURED_AT,
};
export const REF_HOME_AGRO: SourceRef = {
  document: CONTENT_DOC,
  section: "§1 Home — Allied Services: Agro Processing",
  sourceUrl: "https://sattva.in/",
  capturedAt: CAPTURED_AT,
};
export const REF_IT_OVERVIEW: SourceRef = {
  document: CONTENT_DOC,
  section: "§13 IT services — Overview",
  sourceUrl: "https://sattva.in/it-services.php",
  capturedAt: CAPTURED_AT,
};
export const REF_HOME_IT: SourceRef = {
  document: CONTENT_DOC,
  section: "§1 Home — Allied Services: IT Services",
  sourceUrl: "https://sattva.in/",
  capturedAt: CAPTURED_AT,
};
export const REF_HOME_ALLIED: SourceRef = {
  document: CONTENT_DOC,
  section: "§1 Home — Allied Services (Agro / IT cards; Engineering card commented out)",
  sourceUrl: "https://sattva.in/",
  capturedAt: CAPTURED_AT,
};

// ------------------------------------------------------------------ issues

export const issues: DataIssue[] = [
  // ---------------------------------------------------------- Engineering
  // Parent: DATA-ALLIED-ENGINEERING
  {
    id: "DATA-ALLIED-ENGINEERING-PUBLICATION-DECISION",
    label: "business/publication decision for Engineering (preview display decided 2026-12-05; live decision retained)",
    fieldPaths: ["allied.engineering.publicationDecision"],
    status: "needs-confirmation",
    requestedInfo:
      "Owner decision 2026-12-05: Engineering is shown as published in this snapshot preview (sourced publicationDecision text, not a marker). Retained for verification before approved/live use: business decision (parent DATA-ALLIED-ENGINEERING) whether Engineering is restored as a current service, retired, or kept review-only — including its navigation visibility and home-card visibility, which are commented out in the captured source.",
    requestedReviewerRole: "business/content decision owner",
    sourceRefs: [REF_ENGINEERING_OVERVIEW, REF_ENGINEERING_COMMENTED_NAV, REF_ENGINEERING_COMMENTED_CARD],
    affectedRoutes: ["allied-engineering", "allied", "home"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-ENGINEERING-LEGAL-NAME",
    label: "exact legal entity name for Engineering",
    fieldPaths: ["allied.engineering.legalEntityName"],
    status: "needs-confirmation",
    requestedInfo:
      "Approved exact legal entity name for the Engineering business (parent DATA-ALLIED-ENGINEERING), to be confirmed against the name wording in captured §11 before any legal-name display.",
    requestedReviewerRole: "legal/entity owner",
    sourceRefs: [REF_ENGINEERING_OVERVIEW],
    affectedRoutes: ["allied-engineering", "allied"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-ENGINEERING-ADDRESS",
    label: "approved main office address for Engineering",
    fieldPaths: ["allied.engineering.mainOfficeAddress"],
    status: "missing",
    requestedInfo:
      "Approved main office address for Engineering (parent DATA-ALLIED-ENGINEERING). The captured page has the heading with no address text following it, so no address is carried into the preview.",
    requestedReviewerRole: "office administration lead",
    sourceRefs: [REF_ENGINEERING_ADDRESS],
    affectedRoutes: ["allied-engineering"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-ENGINEERING-PROJECT-CREDENTIALS",
    label: "confirmed project credentials and contractor class for Engineering",
    fieldPaths: ["allied.engineering.projectCredentials"],
    status: "needs-confirmation",
    requestedInfo:
      "Line-by-line confirmation (parent DATA-ALLIED-ENGINEERING) of the public-sector project/client names and contractor-class wording in captured §11, with dates/roles if any are to be shown, before presenting them as credentials.",
    requestedReviewerRole: "engineering operations lead",
    sourceRefs: [REF_ENGINEERING_OVERVIEW],
    affectedRoutes: ["allied-engineering"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-ENGINEERING-CURRENT-SERVICES",
    label: "confirmation that captured Engineering construction/equipment scope is currently offered",
    fieldPaths: ["allied.engineering.currentServices", "allied.engineering.infrastructureScope"],
    status: "needs-confirmation",
    requestedInfo:
      "Confirmation (parent DATA-ALLIED-ENGINEERING) of which captured construction types and Infrastructure-list items, if any, are currently offered/supplied, and the intended meaning of ambiguous list items in captured §11.",
    requestedReviewerRole: "engineering operations lead",
    sourceRefs: [REF_ENGINEERING_OVERVIEW, REF_ENGINEERING_INFRASTRUCTURE],
    affectedRoutes: ["allied-engineering"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-ENGINEERING-ASSET",
    label: "authorised local Engineering images",
    fieldPaths: ["allied.engineering.infrastructureImage", "allied.hub.engineeringCardImage"],
    status: "missing",
    requestedInfo:
      "Authorised local copies and planned asset registration (parent DATA-ALLIED-ENGINEERING; Agent M owns the asset registry) for the captured Engineering infrastructure image and the commented-out home-card image. No remote or stock substitute is used.",
    requestedReviewerRole: "media/asset owner",
    sourceRefs: [REF_ENGINEERING_INFRASTRUCTURE, REF_ENGINEERING_COMMENTED_CARD],
    affectedRoutes: ["allied-engineering", "allied", "home"],
    priority: "P2",
    publicationBlocked: false,
  },
  {
    id: "DATA-ALLIED-ENGINEERING-MANAGEMENT-PANEL",
    label: "decision on commented-out Engineering management panel",
    fieldPaths: ["allied.engineering.hiddenManagementPanel"],
    status: "needs-confirmation",
    requestedInfo:
      "Decision (parent DATA-ALLIED-ENGINEERING) whether the commented-out Engineering management panel noted in the source audit may ever be restored, proofread and published. Until an explicit publication decision exists, the bios are not restored and no panel content is rendered (see alliedExclusions).",
    requestedReviewerRole: "business/content decision owner",
    sourceRefs: [REF_ENGINEERING_MANAGEMENT_PANEL],
    affectedRoutes: ["allied-engineering", "about-management"],
    priority: "P1",
    publicationBlocked: true,
  },

  // ---------------------------------------------------------- Agro
  // Parent: DATA-ALLIED-AGRO
  {
    id: "DATA-ALLIED-AGRO-LEGAL-NAME",
    label: "exact legal entity name for Agro",
    fieldPaths: ["allied.agro.legalEntityName"],
    status: "needs-confirmation",
    requestedInfo:
      "Approved exact legal entity name for the Agro business (parent DATA-ALLIED-AGRO), to be confirmed against the company-name wording in captured §12 before any legal-name display.",
    requestedReviewerRole: "legal/entity owner",
    sourceRefs: [REF_AGRO_OVERVIEW],
    affectedRoutes: ["allied-agro", "allied"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-AGRO-CURRENT-SERVICES",
    label: "confirmation that captured Agro processing/marketing activity is current",
    fieldPaths: ["allied.agro.currentServices"],
    status: "needs-confirmation",
    requestedInfo:
      "Confirmation (parent DATA-ALLIED-AGRO) whether cashew-kernel processing/marketing and related activity described in captured §12 are currently operated, suspended, planned, or historical.",
    requestedReviewerRole: "agro project owner",
    sourceRefs: [REF_AGRO_OVERVIEW, REF_AGRO_PROJECT],
    affectedRoutes: ["allied-agro", "allied"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-AGRO-PROJECT-STAGE",
    label: "confirmed Agro project stage, farmer programmes and employment claims",
    fieldPaths: ["allied.agro.projectStage", "allied.agro.farmerProgrammes", "allied.agro.employmentClaims"],
    status: "needs-confirmation",
    requestedInfo:
      "Confirmed current stage (parent DATA-ALLIED-AGRO) of the Cashew Agri Export Zone and facility project in captured §12 — including the captured pending/advanced-stage language, TIDCO partnership wording, demonstration-farm/training-centre/SHG/EPV programme status, and employment/supply-chain claims — with review dates.",
    requestedReviewerRole: "agro project owner",
    sourceRefs: [REF_AGRO_PROJECT],
    affectedRoutes: ["allied-agro", "allied", "home"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-AGRO-INVESTMENT-CONTEXT",
    label: "dated context for the captured Agro investment estimate",
    fieldPaths: ["allied.agro.investmentEstimate"],
    status: "needs-confirmation",
    requestedInfo:
      "Date, currency basis and current relevance (parent DATA-ALLIED-AGRO) of the captured rupee/dollar investment estimate in §12 — whether historical, superseded, or still the approved figure — before displaying any amount.",
    requestedReviewerRole: "finance approver",
    sourceRefs: [REF_AGRO_PROJECT],
    affectedRoutes: ["allied-agro"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-AGRO-SITE-AREA-SCOPE",
    label: "reconciled Agro site/area scope (site context and captured area figures)",
    fieldPaths: ["allied.agro.projectSite", "allied.agro.factorySiteArea", "allied.agro.landArea"],
    status: "needs-confirmation",
    requestedInfo:
      "Reconciliation (parent DATA-ALLIED-AGRO) of the captured project-site context (village/distance wording) and the two captured area figures in §12 — factory-site area in the project prose versus land area in the Infrastructure list — defining what each figure measures, where, and as of when.",
    requestedReviewerRole: "agro project owner",
    sourceRefs: [REF_AGRO_PROJECT, REF_AGRO_INFRASTRUCTURE],
    affectedRoutes: ["allied-agro"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-AGRO-CAPACITY",
    label: "confirmed Agro capacity on completion",
    fieldPaths: ["allied.agro.capacityOnCompletion"],
    status: "needs-confirmation",
    requestedInfo:
      "Confirmed definition, phase scope and current status (parent DATA-ALLIED-AGRO) of the captured on-completion annual capacity figure in §12, including whether any phase is operational.",
    requestedReviewerRole: "agro project owner",
    sourceRefs: [REF_AGRO_PROJECT],
    affectedRoutes: ["allied-agro"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-AGRO-CERTIFICATIONS",
    label: "confirmed Agro food-safety / organic / GMP certification status",
    fieldPaths: ["allied.agro.certifications"],
    status: "needs-confirmation",
    requestedInfo:
      "Confirmation (parent DATA-ALLIED-AGRO) of each captured certification-related claim in §12 — food-safety certification wording, HACCP, Good Manufacturing Practices adoption, and organic cashew/farming status — with certifier, scope and validity dates if shown.",
    requestedReviewerRole: "compliance/certification owner",
    sourceRefs: [REF_AGRO_OVERVIEW, REF_AGRO_PROJECT],
    affectedRoutes: ["allied-agro"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-AGRO-BY-PRODUCTS",
    label: "confirmed status of proposed Agro by-product facilities",
    fieldPaths: ["allied.agro.proposedByProducts"],
    status: "needs-confirmation",
    requestedInfo:
      "Confirmed status (parent DATA-ALLIED-AGRO) of the captured proposed by-product facilities in §12 (cashew nut shell liquid, derivative chemicals, bio-fuel briquettes) — proposed, established, operating, or dropped — before presenting any by-product activity as offered.",
    requestedReviewerRole: "agro project owner",
    sourceRefs: [REF_AGRO_PROJECT],
    affectedRoutes: ["allied-agro"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-AGRO-INFRASTRUCTURE-SCOPE",
    label: "confirmed Agro building areas and machinery scope",
    fieldPaths: ["allied.agro.factoryBuildingAreas", "allied.agro.machineryScope"],
    status: "needs-confirmation",
    requestedInfo:
      "Confirmation (parent DATA-ALLIED-AGRO) of the captured Infrastructure building-area figures and machinery list in §12 — what is built, installed, planned or historical — including verification of unclear equipment names in the captured list.",
    requestedReviewerRole: "agro project owner",
    sourceRefs: [REF_AGRO_INFRASTRUCTURE],
    affectedRoutes: ["allied-agro"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-AGRO-CONTACTS-WITHHELD",
    label: "publication-approved Agro contact details (shown as published in preview 2026-12-05; approval retained)",
    fieldPaths: ["allied.agro.corporateOfficeContact", "allied.agro.factoryIContact", "allied.agro.factoryIIContact"],
    status: "withheld",
    requestedInfo:
      "Owner decision 2026-12-05: §12 corporate-office and factory contact values are shown as published in this snapshot preview (sourced fields, not withheld markers). Retained for verification before approved/live use: publication approval and approved public contact details (parent DATA-ALLIED-AGRO); role-based alternatives are to be supplied by the reviewer if available.",
    requestedReviewerRole: "HR/privacy publication approver",
    sourceRefs: [REF_AGRO_CONTACTS],
    affectedRoutes: ["allied-agro", "contact"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-AGRO-ASSET",
    label: "authorised local Agro home-card image",
    fieldPaths: ["allied.hub.agroCardImage"],
    status: "missing",
    requestedInfo:
      "Authorised local copy and planned asset registration (parent DATA-ALLIED-AGRO; Agent M owns the asset registry) for the captured Home Agro card image. No remote or stock substitute is used, and no Agro detail-page project photo is present in captured §12.",
    requestedReviewerRole: "media/asset owner",
    sourceRefs: [REF_HOME_AGRO],
    affectedRoutes: ["allied", "allied-agro", "home"],
    priority: "P2",
    publicationBlocked: false,
  },

  // ---------------------------------------------------------- IT
  // Parent: DATA-ALLIED-IT
  {
    id: "DATA-ALLIED-IT-LEGAL-NAMES",
    label: "exact legal entity names for IT businesses",
    fieldPaths: ["allied.it.operatingEntityName", "allied.it.zelosEntityName"],
    status: "needs-confirmation",
    requestedInfo:
      "Approved exact legal entity names (parent DATA-ALLIED-IT) for the IT operating company and the Zelos-named company referred to in captured §13, before any legal-name display.",
    requestedReviewerRole: "legal/entity owner",
    sourceRefs: [REF_IT_OVERVIEW],
    affectedRoutes: ["allied-it", "allied"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-IT-CURRENT-SERVICES",
    label: "confirmation that captured IT service areas are currently offered",
    fieldPaths: ["allied.it.currentServices"],
    status: "needs-confirmation",
    requestedInfo:
      "Confirmation (parent DATA-ALLIED-IT) of which captured §13 service areas — software export/development, information services, business automation, infrastructure installation, IT security, client/server computing — are currently offered.",
    requestedReviewerRole: "IT division owner",
    sourceRefs: [REF_IT_OVERVIEW],
    affectedRoutes: ["allied-it", "allied", "home"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-IT-PARTNER-AUTHORISATIONS",
    label: "confirmed current partner authorisations and service-provider status",
    fieldPaths: ["allied.it.partnerAuthorisations"],
    status: "needs-confirmation",
    requestedInfo:
      "Line-by-line confirmation (parent DATA-ALLIED-IT) of the captured partner list and service-provider wording in §13 — current authorised partner, former partner, or no longer associated — before presenting any brand as a current partner/authorisation.",
    requestedReviewerRole: "IT division owner",
    sourceRefs: [REF_IT_OVERVIEW],
    affectedRoutes: ["allied-it", "allied"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-IT-RETAIL-STORE-STATUS",
    label: "confirmed status of the captured Adyar retail store",
    fieldPaths: ["allied.it.retailStoreStatus"],
    status: "needs-confirmation",
    requestedInfo:
      "Confirmed current status (parent DATA-ALLIED-IT) of the captured exclusive retail-store and experience-zone wording in §13, including location, operator, and whether the store/showcase currently operates.",
    requestedReviewerRole: "IT division owner",
    sourceRefs: [REF_IT_OVERVIEW],
    affectedRoutes: ["allied-it"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-IT-OBSOLETE-BRANDING",
    label: "approved framing for captured historical/obsolete brand names",
    fieldPaths: ["allied.it.obsoleteBranding"],
    status: "needs-confirmation",
    requestedInfo:
      "Approved framing (parent DATA-ALLIED-IT) for brand names in captured §13 that may be historical or obsolete — confirm each as current, former (with date context), or to be removed, so outdated branding is not presented as current.",
    requestedReviewerRole: "IT division owner",
    sourceRefs: [REF_IT_OVERVIEW],
    affectedRoutes: ["allied-it", "allied"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-IT-ZELOS-STATUS",
    label: "confirmed Zelos company/unit status and registration history",
    fieldPaths: ["allied.it.zelosStatus"],
    status: "needs-confirmation",
    requestedInfo:
      "Confirmation (parent DATA-ALLIED-IT) of the Zelos-related information in captured §13 — unit promotion under the Zelos name, start-year wording, export-oriented-unit status and Software Technology Parks registration, and whether the entity/unit currently exists and operates under that name.",
    requestedReviewerRole: "legal/entity owner",
    sourceRefs: [REF_IT_OVERVIEW],
    affectedRoutes: ["allied-it"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ALLIED-IT-ASSET",
    label: "authorised local IT home-card image",
    fieldPaths: ["allied.hub.itCardImage"],
    status: "missing",
    requestedInfo:
      "Authorised local copy and planned asset registration (parent DATA-ALLIED-IT; Agent M owns the asset registry) for the captured Home IT card image. No remote or stock substitute is used.",
    requestedReviewerRole: "media/asset owner",
    sourceRefs: [REF_HOME_IT],
    affectedRoutes: ["allied", "allied-it", "home"],
    priority: "P2",
    publicationBlocked: false,
  },
];

/**
 * Explicit exclusions (contract v1): issues deliberately NOT rendered as
 * markers at a field position.
 *
 * - 2026-12-05 owner decision ("Show all existing data as-is"): the
 *   issues listed with `snapshotExclusion(...)` are CONVERTED in
 *   allied.ts to sourced snapshot-preview captured fields (descriptive
 *   claim kind in ALLIED_EVIDENCE_FIELDS). They render as text, not
 *   MissingData markers, in this preview. The DataIssue records above
 *   remain registered unchanged in ID/count for tracker/verification
 *   before any approved/live publication — this exclusion is only the
 *   coverage disposition for this preview (exactly-one-disposition
 *   rule in validateIssueCoverage; cf. ST-026 global pattern).
 * - DATA-ALLIED-ENGINEERING-MANAGEMENT-PANEL: hidden/commented content
 *   is not existing published data — stays excluded, no field, no bios.
 * - NOT excluded (still marker-dispositioned via unresolved fields):
 *   DATA-ALLIED-ENGINEERING-ADDRESS (missing — no address in source),
 *   DATA-ALLIED-ENGINEERING-ASSET, DATA-ALLIED-AGRO-ASSET,
 *   DATA-ALLIED-IT-ASSET (planned-image media gaps).
 */
const snapshotExclusion = (issueId: string, topic: string): IssueExclusion => ({
  issueId,
  reason:
    `Snapshot-preview display per owner decision 2026-12-05: ${topic} as captured in §§11–13/§1 is shown as sourced snapshot-preview text in this preview, not as a MissingData marker. Issue remains registered for verification before approved/live publication.`,
});

export const alliedExclusions: IssueExclusion[] = [
  // Engineering — converted 2026-12-05
  snapshotExclusion(
    "DATA-ALLIED-ENGINEERING-PUBLICATION-DECISION",
    "publicationDecision states the 2026-12-05 display decision",
  ),
  snapshotExclusion(
    "DATA-ALLIED-ENGINEERING-LEGAL-NAME",
    "legalEntityName transcribes the §11 stated name SATTVA ENGINEERING CONSTRUCTION PRIVATE LIMITED",
  ),
  snapshotExclusion(
    "DATA-ALLIED-ENGINEERING-PROJECT-CREDENTIALS",
    "projectCredentials transcribes the §11 executed-projects/contractor wording",
  ),
  snapshotExclusion(
    "DATA-ALLIED-ENGINEERING-CURRENT-SERVICES",
    "currentServices/infrastructureScope transcribe the §11 construction types and Infrastructure list",
  ),
  // Agro — converted 2026-12-05
  snapshotExclusion(
    "DATA-ALLIED-AGRO-LEGAL-NAME",
    "legalEntityName transcribes the §12 stated name SATTVA Agro Expo Pvt. Ltd.",
  ),
  snapshotExclusion(
    "DATA-ALLIED-AGRO-CURRENT-SERVICES",
    "currentServices transcribes the §12 overview processing/marketing wording",
  ),
  snapshotExclusion(
    "DATA-ALLIED-AGRO-PROJECT-STAGE",
    "projectStage/farmerProgrammes/employmentClaims transcribe the §12 advanced-stage, programmes and employment wording",
  ),
  snapshotExclusion(
    "DATA-ALLIED-AGRO-INVESTMENT-CONTEXT",
    "investmentEstimate transcribes the §12 captured investment amount",
  ),
  snapshotExclusion(
    "DATA-ALLIED-AGRO-SITE-AREA-SCOPE",
    "projectSite/factorySiteArea/landArea transcribe the §12 site wording and both captured area figures",
  ),
  snapshotExclusion(
    "DATA-ALLIED-AGRO-CAPACITY",
    "capacityOnCompletion transcribes the §12 on-completion capacity sentence",
  ),
  snapshotExclusion(
    "DATA-ALLIED-AGRO-CERTIFICATIONS",
    "certifications transcribes the §12 HACCP/food-safety/GMP wording as captured",
  ),
  snapshotExclusion(
    "DATA-ALLIED-AGRO-BY-PRODUCTS",
    "proposedByProducts transcribes the §12 'proposes to establish' by-products sentence",
  ),
  snapshotExclusion(
    "DATA-ALLIED-AGRO-INFRASTRUCTURE-SCOPE",
    "factoryBuildingAreas/machineryScope transcribe the §12 Infrastructure building-area figures and machinery list",
  ),
  snapshotExclusion(
    "DATA-ALLIED-AGRO-CONTACTS-WITHHELD",
    "corporateOfficeContact/factoryIContact/factoryIIContact transcribe the §12 contact values as published",
  ),
  // IT — converted 2026-12-05
  snapshotExclusion(
    "DATA-ALLIED-IT-LEGAL-NAMES",
    "operatingEntityName/zelosEntityName transcribe the §13 stated names Sri Sattva Open Systems and Zelos Technologies (India) Pvt. Ltd.",
  ),
  snapshotExclusion(
    "DATA-ALLIED-IT-CURRENT-SERVICES",
    "currentServices transcribes the §13 service-area wording",
  ),
  snapshotExclusion(
    "DATA-ALLIED-IT-PARTNER-AUTHORISATIONS",
    "partnerAuthorisations transcribes the §13 partners list and service-provider sentences",
  ),
  snapshotExclusion(
    "DATA-ALLIED-IT-RETAIL-STORE-STATUS",
    "retailStoreStatus transcribes the §13 Adyar exclusive HP retail store / experience-zone sentences",
  ),
  snapshotExclusion(
    "DATA-ALLIED-IT-OBSOLETE-BRANDING",
    "obsoleteBranding shows the §13 partner-list branding as captured, with no added current-authorisation claim",
  ),
  snapshotExclusion(
    "DATA-ALLIED-IT-ZELOS-STATUS",
    "zelosStatus transcribes the §13 Zelos unit/1998/EOU/STPI sentences",
  ),
  // Hidden management panel — stays excluded (not published data)
  {
    issueId: "DATA-ALLIED-ENGINEERING-MANAGEMENT-PANEL",
    reason:
      "Commented-out Engineering management bios are excluded from the preview pending an explicit publication decision and proofread approval. They are not restored in ST-008 content or ST-015 pages, and no bio content is reproduced in deployable files. Hidden/commented content is not existing published data, so the 2026-12-05 show-as-is decision does not restore it (cf. publicationDecision now rendered as sourced snapshot text, not via this excluded panel).",
  },
];
