/**
 * ST-006 (Agent C) — Company/about content records (contract v1).
 *
 * Source: sattva-website-content.md §§2–5 (Philosophy, Founder, Management,
 * Awards) and §10 (Corporate Office). Stories: ST-006; final-audit copy
 * decisions ACT-017/018/028 (see work-status/ST-006.md for the full
 * section-to-record ledger and every copy repair).
 *
 * Evidence discipline (stories §3/§4 parent groups DATA-COMPANY-PEOPLE and
 * DATA-COMPANY-AWARDS, split into child issues in ./issues.ts):
 *  - Ordinary descriptive historical source prose is `sourced` with
 *    publication "snapshot-preview" and a sourceRefs provenance pointer.
 *    It is captured-source material, NOT newly verified business fact.
 *  - Current roles/titles, external positions, ages, residency history,
 *    credential titles/dates/durations, institution and legal-entity
 *    names, award years/issuers/recipients, photo caption identities,
 *    and portrait/photo rights are separate UNRESOLVED fields referencing
 *    a real DataIssue in ./issues.ts. Unresolved fields carry NO value:
 *    no invented, chosen, or copied-through fallback. The specific source
 *    assertions behind those markers live only in the restricted source
 *    document and in work-status/ST-006.md repair notes — never here.
 *  - Personal contact details from §10 are withheld entirely: no phone
 *    numbers or email addresses appear anywhere in this module.
 *  - Photos are referenced ONLY by planned AssetRecord ID strings
 *    (Agent M owns the asset registry and authorised local files). A
 *    planned ID asserts no file path, no image-to-caption pairing, and
 *    no person identity in a photo. See PLANNED_COMPANY_ASSET_IDS.
 *  - The source's "As above" for the Agro Processing listing of
 *    Mr. S. Padmanabhan is replaced by the single shared person record
 *    (personId "s-padmanabhan") referenced from both management groups.
 *
 * ST-014 (Agent C, later wave) imports the records exported below; it
 * must render unresolved fields via MissingData at the field position.
 * When validating with site/src/lib/validation.ts, sourced fields here
 * are claimKind "descriptive"; every high-risk claim is unresolved.
 */
import type { EvidenceField, UnresolvedFieldStatus } from "../../contracts/evidence-field";
import type { SourceRef } from "../../contracts/source-ref";
import { COMPANY_ISSUE_IDS } from "./issues";

// ------------------------------------------------------------ source refs

const SOURCE_DOCUMENT = "sattva-website-content.md";

const PHILOSOPHY_REF: SourceRef = {
  document: SOURCE_DOCUMENT,
  section: "§2 Philosophy",
  sourceUrl: "https://sattva.in/philosophy.php",
};

const FOUNDER_REF: SourceRef = {
  document: SOURCE_DOCUMENT,
  section: "§3 Founder",
  sourceUrl: "https://sattva.in/founder.php",
};

const MANAGEMENT_LOGISTICS_REF: SourceRef = {
  document: SOURCE_DOCUMENT,
  section: "§4 Management — Logistics group",
  sourceUrl: "https://sattva.in/management.php",
};

const MANAGEMENT_AGRO_REF: SourceRef = {
  document: SOURCE_DOCUMENT,
  section: "§4 Management — Agro processing",
  sourceUrl: "https://sattva.in/management.php",
};

const MANAGEMENT_IT_REF: SourceRef = {
  document: SOURCE_DOCUMENT,
  section: "§4 Management — IT Services Group",
  sourceUrl: "https://sattva.in/management.php",
};

const AWARDS_REF: SourceRef = {
  document: SOURCE_DOCUMENT,
  section: "§5 Awards",
  sourceUrl: "https://sattva.in/awards.php",
};

const CORPORATE_OFFICE_REF: SourceRef = {
  document: SOURCE_DOCUMENT,
  section: "§10 Corporate Office",
  sourceUrl: "https://sattva.in/corporate-office.php",
};

// ------------------------------------------------------------ field helpers

function sourced<T>(value: T, sourceRefs: readonly SourceRef[]): EvidenceField<T> {
  return {
    status: "sourced",
    value,
    sourceRefs: [...sourceRefs],
    publication: "snapshot-preview",
  };
}

