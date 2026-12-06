/**
 * ST-006 (Agent C) — Company-domain DataIssue records (contract v1).
 *
 * Child issues split from the stories.md §4 parent groups
 * DATA-COMPANY-PEOPLE and DATA-COMPANY-AWARDS (retained as references in
 * each requestedInfo; the parents are group headings in stories.md, not
 * separate DataIssue records, so no orphan/group-only issue exists).
 * Every issue below is referenced by at least one unresolved
 * EvidenceField in ./company.ts whose fieldPath is listed here, and
 * every unresolved company field references exactly one issue here.
 *
 * Public safety: labels and requestedInfo contain NO withheld values,
 * NO personal phone numbers or email addresses, and NO named assignees —
 * `requestedReviewerRole` is a ROLE only, per contract v1. Specific
 * source assertions behind these markers stay in the restricted source
 * document / work-status/ST-006.md, never in this deployable module.
 *
 * USER DECISION 2026-12-05 (show-as-is conversion, work-status/ST-006.md
 * appendix): fields the captured source states were converted in
 * ./company.ts to sourced snapshot-preview, so several issues below now
 * have NO remaining unresolved field referencing them and will read as
 * coverage orphans under validateIssueCoverage (CURRENT-ROLES,
 * BIOGRAPHIES, INSTITUTIONS, CREDENTIAL-DATES, AGES, RESIDENCY,
 * CORPORATE-CONTACT). This agent keeps every issue registered as a
 * tracker (none deleted, fieldPaths unchanged); coordinator/R owns the
 * resolved/exclusion disposition for those 7. Issues still referenced
 * by remaining markers: PORTRAITS, AWARDS-YEARS-ISSUERS,
 * AWARDS-PHOTO-CAPTIONS, PHILOSOPHY-IMAGE.
 */
import type { DataIssue } from "../../contracts/data-issue";
import type { SourceRef } from "../../contracts/source-ref";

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

