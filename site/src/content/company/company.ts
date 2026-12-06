/**
 * ST-006 (Agent C) — Company/about content records (contract v1).
 *
 * Source: sattva-website-content.md §§2–5 (Philosophy, Founder, Management,
 * Awards) and §10 (Corporate Office). Stories: ST-006; final-audit copy
 * decisions ACT-017/018/028 (see work-status/ST-006.md for the full
 * section-to-record ledger and every copy repair).
 *
 * USER DECISION 2026-12-05 — "Show all existing data as-is" (recorded in
 * work-status/ST-006.md, conversion appendix): unresolved company fields
 * whose values the captured source actually states are converted here to
 * `sourced` + publication "snapshot-preview", transcribed from the captured
 * source. This overrides the earlier confirm-first display for this
 * preview only; it is not an approval. Fields the source does not state
 * stay unresolved markers (absent ≠ withheld) — see the absent-in-source
 * list in work-status/ST-006.md. Asset fields (Philosophy image, portraits,
 * award photos) stay unresolved here; M2 owns the image files.
 *
 * Evidence discipline (stories §3/§4 parent groups DATA-COMPANY-PEOPLE and
 * DATA-COMPANY-AWARDS, split into child issues in ./issues.ts):
 *  - Values below are captured-source material, NOT newly verified
 *    business fact; snapshot framing is handled by the pages.
 *  - Unresolved fields carry NO value: no invented, chosen, or copied-through
 *    fallback. The specific reason each remaining marker stays is listed
 *    in work-status/ST-006.md.
 *  - Direct Corporate Office contact values from §10 are shown as sourced
 *    snapshot-preview per the 2026-12-05 user decision (published data).
 *  - Photos are referenced ONLY by planned AssetRecord ID strings
 *    (Agent M owns the asset registry and authorised local files). A
 *    planned ID asserts no file path, no image-to-caption pairing, and
 *    no person identity in a photo. See PLANNED_COMPANY_ASSET_IDS.
 *  - Award `caption` text is converted only where the captured caption
 *    unambiguously pairs with its provisional photo under the D-log
 *    pairing (caption immediately after a single image); the pairing
 *    itself stays provisional and the `photo` field stays unresolved.
 *  - The source's "As above" for the Agro Processing listing of
 *    Mr. S. Padmanabhan is replaced by the single shared person record
 *    (personId "s-padmanabhan") referenced from both management groups.
 *
 * ST-014 (Agent C, later wave) imports the records exported below; it
 * renders sourced fields via EvidenceText and unresolved fields via
 * MissingData at the field position.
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
 * Field discipline (after the 2026-12-05 show-as-is conversion):
 *  - `displayName`, general biography prose, and every role / credential /
 *    institution / membership / age / residency / experience value the
 *    source actually states are sourced snapshot-preview, transcribed as
 *    captured (historical names/titles not modernised; repairs R-01–16
 *    stand, plus spacing-only R-17/R-18 logged in work-status/ST-006.md).
 *  - Already-sourced trimmed biographies are kept unchanged (repairs stand);
 *    the specifics trimmed from them now live in their own converted
 *    fields, so no stated value is lost.
 *  - `credentials`, `institutions`, `memberships` are single `string`
 *    fields with captured list items joined by "; " (ST-014 renders these
 *    via EvidenceText, which renders textual values only; `biography`
 *    stays `string[]`, mapped paragraph-by-paragraph by PersonSection).
 *  - `portrait` is unresolved for everyone; `plannedPortraitAssetId`
 *    is a planned AssetRecord ID string for Agent M to reconcile.
 */