function unresolved<T>(
  status: UnresolvedFieldStatus,
  issueId: string,
  sourceRefs: readonly SourceRef[],
): EvidenceField<T> {
  return { status, issueId, sourceRefs: [...sourceRefs] };
}

/**
 * Child issue IDs (parent groups: stories §4 DATA-COMPANY-PEOPLE /
 * DATA-COMPANY-AWARDS). Single source of truth is ./issues.ts; this
 * module imports and re-exports them for ST-014 convenience.
 */
export { COMPANY_ISSUE_IDS };

// --------------------------------------------------------------- Philosophy

export interface PhilosophyRecord {
  id: "company-philosophy";
  heading: EvidenceField<string>;
  paragraphs: EvidenceField<string[]>;
  /** Authorised local image is unresolved; planned ID only (Agent M). */
  image: EvidenceField<string>;
  plannedImageAssetId: string;
  sourceRefs: readonly SourceRef[];
}

/**
 * §2 Philosophy. Paragraphs are the captured source prose with one
 * definite repair ("fast moving" -> "fast-moving"); meaning unchanged.
 */
export const PHILOSOPHY: PhilosophyRecord = {
  id: "company-philosophy",
  heading: sourced("Our Philosophy", [PHILOSOPHY_REF]),
  paragraphs: sourced(
    [
      "The success of a company, as often said, does not rest merely on its fiscal strength but on its ability to understand, anticipate and appreciate the requirements of the people whom it serves and provide products and facilities that surpass expectations. In a world that is characterized by fast-moving technology, preservation and promotion of business ethics and human values are not only desirable but also imperative.",
      "Since its inception, SATTVA has relentlessly marched towards one goal: to be distinct and different and add a new meaning to the products and services that are offered to a vast array of companies and individuals and more important, keep their own demands satisfied.",
      "It is in pursuit of excellence that the Group has carved a niche for itself, earning the respect of a growing list of clients for dependability and integrity.",
      "With activities and representation that are diverse and versatile, the Group has, while evolving for itself an inimitable corporate image, served the varied and specific interests of corporate and individual entities and is hailed as one of the most significant contributions to the growth and development of the market.",
    ],
    [PHILOSOPHY_REF],
  ),
  image: unresolved("missing", COMPANY_ISSUE_IDS.philosophyImage, [PHILOSOPHY_REF]),
  plannedImageAssetId: "asset-company-philosophy-image",
  sourceRefs: [PHILOSOPHY_REF],
};

// ------------------------------------------------------------------ People

/**
 * One record per named person. A person appearing in more than one
 * source section (Founder; Management logistics/agro/IT) has ONE record,
 * referenced by ID from every group that lists them — no duplicated,
 * divergent biography copies.
 *
 * Field discipline:
 *  - `displayName`, and general descriptive biography paragraphs with
 *    specifics stripped out, are sourced snapshot-preview prose.
 *  - `role` (current title/office), `memberships` (external positions
 *    and memberships), `credentials`, `experienceHistory` (durations,
 *    dates, overseas-work history), `institutions` (employers,
 *    universities, legal company names), `age`, `residencyHistory` are
 *    unresolved markers — the source assertions behind them are NOT
 *    reproduced as values here (see work-status/ST-006.md repairs).
 *  - `portrait` is unresolved for everyone; `plannedPortraitAssetId`
 *    is a planned AssetRecord ID string for Agent M to reconcile.
 */
export interface PersonRecord {
  id: string;
  displayName: EvidenceField<string>;
  role: EvidenceField<string>;
  biography: EvidenceField<string[]>;
  credentials?: EvidenceField<string[]>;
  experienceHistory?: EvidenceField<string>;
  institutions?: EvidenceField<string[]>;
  memberships?: EvidenceField<string[]>;
  age?: EvidenceField<string>;
  residencyHistory?: EvidenceField<string>;
  portrait: EvidenceField<string>;
  plannedPortraitAssetId: string;
  /** Management group IDs (implementation links, not business claims). */
  managementGroupIds: readonly string[];
  sourceRefs: readonly SourceRef[];
}

export const FOUNDER_PERSON_ID = "s-santhanam";