const MANAGEMENT_REF: SourceRef = {
  document: SOURCE_DOCUMENT,
  section: "§4 Management",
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

/** Child issue IDs — single source of truth, imported by ./company.ts. */
export const COMPANY_ISSUE_IDS = {
  currentRoles: "DATA-COMPANY-PEOPLE-CURRENT-ROLES",
  biographies: "DATA-COMPANY-PEOPLE-BIOGRAPHIES",
  portraits: "DATA-COMPANY-PEOPLE-PORTRAITS",
  institutions: "DATA-COMPANY-PEOPLE-INSTITUTIONS",
  credentialDates: "DATA-COMPANY-PEOPLE-CREDENTIAL-DATES",
  ages: "DATA-COMPANY-PEOPLE-AGES",
  residency: "DATA-COMPANY-PEOPLE-RESIDENCY",
  awardYearsIssuers: "DATA-COMPANY-AWARDS-YEARS-ISSUERS",
  awardPhotoCaptions: "DATA-COMPANY-AWARDS-PHOTO-CAPTIONS",
  corporateContact: "DATA-COMPANY-CORPORATE-CONTACT",
  philosophyImage: "DATA-COMPANY-PHILOSOPHY-IMAGE",
} as const;

// Record IDs mirrored from ./company.ts (implementation IDs, not facts).
const PEOPLE_IDS = [
  "s-santhanam",
  "s-narasimhan",
  "s-padmanabhan",
  "sudarshan-chary",
  "r-s-govindhen",
  "t-s-r-govindarajalu",
  "usha-narasimhan",
] as const;

const CORPORATE_LEADERSHIP_IDS = [
  "corp-leadership-dhandapani",
  "corp-leadership-mani",
  "corp-leadership-venkatapathy",
  "corp-leadership-sujith-george-k",
] as const;

const AWARD_IDS = [
  "award-best-regional-distributor-reseller",
  "award-best-cfs-custodian",
  "award-top-cfs-of-the-year",
  "award-maritime-and-logistics",
  "award-top-cfs-exim-achievement",
  "award-lifetime-achievement",
  "award-best-logistics-player",
  "award-south-east-cargo-logistics",
  "award-corporate-social-responsibility",
  "award-best-inland-container-depot",
  "award-exim-award-caption",
  "award-shield-photo",
  "award-chairman-award-caption",
  "award-sattva-cfs-specific-1",
  "award-sattva-cfs-specific-2",
  "award-photo-unnamed-1",
] as const;

/** Awards whose records carry photo/caption fields in ./company.ts. */
const AWARD_PHOTO_IDS = [
  "award-corporate-social-responsibility",
  "award-best-inland-container-depot",
  "award-exim-award-caption",
  "award-shield-photo",
  "award-chairman-award-caption",
  "award-sattva-cfs-specific-1",
  "award-sattva-cfs-specific-2",
  "award-photo-unnamed-1",
] as const;

export const issues: DataIssue[] = [
  {
    id: "DATA-COMPANY-PEOPLE-CURRENT-ROLES",
    label: "current role, title, position or membership office",
    fieldPaths: [
      "company.people.s-santhanam.role",
      "company.people.s-santhanam.memberships",
      "company.people.s-narasimhan.role",
      "company.people.s-narasimhan.memberships",
      "company.people.s-padmanabhan.role",
      "company.people.s-padmanabhan.memberships",
      "company.people.sudarshan-chary.role",
      "company.people.sudarshan-chary.memberships",
      "company.people.r-s-govindhen.role",
      "company.people.t-s-r-govindarajalu.role",
      "company.people.t-s-r-govindarajalu.memberships",
      "company.people.usha-narasimhan.role",
      ...CORPORATE_LEADERSHIP_IDS.map(
        (id) => `company.corporateOffice.leadership.${id}.role`,
      ),
    ],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-COMPANY-PEOPLE (stories.md §4). For each listed person and Corporate Office leadership entry: confirm the current approved role/title and any external positions or membership offices to be published, or confirm the field should stay unpublished. Captured-source titles are not treated as current.",
    requestedReviewerRole: "company leadership reviewer",
    sourceRefs: [FOUNDER_REF, MANAGEMENT_REF, CORPORATE_OFFICE_REF],
    affectedRoutes: ["about-founder", "about-management", "about-corporate-office"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-COMPANY-PEOPLE-BIOGRAPHIES",
    label: "approved biography text",
    fieldPaths: [
      "company.people.sudarshan-chary.biography",
      "company.people.usha-narasimhan.biography",
      "company.managementGroups.management-it-services.promoterHistory",
    ],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-COMPANY-PEOPLE (stories.md §4). Supply or approve biography/history text for the listed records (including the IT services promoter/manager history paragraph), with permission to publish it in the preview. No biography is drafted from captured fragments in its absence.",
    requestedReviewerRole: "company leadership reviewer",
    sourceRefs: [MANAGEMENT_REF],
    affectedRoutes: ["about-management"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-COMPANY-PEOPLE-PORTRAITS",
    label: "approved portrait photo and publication rights",
    fieldPaths: PEOPLE_IDS.map((id) => `company.people.${id}.portrait`),
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-COMPANY-PEOPLE (stories.md §4). For each listed person: supply an authorised portrait, confirm who is pictured, alt-text treatment, and rights to publish it in the preview — or confirm no portrait should appear. Planned asset IDs in company.ts assert no file, identity, or rights.",
    requestedReviewerRole: "marketing content reviewer",
    sourceRefs: [FOUNDER_REF, MANAGEMENT_REF],
    affectedRoutes: ["about-founder", "about-management"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-COMPANY-PEOPLE-INSTITUTIONS",
    label: "exact institution and legal entity names",
    fieldPaths: [
      "company.people.s-narasimhan.institutions",
      "company.people.sudarshan-chary.institutions",
    ],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-COMPANY-PEOPLE (stories.md §4). Confirm the exact approved names to publish for the employers, universities, and legal companies referenced by the listed biography fields, spelled as the institutions themselves spell them. Historical or captured spellings are not silently modernised or corrected here.",
    requestedReviewerRole: "HR reviewer",
    sourceRefs: [MANAGEMENT_REF],
    affectedRoutes: ["about-management"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-COMPANY-PEOPLE-CREDENTIAL-DATES",
    label: "credential titles, dates and experience durations",
    fieldPaths: [
      "company.people.s-santhanam.experienceHistory",
      "company.people.s-narasimhan.credentials",
      "company.people.s-narasimhan.experienceHistory",
      "company.people.s-padmanabhan.credentials",
      "company.people.sudarshan-chary.credentials",
      "company.people.sudarshan-chary.experienceHistory",
      "company.people.r-s-govindhen.credentials",
      "company.people.r-s-govindhen.experienceHistory",
      "company.people.t-s-r-govindarajalu.experienceHistory",
    ],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-COMPANY-PEOPLE (stories.md §4). For each listed field: confirm the exact credential/qualification titles (including abbreviations), the awarding institute names where they belong to a credential claim, any relevant dates, and the experience durations or overseas-work history to be published — or confirm they should stay unpublished. Undated captured durations are not presented as current.",
    requestedReviewerRole: "HR reviewer",
    sourceRefs: [FOUNDER_REF, MANAGEMENT_REF],
    affectedRoutes: ["about-founder", "about-management"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-COMPANY-PEOPLE-AGES",
    label: "age to publish, if any",
    fieldPaths: PEOPLE_IDS.filter((id) =>
      ["r-s-govindhen", "t-s-r-govindarajalu"].includes(id),
    ).map((id) => `company.people.${id}.age`),
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-COMPANY-PEOPLE (stories.md §4). The captured source states an age for each listed person without a date. Confirm whether any age is approved for publication (with its as-of date) or, as expected for undated ages, confirm ages stay unpublished.",
    requestedReviewerRole: "HR reviewer",
    sourceRefs: [MANAGEMENT_REF],
    affectedRoutes: ["about-management"],
    priority: "P2",
    publicationBlocked: true,
  },
  {
    id: "DATA-COMPANY-PEOPLE-RESIDENCY",
    label: "residency history to publish, if any",
    fieldPaths: ["company.people.sudarshan-chary.residencyHistory"],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-COMPANY-PEOPLE (stories.md §4). The captured source contains a dated overseas-residency history statement for this person, written with a pronoun slip, so its intended meaning is not treated as settled. Confirm the approved wording if any residency history is to be published, or confirm it stays unpublished.",
    requestedReviewerRole: "HR reviewer",
    sourceRefs: [MANAGEMENT_REF],
    affectedRoutes: ["about-management"],
    priority: "P2",
    publicationBlocked: true,
  },
  {
    id: "DATA-COMPANY-AWARDS-YEARS-ISSUERS",
    label: "award year, issuer and recipient",
    fieldPaths: [
      ...AWARD_IDS.flatMap((id) => [
        `company.awards.${id}.year`,
        `company.awards.${id}.issuer`,
        `company.awards.${id}.recipient`,
      ]),
      "company.awards.award-best-regional-distributor-reseller.duration",
    ],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-COMPANY-AWARDS (stories.md §4). For every listed award record: confirm the award year (and, for the distributor/reseller record, the stated consecutive-years duration), the issuing organisation or presenter, and the recipient entity or person, each from evidence — not from the captured list alone. Awards are shown as historical captured material, never as latest/current awards.",
    requestedReviewerRole: "company leadership reviewer",
    sourceRefs: [AWARDS_REF],
    affectedRoutes: ["about-awards"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-COMPANY-AWARDS-PHOTO-CAPTIONS",
    label: "award photo identity, caption and rights",
    fieldPaths: [
      ...AWARD_PHOTO_IDS.flatMap((id) => [
        `company.awards.${id}.photo`,
        `company.awards.${id}.caption`,
      ]),
      "company.awards.award-shield-photo.title",
      "company.awards.award-photo-unnamed-1.title",
    ],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-COMPANY-AWARDS (stories.md §4). For each listed photo record: confirm which award each photo actually shows (the captured image-to-caption order is ambiguous), the approved caption, the award name where the title is unresolved, and rights to publish the photo in the preview. Planned asset IDs in company.ts assert no pairing, identity, or rights. Until confirmed, no photo is presented as a specific award or person.",
    requestedReviewerRole: "marketing content reviewer",
    sourceRefs: [AWARDS_REF],
    affectedRoutes: ["about-awards"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-COMPANY-CORPORATE-CONTACT",
    label: "direct contact details for named Corporate Office staff",
    fieldPaths: CORPORATE_LEADERSHIP_IDS.map(
      (id) => `company.corporateOffice.leadership.${id}.contact`,
    ),
    status: "withheld",
    requestedInfo:
      "Parent group DATA-COMPANY-PEOPLE (stories.md §4). Direct personal contact details for the listed named Corporate Office staff are withheld from this preview module. Publication requires explicit approval of the exact public channel to publish for each person, or confirmation that enquiries route only through approved public channels owned by the global/contact records.",
    requestedReviewerRole: "privacy reviewer",
    sourceRefs: [CORPORATE_OFFICE_REF],
    affectedRoutes: ["about-corporate-office"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-COMPANY-PHILOSOPHY-IMAGE",
    label: "authorised Philosophy section image",
    fieldPaths: ["company.philosophy.image"],
    status: "missing",
    requestedInfo:
      "Company Philosophy section (§2). Supply an authorised local copy of the Philosophy image with confirmed rights and alt-text treatment, or confirm the section renders without a photo. The planned asset ID in company.ts asserts no file or rights; remote source images are not loaded automatically.",
    requestedReviewerRole: "marketing content reviewer",
    sourceRefs: [PHILOSOPHY_REF],
    affectedRoutes: ["about-philosophy"],
    priority: "P2",
    publicationBlocked: false,
  },
];