export interface PersonRecord {
  id: string;
  displayName: EvidenceField<string>;
  role: EvidenceField<string>;
  biography: EvidenceField<string[]>;
  credentials?: EvidenceField<string>;
  experienceHistory?: EvidenceField<string>;
  institutions?: EvidenceField<string>;
  memberships?: EvidenceField<string>;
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
    // Source: "Mr. S.Santhanam, MD, … functions as the Chairman of the Group."
    role: sourced("MD, Chairman of the Group", [FOUNDER_REF]),
    biography: sourced(
      [
        "A doyen in the field of transportation and logistics, he is well-known and respected in industrial circles and has travelled extensively abroad, representing Indian organisations to interact with shipping fraternities, importers and exporters.",
        "The success of Sattva Business Group is in essence a reflection of the drive and diligence that he invested. With his own acumen, fueled by the ambition of heralding a new chapter in the service-oriented industry, he engraved the principle that we follow, as a company: Quality of service can never be compromised.",
      ],
      [FOUNDER_REF],
    ),
    // Source: "with over five decades of experience".
    experienceHistory: sourced("over five decades of experience", [FOUNDER_REF]),
    // Source "Positions Held" list (lines 355–359), items joined by "; ".
    memberships: sourced(
      "President of Trailer Owners Association Madras; Vice President of the Madras Port Stevedores Association; Chairman of the Customs Sub Committee; President of Tamil Chamber of Commerce; Chairman of the Consultative Committee of City Chamber of Commerce",
      [FOUNDER_REF],
    ),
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
    // Source heading: "Mr S.Narasimhan, Vice Chairman".
    role: sourced("Vice Chairman", [MANAGEMENT_LOGISTICS_REF]),
    biography: sourced(
      [
        "He has international experience in operations, marketing and senior management in the petrochemical, automobile and IT industries, and ventured into his own business based out of Chennai.",
      ],
      [MANAGEMENT_LOGISTICS_REF],
    ),
    // Spacing-only repair R-17: source "mastersin" -> "masters in".
    credentials: sourced(
      "Masters degree in Business administration and a second masters in Electronics from Madras University",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    experienceHistory: sourced(
      "30 years in operations, marketing and senior management in Petrochemical, Automobile and IT industries; lived and worked in Middle East for more than 7 years in the IT services sector with DEC, IBM/Wang and Microsoft; came back to India in 1993 to venture into his own business based out of Chennai",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    // University (Logistics bio) + employers named in the Logistics bio
    // and in the IT Services paragraph, in source order, joined by "; ".
    institutions: sourced(
      "Madras University; DEC; IBM/Wang; Microsoft; SPIC Petrochemicals India; Digital India; Digital Middle east; IBM; Wang; Microsoft Bahrain",
      [MANAGEMENT_LOGISTICS_REF, MANAGEMENT_IT_REF],
    ),
    // Spacing-only repair R-18: source "Asian_Srilanka" -> "Asian Srilanka".
    // Other captured spellings ("Execute committee", "Charmen", "Reginal",
    // "reginal") are transcribed as captured and not corrected (R-08 stands).
    memberships: sourced(
      "active member of various trade bodies; Execute committee member of Indo Australian Chamber; Vice President Andhra chamber of commerce; President Indo Asian Srilanka Chamber of commerce; Past Charmen of CII Pondicherry; Reginal committee member of CII southern reginal council",
      [MANAGEMENT_LOGISTICS_REF],
    ),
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
    // Source heading: "Mr. S. Padmanabhan, Director".
    role: sourced("Director", [MANAGEMENT_LOGISTICS_REF, MANAGEMENT_AGRO_REF]),
    biography: sourced(
      [
        "He leads various companies of Sattva Business Group in the core segments of Logistics, Warehousing, Infrastructure Development and Agro Processing. He specialized in Management and Strategic Planning of various logistic activities and has been deeply involved in planning, implementation, establishing management systems and control, project evaluation, feasibility study of market demand, profitability of new products, and product mix. He has industrial experience in manufacturing, covering pharmaceuticals and battery manufacturing, and has served in a senior managerial position.",
      ],
      [MANAGEMENT_LOGISTICS_REF],
    ),
    credentials: sourced(
      "member of Institute of Chartered Accountant of India; Member of Institute of Cost accountant of India",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    memberships: sourced(
      "actively involved in various trade bodies including South India Chamber of Commerce, Madras Chamber, Tamil chamber of commerce; Treasurer of National association of Container Freight Stations (NACFS)",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    portrait: unresolved("missing", COMPANY_ISSUE_IDS.portraits, [MANAGEMENT_LOGISTICS_REF]),
    plannedPortraitAssetId: "asset-company-portrait-s-padmanabhan",
    managementGroupIds: ["management-logistics", "management-agro-processing"],
    sourceRefs: [MANAGEMENT_LOGISTICS_REF, MANAGEMENT_AGRO_REF],
  },
  {
    id: "sudarshan-chary",
    displayName: sourced("Mr Sudarshan Chary", [MANAGEMENT_LOGISTICS_REF]),
    // Source states partner/Director offices (lines 394, 396); no heading title.
    role: sourced(
      "partner in Padmanabh Packaging; Director in Padmalaya Pulp Packs Pvt Ltd; Director in Sattva CFS and Logistics Private Limited; Director in Visakha CFS & Logistics Private Limited",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    // Full captured biography paragraphs (lines 392–400), transcribed as
    // captured — including the first-person pronoun in the residency
    // paragraph, which is preserved verbatim (see residencyHistory note).
    biography: sourced(
      [
        "Masters in Business Administration from Latrobe University, Melbourne. Post graduate diploma in Family Managed Business from SP Jain Institute of Management and Research, Mumbai.",
        "He had been associated with our Family business for over 16 years and partner in Padmanabh Packaging that is into manufacturing of Corrugated boxes. Director in Padmalaya Pulp Packs Pvt Ltd, Paper molded Egg trays are manufactured.",
        "He is Director in Sattva CFS and Logistics Private Limited and Visakha CFS & Logistics Private Limited, where we operate Container Freight Stations and Inland container depots, 4 PL Logistics.",
        "He is currently the Secretary of Association of Corrugated Case of Telangana and Managing Committee member of the Federation of Corrugated Box Manufacturers of India.",
        "He received Permanent residency of Australia in 2004, as soon as he completed my Master that was valid until 2009. During that period, He had decided to join the Family Business and hence got back to India.",
      ],
      [MANAGEMENT_LOGISTICS_REF],
    ),
    credentials: sourced(
      "Masters in Business Administration from Latrobe University, Melbourne; Post graduate diploma in Family Managed Business from SP Jain Institute of Management and Research, Mumbai",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    experienceHistory: sourced(
      "associated with our Family business for over 16 years",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    // Universities + legal company names named in lines 392–396.
    institutions: sourced(
      "Latrobe University, Melbourne; SP Jain Institute of Management and Research, Mumbai; Padmanabh Packaging; Padmalaya Pulp Packs Pvt Ltd; Sattva CFS and Logistics Private Limited; Visakha CFS & Logistics Private Limited",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    memberships: sourced(
      "Secretary of Association of Corrugated Case of Telangana; Managing Committee member of the Federation of Corrugated Box Manufacturers of India",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    // Transcribed as captured, pronoun slip included ("my Master").
    residencyHistory: sourced(
      "He received Permanent residency of Australia in 2004, as soon as he completed my Master that was valid until 2009. During that period, He had decided to join the Family Business and hence got back to India.",
      [MANAGEMENT_LOGISTICS_REF],
    ),
    portrait: unresolved("missing", COMPANY_ISSUE_IDS.portraits, [MANAGEMENT_LOGISTICS_REF]),
    plannedPortraitAssetId: "asset-company-portrait-sudarshan-chary",
    managementGroupIds: ["management-logistics"],
    sourceRefs: [MANAGEMENT_LOGISTICS_REF],
  },
  {
    id: "r-s-govindhen",
    displayName: sourced("Mr. R.S. Govindhen", [MANAGEMENT_AGRO_REF]),
    // Source line 412 opens "Director – …".
    role: sourced("Director", [MANAGEMENT_AGRO_REF]),
    biography: sourced(
      [
        "He has experience in running a service-oriented business, a cashew processing unit and cashew kernel domestic marketing.",
      ],
      [MANAGEMENT_AGRO_REF],
    ),
    // Source heading abbreviations: "49 yrs. B.C.S., C.A. (Inter)".
    credentials: sourced("B.C.S., C.A. (Inter)", [MANAGEMENT_AGRO_REF]),
    experienceHistory: sourced(
      "Over a decade of experience in successfully running service oriented business, Cashew Processing unit and Cashew kernels domestic marketing",
      [MANAGEMENT_AGRO_REF],
    ),
    // Source heading age, transcribed as captured (undated).
    age: sourced("49 yrs", [MANAGEMENT_AGRO_REF]),
    portrait: unresolved("missing", COMPANY_ISSUE_IDS.portraits, [MANAGEMENT_AGRO_REF]),
    plannedPortraitAssetId: "asset-company-portrait-r-s-govindhen",
    managementGroupIds: ["management-agro-processing"],
    sourceRefs: [MANAGEMENT_AGRO_REF],
  },
  {
    id: "t-s-r-govindarajalu",
    displayName: sourced("Mr. T.S.R. Govindarajalu", [MANAGEMENT_AGRO_REF]),
    // Source line 416 opens "Director – …".
    role: sourced("Director", [MANAGEMENT_AGRO_REF]),
    biography: sourced(
      [
        "He has experience as an entrepreneur in operating cashew processing units and in cashew kernel domestic and export marketing. He visited several foreign countries as a delegate.",
      ],
      [MANAGEMENT_AGRO_REF],
    ),
    experienceHistory: sourced(
      "Over four decades of entrepreneurial experience in operating cashew processing units, cashew kernel domestic and export marketing",
      [MANAGEMENT_AGRO_REF],
    ),
    memberships: sourced(
      "Held senior cashew industry association office bearer positions",
      [MANAGEMENT_AGRO_REF],
    ),
    // Source heading age, transcribed as captured (undated).
    age: sourced("69 yrs", [MANAGEMENT_AGRO_REF]),
    portrait: unresolved("missing", COMPANY_ISSUE_IDS.portraits, [MANAGEMENT_AGRO_REF]),
    plannedPortraitAssetId: "asset-company-portrait-t-s-r-govindarajalu",
    managementGroupIds: ["management-agro-processing"],
    sourceRefs: [MANAGEMENT_AGRO_REF],
  },
  {
    id: "usha-narasimhan",
    displayName: sourced("Mrs Usha Narasimhan", [MANAGEMENT_IT_REF]),
    // Source: "…who is the co-promoter of the IT company since its inception."
    role: sourced("co-promoter of the IT company since its inception", [
      MANAGEMENT_IT_REF,
    ]),
    biography: sourced(
      [
        "The division is managed by Mrs Usha Narasimhan who is the co-promoter of the IT company since its inception.",
      ],
      [MANAGEMENT_IT_REF],
    ),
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
   * IT Services only: source promoter/manager history paragraph
   * (line 420), now sourced snapshot-preview per the 2026-12-05 decision.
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
    // Source line 420, transcribed as captured (employer names, the
    // "more than 15 years" claim and the 1993 distributorship included).
    promoterHistory: sourced(
      "The IT services division is promoted by Mr Narasimhan, who has more than 15 years of IT implementation experience and worked in leading organizations, SPIC Petrochemicals India, Digital India, Digital Middle east, IBM, Wang and Microsoft Bahrain before returning to India and started with first Compaq USA distributorship in India way back in year 1993.",
      [MANAGEMENT_IT_REF],
    ),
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
 * (snapshot-preview descriptive prose). Year, issuer and recipient are
 * sourced snapshot-preview ONLY where the source bullet/caption actually
 * states them (or, for the Chairman Award caption, readably implies the
 * 2016 year from "-2-2016"); where the source states none, the field
 * stays an unresolved marker — absent ≠ withheld. A recipient is
 * converted only where a named person/entity is stated; a bare pronoun
 * ("us") or a generic title does not convert. Historical names/titles are
 * kept as captured (not modernised); repairs R-01–16 stand.
 *
 * `photo` stays unresolved for every photo record (M2 owns image files).
 * `caption` is sourced with the caption text as captured ONLY where the
 * caption unambiguously pairs with its provisional photo under the D-log
 * pairing (caption immediately after a single image: CSR, Best ICD,
 * shield, Chairman Award, Sattva-CFS Specific ×2). The EXIM caption
 * (two photos precede it) and the unnamed photo (no caption) keep
 * unresolved captions; the pairing note in work-status/ST-006.md stands.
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

/** One award year/issuer/recipient slot: sourced if stated, else marker. */
function awardSlot(value: string | undefined): EvidenceField<string> {
  return value !== undefined
    ? sourced(value, [AWARDS_REF])
    : unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardYearsIssuers, [AWARDS_REF]);
}

function awardYearIssuerRecipient(spec: {
  year?: string;
  issuer?: string;
  recipient?: string;
}): {
  year: EvidenceField<string>;
  issuer: EvidenceField<string>;
  recipient: EvidenceField<string>;
} {
  return {
    year: awardSlot(spec.year),
    issuer: awardSlot(spec.issuer),
    recipient: awardSlot(spec.recipient),
  };
}

function awardPhoto(
  plannedPhotoAssetId: string,
  caption?: string,
): {
  photo: EvidenceField<string>;
  caption: EvidenceField<string>;
  plannedPhotoAssetId: string;
} {
  return {
    photo: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardPhotoCaptions, [
      AWARDS_REF,
    ]),
    caption:
      caption !== undefined
        ? sourced(caption, [AWARDS_REF])
        : unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardPhotoCaptions, [
            AWARDS_REF,
          ]),
    plannedPhotoAssetId,
  };
}

export const AWARDS: readonly AwardRecord[] = [
  {
    id: "award-best-regional-distributor-reseller",
    title: sourced("Best Regional Distributor/Reseller award", [AWARDS_REF]),
    // Source line 433 states duration + issuer ("by Compaq Computers
    // services"); it states no year and names no recipient.
    ...awardYearIssuerRecipient({ issuer: "Compaq Computers services" }),
    duration: sourced("10 consecutive years", [AWARDS_REF]),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-best-cfs-custodian",
    title: sourced("Best CFS Custodian Award", [AWARDS_REF]),
    // Source line 434: "Presented to us by the Customs Division" —
    // issuer stated; year absent; recipient is a bare pronoun, not converted.
    ...awardYearIssuerRecipient({ issuer: "Customs Division" }),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-top-cfs-of-the-year",
    title: sourced("Top CFS of the Year award", [AWARDS_REF]),
    // Source line 435: "award from DP World" — issuer stated; year/recipient absent.
    ...awardYearIssuerRecipient({ issuer: "DP World" }),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-maritime-and-logistics",
    title: sourced("Maritime and Logistics Award", [AWARDS_REF]),
    // Source line 436: "Award 2008 -, handed over by the Chairman".
    ...awardYearIssuerRecipient({ year: "2008", issuer: "the Chairman" }),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-top-cfs-exim-achievement",
    title: sourced("Top CFS — EXIM Achievement Award", [AWARDS_REF]),
    // Source line 437: "Top CFS 2011 -, EXIM Achievement Award presented
    // by the TAMIL CHAMBER OF COMMERCE" (caps as captured).
    ...awardYearIssuerRecipient({
      year: "2011",
      issuer: "TAMIL CHAMBER OF COMMERCE",
    }),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-lifetime-achievement",
    title: sourced("Lifetime Achievement Award", [AWARDS_REF]),
    // Source line 438: "presented to our Chairman Mr. S. Santhanam-,
    // presented by the Chairman" — recipient + issuer generic stated.
    ...awardYearIssuerRecipient({
      issuer: "the Chairman",
      recipient: "our Chairman Mr. S. Santhanam",
    }),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-best-logistics-player",
    title: sourced("Best Logistics Player", [AWARDS_REF]),
    // Source line 439 first half: "Best Logistics player 2012 presented
    // by Mr.N.Rangasamy" (spacing repair as in R-14).
    ...awardYearIssuerRecipient({ year: "2012", issuer: "Mr. N. Rangasamy" }),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-south-east-cargo-logistics",
    title: sourced("7th South East Cargo & Logistics Awards", [AWARDS_REF]),
    // Source line 439 second half: "…Awards 2015 presented at Chennai" —
    // year stated; Chennai is a place, not an issuer; recipient absent.
    ...awardYearIssuerRecipient({ year: "2015" }),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-corporate-social-responsibility",
    title: sourced("Corporate Social Responsibility Award of the Year", [AWARDS_REF]),
    // Caption line 443: "Corporate Social Responsibility Award of the
    // year 2012 - SATTVA GROUP" — year + named recipient stated.
    ...awardYearIssuerRecipient({ year: "2012", recipient: "SATTVA GROUP" }),
    ...awardPhoto(
      "asset-company-award-photo-01",
      "Corporate Social Responsibility Award of the year 2012 - SATTVA GROUP",
    ),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-best-inland-container-depot",
    title: sourced("Best Inland Container Depot of the Year", [AWARDS_REF]),
    // Caption line 447: "Best Inland Container Depot of the year 2012 -
    // SATTVA LOGISTICS GROUP" — year + named recipient stated.
    ...awardYearIssuerRecipient({ year: "2012", recipient: "SATTVA LOGISTICS GROUP" }),
    ...awardPhoto(
      "asset-company-award-photo-02",
      "Best Inland Container Depot of the year 2012 - SATTVA LOGISTICS GROUP",
    ),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-exim-award-caption",
    title: sourced("EXIM Award", [AWARDS_REF]),
    // Caption line 453: "2015 Exim awared" [sic] (R-15 stands: year to
    // the year field, title cleaned). Year stated; issuer/recipient absent.
    // Caption stays unresolved: two photos (awards6, awards7) precede
    // this caption, so the pairing is ambiguous (see pairing note).
    ...awardYearIssuerRecipient({ year: "2015" }),
    ...awardPhoto("asset-company-award-photo-04"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-shield-photo",
    // Source caption describes a shield, not a confirmed award name —
    // title stays unresolved; the caption text itself is now sourced.
    title: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardPhotoCaptions, [
      AWARDS_REF,
    ]),
    // Caption line 457 states no year, issuer or recipient.
    ...awardYearIssuerRecipient({}),
    ...awardPhoto("asset-company-award-photo-05", "Award shield 1"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-chairman-award-caption",
    title: sourced("Chairman Award", [AWARDS_REF]),
    // Caption line 461: "Chairman Award recd from Nirmala
    // Sitharaman-ministry of shipping -2-2016" — issuer as captured;
    // year 2016 readably implied by the trailing "-2-2016"; no named
    // recipient stated ("Chairman" is a generic title).
    ...awardYearIssuerRecipient({
      year: "2016",
      issuer: "Nirmala Sitharaman-ministry of shipping",
    }),
    ...awardPhoto(
      "asset-company-award-photo-06",
      "Chairman Award recd from Nirmala Sitharaman-ministry of shipping -2-2016",
    ),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-sattva-cfs-specific-1",
    title: sourced("Sattva-CFS Specific Award", [AWARDS_REF]),
    // Caption line 465: "Sattva-CFS Specific Award 2015" — year stated only.
    ...awardYearIssuerRecipient({ year: "2015" }),
    ...awardPhoto("asset-company-award-photo-07", "Sattva-CFS Specific Award 2015"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-sattva-cfs-specific-2",
    title: sourced("Sattva-CFS Specific Award", [AWARDS_REF]),
    // Caption line 469: "Sattva-CFS Specific Award 2014" — year stated only.
    ...awardYearIssuerRecipient({ year: "2014" }),
    ...awardPhoto("asset-company-award-photo-08", "Sattva-CFS Specific Award 2014"),
    sourceRefs: [AWARDS_REF],
  },
  {
    id: "award-photo-unnamed-1",
    // Award photo in the source with no adjacent award-name caption —
    // title, year, issuer, recipient and caption all stay unresolved
    // (absent in source, not withheld).
    title: unresolved("needs-confirmation", COMPANY_ISSUE_IDS.awardPhotoCaptions, [
      AWARDS_REF,
    ]),
    ...awardYearIssuerRecipient({}),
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
 * snapshot-preview labels; roles and direct contact values are now
 * sourced snapshot-preview transcribed exactly from §10 (lines 995–1001)
 * per the 2026-12-05 user show-as-is decision (published data).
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

function corporateEntry(
  id: string,
  displayName: string,
  role: string,
  contact: string,
): CorporateOfficeLeadershipEntry {
  return {
    id,
    displayName: sourced(displayName, [CORPORATE_OFFICE_REF]),
    role: sourced(role, [CORPORATE_OFFICE_REF]),
    contact: sourced(contact, [CORPORATE_OFFICE_REF]),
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
    // §10 line 995: "CEO — Mr. R. Dhandapani — Cell - +91 98400 35655 — Email: …"
    corporateEntry(
      "corp-leadership-dhandapani",
      "Mr. R. Dhandapani",
      "CEO",
      "Cell - +91 98400 35655 — Email: dhandapani@sattva.in",
    ),
    // §10 line 997: "COO — Mr. N.S. Mani — Cell – +91 99400 55002 — Email: …"
    // (en dash after "Cell" as captured).
    corporateEntry(
      "corp-leadership-mani",
      "Mr. N.S. Mani",
      "COO",
      "Cell – +91 99400 55002 — Email: mani@sattva.in",
    ),
    // §10 line 999: "President — Mr. P. H. Venkatapathy — Cell - +9197910 20091 — Email: …"
    corporateEntry(
      "corp-leadership-venkatapathy",
      "Mr. P. H. Venkatapathy",
      "President",
      "Cell - +9197910 20091 — Email: pathy@sattva.in",
    ),
    // §10 line 1001: "General Manager (Sales) — Mr. Sujith George. K — Cell - + 91 7845719536 — Email: …"
    corporateEntry(
      "corp-leadership-sujith-george-k",
      "Mr. Sujith George K",
      "General Manager (Sales)",
      "Cell - + 91 7845719536 — Email: gmbd@sattva.in",
    ),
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
 * pairing itself is provisional (see awardPhotoCaptions issue) — M/F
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