/** All company person records (Founder + Management), source order. */
export const PEOPLE: readonly PersonRecord[] = [
  {
    id: FOUNDER_PERSON_ID,
    displayName: sourced("Mr. S. Santhanam", [FOUNDER_REF]),
    role: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [FOUNDER_REF]),
    biography: sourced(
      [
        "A doyen in the field of transportation and logistics, he is well-known and respected in industrial circles and has travelled extensively abroad, representing Indian organisations to interact with shipping fraternities, importers and exporters.",
        "The success of Sattva Business Group is in essence a reflection of the drive and diligence that he invested. With his own acumen, fueled by the ambition of heralding a new chapter in the service-oriented industry, he engraved the principle that we follow, as a company: Quality of service can never be compromised.",
      ],
      [FOUNDER_REF],
    ),
    // Duration-of-experience claim in the source paragraph: unresolved.
    experienceHistory: unresolved(
      "needs-confirmation",
      COMPANY_ISSUE_IDS.credentialDates,
      [FOUNDER_REF],
    ),
    // "Positions Held" list and related offices: unresolved.
    memberships: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      FOUNDER_REF,
    ]),
    portrait: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.portraits, [FOUNDER_REF]),
    plannedPortraitAssetId: "asset-company-portrait-s-santhanam",
    managementGroupIds: [],
    sourceRefs: [FOUNDER_REF],
  },
  {
    id: "s-narasimhan",
    displayName: sourced("Mr S. Narasimhan", [
      MANAGEMENT_LOGISTICS_REF,
      MANAGEMENT_IT_REF,
    ]),
    role: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      MANAGEMENT_LOGISTICS_REF,
      MANAGEMENT_IT_REF,
    ]),
    biography: sourced(
      [
        "He has international experience in operations, marketing and senior management in the petrochemical, automobile and IT industries, and ventured into his own business based out of Chennai.",
      ],
      [MANAGEMENT_LOGISTICS_REF],
    ),
    credentials: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.credentialDates, [
      MANAGEMENT_LOGISTICS_REF,
    ]),
    experienceHistory: unresolved(
      "needs-confirmation",
      COMPANY_ISSUE_IDS.credentialDates,
      [MANAGEMENT_LOGISTICS_REF, MANAGEMENT_IT_REF],
    ),
    // Employers named in the source biography, and the university named
    // for his degrees: institution names unresolved, none reproduced.
    institutions: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.institutions, [
      MANAGEMENT_LOGISTICS_REF,
      MANAGEMENT_IT_REF,
    ]),
    memberships: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      MANAGEMENT_LOGISTICS_REF,
    ]),
    portrait: unresolved("missing", COMPANY_ISSUE_IDS.portraits, [MANAGEMENT_LOGISTICS_REF]),
    plannedPortraitAssetId: "asset-company-portrait-s-narasimhan",
    managementGroupIds: ["management-logistics", "management-it-services"],
    sourceRefs: [MANAGEMENT_LOGISTICS_REF, MANAGEMENT_IT_REF],
  },
  {
    id: "s-padmanabhan",
    displayName: sourced("Mr. S. Padmanabhan", [
      MANAGEMENT_LOGISTICS_REF,
      MANAGEMENT_AGRO_REF,
    ]),
    // One shared record for BOTH listings (source Agro entry: "As above").
    role: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      MANAGEMENT_LOGISTICS_REF,
      MANAGEMENT_AGRO_REF,
    ]),
    biography: sourced(
      [
        "He leads various companies of Sattva Business Group in the core segments of Logistics, Warehousing, Infrastructure Development and Agro Processing. He specialized in Management and Strategic Planning of various logistic activities and has been deeply involved in planning, implementation, establishing management systems and control, project evaluation, feasibility study of market demand, profitability of new products, and product mix. He has industrial experience in manufacturing, covering pharmaceuticals and battery manufacturing, and has served in a senior managerial position.",
      ],
      [MANAGEMENT_LOGISTICS_REF],
    ),
    // Professional-qualification/membership status named in the source.
    credentials: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.credentialDates, [
      MANAGEMENT_LOGISTICS_REF,
    ]),
    memberships: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      MANAGEMENT_LOGISTICS_REF,
    ]),
    portrait: unresolved("missing", COMPANY_ISSUE_IDS.portraits, [MANAGEMENT_LOGISTICS_REF]),
    plannedPortraitAssetId: "asset-company-portrait-s-padmanabhan",
    managementGroupIds: ["management-logistics", "management-agro-processing"],
    sourceRefs: [MANAGEMENT_LOGISTICS_REF, MANAGEMENT_AGRO_REF],
  },
  {
    id: "sudarshan-chary",
    displayName: sourced("Mr Sudarshan Chary", [MANAGEMENT_LOGISTICS_REF]),
    role: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      MANAGEMENT_LOGISTICS_REF,
    ]),
    // Almost every source sentence carries a credential, a legal company
    // name, a current office, an experience duration or residency dates,
    // so the whole biography stays an unresolved marker (ACT-018).
    biography: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.biographies, [
      MANAGEMENT_LOGISTICS_REF,
    ]),
    credentials: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.credentialDates, [
      MANAGEMENT_LOGISTICS_REF,
    ]),
    experienceHistory: unresolved(
      "needs-confirmation",
      COMPANY_ISSUE_IDS.credentialDates,
      [MANAGEMENT_LOGISTICS_REF],
    ),
    // Universities and legal company names named in the source.
    institutions: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.institutions, [
      MANAGEMENT_LOGISTICS_REF,
    ]),
    memberships: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      MANAGEMENT_LOGISTICS_REF,
    ]),
    residencyHistory: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.residency, [
      MANAGEMENT_LOGISTICS_REF,
    ]),
    portrait: unresolved("missing", COMPANY_ISSUE_IDS.portraits, [MANAGEMENT_LOGISTICS_REF]),
    plannedPortraitAssetId: "asset-company-portrait-sudarshan-chary",
    managementGroupIds: ["management-logistics"],
    sourceRefs: [MANAGEMENT_LOGISTICS_REF],
  },
  {
    id: "r-s-govindhen",
    displayName: sourced("Mr. R.S. Govindhen", [MANAGEMENT_AGRO_REF]),
    role: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      MANAGEMENT_AGRO_REF,
    ]),
    biography: sourced(
      [
        "He has experience in running a service-oriented business, a cashew processing unit and cashew kernel domestic marketing.",
      ],
      [MANAGEMENT_AGRO_REF],
    ),
    credentials: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.credentialDates, [
      MANAGEMENT_AGRO_REF,
    ]),
    experienceHistory: unresolved(
      "needs-confirmation",
      COMPANY_ISSUE_IDS.credentialDates,
      [MANAGEMENT_AGRO_REF],
    ),
    age: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.ages, [MANAGEMENT_AGRO_REF]),
    portrait: unresolved("missing", COMPANY_ISSUE_IDS.portraits, [MANAGEMENT_AGRO_REF]),
    plannedPortraitAssetId: "asset-company-portrait-r-s-govindhen",
    managementGroupIds: ["management-agro-processing"],
    sourceRefs: [MANAGEMENT_AGRO_REF],
  },
  {
    id: "t-s-r-govindarajalu",
    displayName: sourced("Mr. T.S.R. Govindarajalu", [MANAGEMENT_AGRO_REF]),
    role: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      MANAGEMENT_AGRO_REF,
    ]),
    biography: sourced(
      [
        "He has experience as an entrepreneur in operating cashew processing units and in cashew kernel domestic and export marketing. He visited several foreign countries as a delegate.",
      ],
      [MANAGEMENT_AGRO_REF],
    ),
    experienceHistory: unresolved(
      "needs-confirmation",
      COMPANY_ISSUE_IDS.credentialDates,
      [MANAGEMENT_AGRO_REF],
    ),
    memberships: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      MANAGEMENT_AGRO_REF,
    ]),
    age: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.ages, [MANAGEMENT_AGRO_REF]),
    portrait: unresolved("missing", COMPANY_ISSUE_IDS.portraits, [MANAGEMENT_AGRO_REF]),
    plannedPortraitAssetId: "asset-company-portrait-t-s-r-govindarajalu",
    managementGroupIds: ["management-agro-processing"],
    sourceRefs: [MANAGEMENT_AGRO_REF],
  },
  {
    id: "usha-narasimhan",
    displayName: sourced("Mrs Usha Narasimhan", [MANAGEMENT_IT_REF]),
    role: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      MANAGEMENT_IT_REF,
    ]),
    // The only source statement about her is a promoter/manager status
    // claim, so there is no general descriptive biography to publish.
    biography: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.biographies, [
      MANAGEMENT_IT_REF,
    ]),
    portrait: unresolved("missing", COMPANY_ISSUE_IDS.portraits, [MANAGEMENT_IT_REF]),
    plannedPortraitAssetId: "asset-company-portrait-usha-narasimhan",
    managementGroupIds: ["management-it-services"],
    sourceRefs: [MANAGEMENT_IT_REF],
  },
];

/** Lookup by stable person ID, e.g. for the Agro "As above" reference. */
export const PEOPLE_BY_ID: ReadonlyMap<string, PersonRecord> = new Map(
  PEOPLE.map((person) => [person.id, person]),
);

export function getPersonById(personId: string): PersonRecord | undefined {
  return PEOPLE_BY_ID.get(personId);
}

// -------------------------------------------------------- Management groups

export interface ManagementGroup {
  id: string;
  label: EvidenceField<string>;
  overview?: EvidenceField<string>;
  /** Person IDs in source listing order; shared records appear once. */
  personIds: readonly string[];
  /**
   * IT Services only: the source's promoter/manager history paragraph
   * (employer names, a distributorship claim and its year) is unresolved.
   */
  promoterHistory?: EvidenceField<string>;
  sourceRefs: readonly SourceRef[];
}

export const MANAGEMENT_GROUPS: readonly ManagementGroup[] = [
  {
    id: "management-logistics",
    label: sourced("Logistics group", [MANAGEMENT_LOGISTICS_REF]),
    overview: sourced(
      "The core activity of the division is to carry on the business of establishing and managing container freight stations, warehouses, inland container depots, railway sidings, and to provide facilities for storage of cargo/commodities - import and export.",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    personIds: ["s-narasimhan", "s-padmanabhan", "sudarshan-chary"],
    sourceRefs: [MANAGEMENT_LOGISTICS_REF],
  },
  {
    id: "management-agro-processing",
    label: sourced("Agro processing", [MANAGEMENT_AGRO_REF]),
    // Source §4 Agro subsection has no overview prose; none invented.
    // First listing is person "s-padmanabhan" — the source's "As above"
    // entry, resolved to that same shared person record.
    personIds: ["s-padmanabhan", "r-s-govindhen", "t-s-r-govindarajalu"],
    sourceRefs: [MANAGEMENT_AGRO_REF],
  },
  {
    id: "management-it-services",
    label: sourced("IT Services Group", [MANAGEMENT_IT_REF]),
    overview: sourced(
      "The IT services division was promoted by Mr Narasimhan, who has IT implementation experience and worked in leading organisations before returning to India.",
      [MANAGEMENT_IT_REF],
    ),
    promoterHistory: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.biographies, [
      MANAGEMENT_IT_REF,
    ]),
    personIds: ["s-narasimhan", "usha-narasimhan"],
    sourceRefs: [MANAGEMENT_IT_REF],
  },
];

export const MANAGEMENT_GROUPS_BY_ID: ReadonlyMap<string, ManagementGroup> = new Map(
  MANAGEMENT_GROUPS.map((group) => [group.id, group]),
);

export function getManagementGroupById(groupId: string): ManagementGroup | undefined {
  return MANAGEMENT_GROUPS_BY_ID.get(groupId);
}

// ------------------------------------------------------------------- Awards

/**
 * §5 Awards inventory. `title` is the cleaned historical source label
 * (snapshot-preview descriptive prose). Award year, issuer (including
 * presenter/place wording in the source), and recipient are separate
 * unresolved fields for EVERY record — no year, issuer name, or
 * recipient is reproduced as a value here. Historical names/titles are
 * kept as captured (not modernised); only definite spelling/spacing/
 * punctuation repairs were applied (logged in work-status/ST-006.md).
 *
 * `photo`/`caption` exist only where §5 shows an award photo/caption in
 * the source vicinity. Image-to-caption pairing in the captured markdown
 * is NOT confirmed (see DATA-COMPANY-AWARDS-PHOTO-CAPTIONS); the planned
 * photo asset IDs follow source image order and are for Agent M to
 * reconcile against the actual images. No photo identity is asserted.
 */
export interface AwardRecord {
  id: string;
  title: EvidenceField<string>;
  year: EvidenceField<string>;
  issuer: EvidenceField<string>;
  recipient: EvidenceField<string>;
  /** Only where the source states a consecutive-years duration claim. */
  duration?: EvidenceField<string>;
  photo?: EvidenceField<string>;
  caption?: EvidenceField<string>;
  plannedPhotoAssetId?: string;
  sourceRefs: readonly SourceRef[];
}

function awardYearIssuerRecipient(): {
  year: EvidenceField<string>;
  issuer: EvidenceField<string>;
  recipient: EvidenceField<string>;
} {
  return {
    year: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardYearsIssuers, [AWARDS_REF]),
    issuer: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardYearsIssuers, [AWARDS_REF]),
    recipient: unresolved(
      "needs-confirmation",
      COMPANY_ISSUE_IDS.awardYearsIssuers,
      [AWARDS_REF],
    ),
  };
}

function awardPhoto(plannedPhotoAssetId: string): {
  photo: EvidenceField<string>;
  caption: EvidenceField<string>;
  plannedPhotoAssetId: string;
} {
  return {
    photo: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardPhotoCaptions, [
      AWARDS_REF,
    ]),
    caption: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardPhotoCaptions, [
      AWARDS_REF,
    ]),
    plannedPhotoAssetId,
  };
}

export const AWARDS: readonly AwardRecord[] = [
  {
    id: "award-best-regional-distributor-reseller",
    title: sourced("Best Regional Distributor/Reseller award", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    duration: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardYearsIssuers, [
      AWARDS_REF,
    ]),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-best-cfs-custodian",
    title: sourced("Best CFS Custodian Award", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-top-cfs-of-the-year",
    title: sourced("Top CFS of the Year award", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-maritime-and-logistics",
    title: sourced("Maritime and Logistics Award", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-top-cfs-exim-achievement",
    title: sourced("Top CFS — EXIM Achievement Award", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-lifetime-achievement",
    title: sourced("Lifetime Achievement Award", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-best-logistics-player",
    title: sourced("Best Logistics Player", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-south-east-cargo-logistics",
    title: sourced("7th South East Cargo & Logistics Awards", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-corporate-social-responsibility",
    title: sourced("Corporate Social Responsibility Award of the Year", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    ...awardPhoto("asset-company-award-photo-01"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-best-inland-container-depot",
    title: sourced("Best Inland Container Depot of the Year", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    ...awardPhoto("asset-company-award-photo-02"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-exim-award-caption",
    title: sourced("EXIM Award", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    ...awardPhoto("asset-company-award-photo-04"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-shield-photo",
    // Source caption describes a shield, not a confirmed award name.
    title: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardPhotoCaptions, [
      AWARDS_REF,
    ]),
    ...awardYearIssuerRecipient(),
    ...awardPhoto("asset-company-award-photo-05"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-chairman-award-caption",
    title: sourced("Chairman Award", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    ...awardPhoto("asset-company-award-photo-06"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-sattva-cfs-specific-1",
    title: sourced("Sattva-CFS Specific Award", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    ...awardPhoto("asset-company-award-photo-07"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-sattva-cfs-specific-2",
    title: sourced("Sattva-CFS Specific Award", [AWARDS_REF]),
    ...awardYearIssuerRecipient(),
    ...awardPhoto("asset-company-award-photo-08"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-photo-unnamed-1",
    // Award photo in the source with no adjacent award-name caption.
    title: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardPhotoCaptions, [
      AWARDS_REF,
    ]),
    ...awardYearIssuerRecipient(),
    ...awardPhoto("asset-company-award-photo-03"),
    sourceRefs: [AWARDS_REF],
  },
];

export const AWARDS_BY_ID: ReadonlyMap<string, AwardRecord> = new Map(
  AWARDS.map((award) => [award.id, award]),
);

export function getAwardById(awardId: string): AwardRecord | undefined {
  return AWARDS_BY_ID.get(awardId);
}

// --------------------------------------------------------- Corporate Office

/**
 * §10 Corporate Office. Overview is sourced descriptive prose.
 * Leadership entries keep source ORDER and display names as sourced
 * snapshot-preview labels; each entry's current role/title is
 * unresolved, and direct contact details are WITHHELD — this module
 * deliberately contains no phone numbers and no email addresses.
 * Approved public enquiry channels are owned by Agent G (global) and
 * Agent J (contact journey), not duplicated here.
 */
export interface CorporateOfficeLeadershipEntry {
  id: string;
  displayName: EvidenceField<string>;
  role: EvidenceField<string>;
  contact: EvidenceField<string>;
  sourceRefs: readonly SourceRef[];
}

export interface CorporateOfficeRecord {
  id: "company-corporate-office";
  heading: EvidenceField<string>;
  overview: EvidenceField<string>;
  leadership: readonly CorporateOfficeLeadershipEntry[];
  sourceRefs: readonly SourceRef[];
}

function corporateEntry(id: string, displayName: string): CorporateOfficeLeadershipEntry {
  return {
    id,
    displayName: sourced(displayName, [CORPORATE_OFFICE_REF]),
    role: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.currentRoles, [
      CORPORATE_OFFICE_REF,
    ]),
    contact: unresolved("withheld", COMPANY_ISSUE_IDS.corporateContact, [
      CORPORATE_OFFICE_REF,
    ]),
    sourceRefs: [CORPORATE_OFFICE_REF],
  };
}

export const CORPORATE_OFFICE: CorporateOfficeRecord = {
  id: "company-corporate-office",
  heading: sourced("Corporate Office", [CORPORATE_OFFICE_REF]),
  overview: sourced(
    "Located in Chennai, Sattva's Corporate Office serves as the nerve center for strategic leadership, planning, and governance across our nationwide logistics operations. We champion operational excellence, sustainability, and compliance through robust processes, dedicated leadership, and cutting-edge technology. Our mission is to deliver seamless, end-to-end supply chain solutions tailored to every customer's needs, while upholding the highest standards of safety, security, and environmental responsibility.",
    [CORPORATE_OFFICE_REF],
  ),
  leadership: [
    corporateEntry("corp-leadership-dhandapani", "Mr. R. Dhandapani"),
    corporateEntry("corp-leadership-mani", "Mr. N.S. Mani"),
    corporateEntry("corp-leadership-venkatapathy", "Mr. P. H. Venkatapathy"),
    corporateEntry("corp-leadership-sujith-george-k", "Mr. Sujith George K"),
  ],
  sourceRefs: [CORPORATE_OFFICE_REF],
};

// ------------------------------------------------- planned asset ID handoff

/**
 * Every planned AssetRecord ID referenced by this module, for Agent M
 * (registry owner, ST-010) and Agent F to reconcile. These are ID
 * strings ONLY: no local file paths are asserted, no asset is claimed
 * available/authorised, and no photo identity or caption pairing is
 * claimed. Award photo IDs 01–08 follow the source §5 image order and
 * each is referenced by exactly one record; the image-to-caption
 * pairing itself is unconfirmed (see awardPhotoCaptions issue) — M/F
 * must resolve the pairing against the actual source images, not
 * assume it.
 */
export const PLANNED_COMPANY_ASSET_IDS: readonly string[] = [
  "asset-company-philosophy-image",
  "asset-company-portrait-s-santhanam",
  "asset-company-portrait-s-narasimhan",
  "asset-company-portrait-s-padmanabhan",
  "asset-company-portrait-sudarshan-chary",
  "asset-company-portrait-r-s-govindhen",
  "asset-company-portrait-t-s-r-govindarajalu",
  "asset-company-portrait-usha-narasimhan",
  "asset-company-award-photo-01",
  "asset-company-award-photo-02",
  "asset-company-award-photo-03",
  "asset-company-award-photo-04",
  "asset-company-award-photo-05",
  "asset-company-award-photo-06",
  "asset-company-award-photo-07",
  "asset-company-award-photo-08",
];
