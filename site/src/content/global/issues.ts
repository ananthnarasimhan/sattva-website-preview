/**
 * ST-005 (Agent G) — Global-domain DataIssue records, contract v1.
 *
 * Split of the stories.md §4 "Global, contacts, and identity" group into
 * field-level child issues (prep §4A), retaining the §4 parent group ID
 * as a reference per issue (`parent group ...` in `requestedInfo`, and in
 * GLOBAL_PARENT_GROUP_BY_ISSUE_ID below) instead of duplicating parent
 * records. A single parent issue cannot express every child: e.g. the
 * socials group needs both a rendered marker (header profiles) and an
 * explicit exclusion (footer placeholders), which the contract validator
 * treats as mutually exclusive dispositions for one issue ID.
 *
 * Brand exception: the §4 brand group issue is deliberately NOT defined
 * in this file — it is defined in the assets domain
 * (`site/src/content/assets/issues.ts`, Agent M, ST-010) because it
 * covers the global logo asset record there. The registry rejects
 * duplicate IDs, so the global logo field in `./global.ts` only
 * references that issue; this file must not redefine it.
 *
 * Publication safety: this file contains NO phone numbers, email
 * addresses, street addresses, social URLs/handles, logo URLs, map
 * coordinates, or named contacts from the source documents. Conflicting
 * or withheld source values stay in the restricted source documents
 * (outside the deployable tree); public records describe the conflict by
 * source section only and state what is needed. No winner is chosen by
 * first appearance or by frequency. Reviewer is a ROLE only.
 *
 * OWNER DECISION 2026-12-05 ("Show all existing data as-is"): the
 * global fields stated in the captured Global/§15 sections were
 * converted in `./global.ts` to sourced snapshot-preview values.
 * Every issue record below remains registered unchanged (tracker for
 * approved-publication confirmation; publication is NOT "approved").
 * Converted issues no longer render as point-of-use markers, so they
 * are dispositioned via explicit snapshot-display exclusions below
 * (exactly-one-disposition rule), each stating that disposition —
 * see work-status/ST-005.md (2026-12-05 section). Issue labels and
 * requestedInfo here still carry NO contact values.
 *
 * These records are loaded generically by the ST-002 registry glob
 * (`site/src/content/global/issues.ts` -> `issues`) once a page imports
 * `site/src/lib/registry.ts`.
 *
 * Integration registration (post-ST-005, for ST-011 Home / ST-018 enquiry
 * demo): DATA-INTEGRATION-QUOTE, DATA-PROOF-TESTIMONIALS, and the
 * DATA-HOME-STATS children below were added so point-of-use markers and
 * stated Home exclusions resolve to real registry records. The location
 * count, warehousing/storage figure, and fleet size statistics are NOT
 * duplicated here: they are already covered by L-owned issues rendered
 * as markers on Home (see work-status/ST-005.md integration section).
 */
import type { DataIssue, IssueExclusion } from "../../contracts/index";

/** Every manifest routeId (contract v1, stories.md §5) — for sitewide shell fields. */
const ALL_ROUTE_IDS: readonly string[] = [
  "home",
  "about",
  "about-philosophy",
  "about-founder",
  "about-management",
  "about-awards",
  "about-corporate-office",
  "logistics",
  "logistics-4pl",
  "logistics-cfs",
  "logistics-icd",
  "logistics-parks",
  "locations",
  "location-manali",
  "location-vichoor",
  "location-ambur",
  "location-visakhapatnam",
  "location-arakkonam",
  "location-pondicherry",
  "location-bengaluru",
  "location-gummidipoondi",
  "allied",
  "allied-engineering",
  "allied-agro",
  "allied-it",
  "tariffs",
  "contact",
  "request-quote",
  "tracking",
  "review",
  "not-found",
];

/** Locations cluster plus Home (footprint context) — facility-operator identity. */
const LOCATION_ROUTE_IDS: readonly string[] = [
  "home",
  "locations",
  "location-manali",
  "location-vichoor",
  "location-ambur",
  "location-visakhapatnam",
  "location-arakkonam",
  "location-pondicherry",
  "location-bengaluru",
  "location-gummidipoondi",
];

const REVIEWER_ROLE = "company administration";

export const issues: DataIssue[] = [
  {
    id: "DATA-GLOBAL-IDENTITY-LEGAL-ENTITY",
    label: "approved legal entity name for footer and corporate identification",
    fieldPaths: ["global.legalEntityName"],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-GLOBAL-IDENTITY: supply the approved legal entity name to publish, and confirm how it differs from the display wordmark. No legal name is assumed from navigation, headings, or the dated copyright line.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Footer (copyright line)",
      },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-IDENTITY)",
      },
    ],
    affectedRoutes: [...ALL_ROUTE_IDS],
    priority: "P0",
    publicationBlocked: true,
  },
  {
    id: "DATA-GLOBAL-IDENTITY-FACILITY-OPERATOR",
    label: "approved company that operates each facility",
    fieldPaths: ["global.facilityOperators"],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-GLOBAL-IDENTITY: for each facility/geography candidate, supply the approved operating company so no operator is inferred from headings, navigation prefixes, or shared branding.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Footer (Contact Info)",
      },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-IDENTITY)",
      },
    ],
    affectedRoutes: [...LOCATION_ROUTE_IDS],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-GLOBAL-CONTACT-PRIMARY-PHONE",
    label: "approved primary public phone number",
    fieldPaths: ["global.primaryPhone"],
    status: "conflicting",
    requestedInfo:
      "Parent group DATA-GLOBAL-CONTACT: supply the single approved primary public phone number and where it may be shown. The source header, footer, and contact sections do not present one unambiguous number, so no number is reproduced here and no variant is chosen by first appearance or frequency.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Header top bar",
      },
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Footer (Contact Info)",
      },
      { document: "sattva-website-content.md", section: "§15 Contact — Head office" },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-CONTACT)",
      },
    ],
    affectedRoutes: [...ALL_ROUTE_IDS],
    priority: "P0",
    publicationBlocked: true,
  },
  {
    id: "DATA-GLOBAL-CONTACT-HOME-HEADER-LABEL",
    label: "approved labelling for the phone number shown in the home-page header",
    fieldPaths: ["global.homeHeaderPhone"],
    status: "conflicting",
    requestedInfo:
      "Parent group DATA-GLOBAL-CONTACT: confirm what the different number shown in the home-page header represents (for example head office versus a specific facility) and approve its public labelling. Do not choose it merely because it appears first on the home page; no value is reproduced here.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Header top bar (home page vs other pages)",
      },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-CONTACT)",
      },
    ],
    affectedRoutes: ["home"],
    priority: "P0",
    publicationBlocked: true,
  },
  {
    id: "DATA-GLOBAL-CONTACT-PUBLICATION-APPROVAL",
    label: "publication approval for global contact details",
    fieldPaths: ["global.contactPublicationApproval", "global.hqTelefax"],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-GLOBAL-CONTACT: confirm whether global contact details (phone, email, postal address, and any telefax number) may be published in the preview at all, and approve the exact public set. Until then every such value stays unresolved and no restricted source value is copied into deployable content.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Header top bar",
      },
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Footer (Contact Info)",
      },
      { document: "sattva-website-content.md", section: "§15 Contact — Head office" },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-CONTACT)",
      },
    ],
    affectedRoutes: [...ALL_ROUTE_IDS],
    priority: "P0",
    publicationBlocked: true,
  },
  {
    id: "DATA-GLOBAL-ADDRESS-HQ-WORDING",
    label: "approved head-office address wording",
    fieldPaths: ["global.hqAddressWording"],
    status: "conflicting",
    requestedInfo:
      "Parent group DATA-GLOBAL-ADDRESS: supply the single approved head-office address wording for publication. The footer wording and the contact-section wording differ, so no variant is reproduced or chosen here.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Footer (Contact Info)",
      },
      { document: "sattva-website-content.md", section: "§15 Contact — Head office" },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-ADDRESS)",
      },
    ],
    affectedRoutes: [...ALL_ROUTE_IDS],
    priority: "P0",
    publicationBlocked: true,
  },
  {
    id: "DATA-GLOBAL-ADDRESS-HQ-ENQUIRY",
    label: "approved public enquiry address and email",
    fieldPaths: ["global.enquiryAddress", "global.enquiryEmail"],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-GLOBAL-ADDRESS: supply the approved public enquiry postal address and public enquiry email address for the header, footer, and contact page. Neither value is reproduced here pending publication approval.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Header top bar",
      },
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Footer (Contact Info)",
      },
      { document: "sattva-website-content.md", section: "§15 Contact — Head office" },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-ADDRESS)",
      },
    ],
    affectedRoutes: [...ALL_ROUTE_IDS],
    priority: "P0",
    publicationBlocked: true,
  },
  {
    id: "DATA-GLOBAL-SOCIALS-HEADER-PROFILES",
    label: "approved official social profile links for the site header",
    fieldPaths: ["global.headerSocialProfiles"],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-GLOBAL-SOCIALS: confirm the official public social profile links for the site header and approve publishing them. No source profile URLs or handles are copied here as approved links.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Header top bar (social links)",
      },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-SOCIALS)",
      },
    ],
    affectedRoutes: [...ALL_ROUTE_IDS],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-GLOBAL-SOCIALS-FOOTER-PLACEHOLDERS",
    label: "decision on footer social placeholder links",
    fieldPaths: ["global.footerSocialPlaceholders"],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-GLOBAL-SOCIALS: decide whether to exclude the source footer social placeholder links from the preview (proposed exclusion record below) rather than recreate placeholder links. No placeholder profile is reproduced or invented.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Footer (Contact Info, Follow links)",
      },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-SOCIALS)",
      },
    ],
    affectedRoutes: [...ALL_ROUTE_IDS],
    priority: "P1",
    publicationBlocked: false,
  },
  {
    id: "DATA-GLOBAL-PRIVACY",
    label: "owner-approved preview and privacy notice",
    fieldPaths: ["global.privacyNotice"],
    status: "missing",
    requestedInfo:
      "Supply an owner-approved preview/privacy notice text suitable for publication in the site footer and review pages. No notice text is present in the captured global sections, so none is invented here.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer (whole section — no privacy notice present)",
      },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-PRIVACY)",
      },
    ],
    affectedRoutes: [...ALL_ROUTE_IDS],
    priority: "P0",
    publicationBlocked: true,
  },
  {
    id: "DATA-GLOBAL-CONTACTS-NAMED-STAFF",
    label: "publication approval for named staff contact details",
    fieldPaths: ["global.namedStaffContacts"],
    status: "withheld",
    requestedInfo:
      "Parent group DATA-GLOBAL-PRIVACY: decide the publication treatment of named staff contact details; they are withheld by default in this preview. Supply approved role-based public contacts instead of personal details if any named-staff information is to appear. No named contact is reproduced here.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      { document: "sattva-website-content.md", section: "§15 Contact — Head office and accordions" },
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Footer (Contact Info)",
      },
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-PRIVACY)",
      },
    ],
    affectedRoutes: ["about-management", "about-corporate-office", "contact", "request-quote"],
    priority: "P0",
    publicationBlocked: true,
  },
  {
    id: "DATA-INTEGRATION-QUOTE",
    label:
      "approved live enquiry backend, recipient/routing, privacy/retention, abuse controls, and delivery ownership",
    fieldPaths: ["global.enquiryIntegration"],
    status: "missing",
    requestedInfo:
      "Parent group DATA-INTEGRATION-QUOTE (stories §4 — required for a later live release, not for the local-only preview demo): supply the approved enquiry backend, recipient/routing, privacy/retention policy, abuse controls, and delivery ownership before any live enquiry handling. The preview demo sends and stores nothing.",
    requestedReviewerRole: "operations administrator",
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Request A Quote",
      },
      { document: "sattva-website-content.md", section: "§15 Contact — Head office" },
      {
        document: "stories.md",
        section: "§4 Claims, tariffs, and media (DATA-INTEGRATION-QUOTE)",
      },
    ],
    affectedRoutes: ["request-quote", "contact", "home"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-PROOF-TESTIMONIALS",
    label: "genuine permissioned customer proof for any testimonial section",
    fieldPaths: ["global.testimonials"],
    status: "missing",
    requestedInfo:
      "Parent group DATA-PROOF-TESTIMONIALS: supply genuine permissioned customer proof if a testimonial section is wanted. Placeholder testimonial material from the captured page must never be reused as proof and is not reproduced here; Home states this exclusion on-page (see exclusion record below).",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "§1 Home — Customers Say / Clients",
      },
      {
        document: "stories.md",
        section: "§4 Claims, tariffs, and media (DATA-PROOF-TESTIMONIALS)",
      },
    ],
    affectedRoutes: ["home"],
    priority: "P1",
    publicationBlocked: false,
  },
  {
    id: "DATA-HOME-STATS-CLIENT-COUNT",
    label: "dated, defined client count for any published Home statistic",
    fieldPaths: ["global.homeStats.clientCount"],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-HOME-STATS: supply a dated, defined client count (with its counting definition and date) if a client statistic is to be published. Do not derive it by adding unlike source values. Home deliberately excludes this quantity claim in the preview (exclusion record below); no figure is published until dated, defined statistics are supplied.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      { document: "sattva-website-content.md", section: "§1 Home — Statistics" },
      {
        document: "stories.md",
        section: "§4 Claims, tariffs, and media (DATA-HOME-STATS)",
      },
    ],
    affectedRoutes: ["home"],
    priority: "P1",
    publicationBlocked: false,
  },
  {
    id: "DATA-HOME-STATS-AWARD-COUNT",
    label: "dated, defined award count for any published Home statistic",
    fieldPaths: ["global.homeStats.awardCount"],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-HOME-STATS: supply a dated, defined award count (with its counting definition and date) if an award statistic is to be published. Do not derive it by adding unlike source values. This child covers only the Home count quantity; award names, years, and issuers remain covered by company-domain issues. Home deliberately excludes this quantity claim in the preview (exclusion record below).",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      { document: "sattva-website-content.md", section: "§1 Home — Statistics" },
      {
        document: "stories.md",
        section: "§4 Claims, tariffs, and media (DATA-HOME-STATS)",
      },
    ],
    affectedRoutes: ["home"],
    priority: "P1",
    publicationBlocked: false,
  },
  {
    id: "DATA-HOME-STATS-SOLAR-CAPACITY",
    label: "dated, defined solar capacity figure for any published Home statistic",
    fieldPaths: ["global.homeStats.solarCapacity"],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group DATA-HOME-STATS: supply a dated, defined solar capacity figure (with its scope and date) if a solar statistic is to be published. Do not derive it by adding unlike source values. Home deliberately excludes this quantity claim in the preview, stating the exclusion on-page (exclusion record below); no figure is published until dated, defined statistics are supplied.",
    requestedReviewerRole: REVIEWER_ROLE,
    sourceRefs: [
      { document: "sattva-website-content.md", section: "§1 Home — Sustainability" },
      {
        document: "stories.md",
        section: "§4 Claims, tariffs, and media (DATA-HOME-STATS)",
      },
    ],
    affectedRoutes: ["home"],
    priority: "P1",
    publicationBlocked: false,
  },
];

/** Alias for domain consumers that prefer a named export over the registry convention. */
export const GLOBAL_ISSUES: DataIssue[] = issues;

/**
 * Explicit dispositions resolved by exclusion instead of a rendered
 * marker. Proposed for reviewer-role confirmation in the review register
 * — no `decidedByReviewerRole` is claimed, because no reviewer decision
 * has been recorded. Consumers (Agent R) must pass
 * GLOBAL_ISSUE_EXCLUSIONS to `validateIssueCoverage` alongside the
 * marker issue IDs. The registration, testimonial, and Home-statistic
 * exclusions below state dispositions already shown on Home (ST-011);
 * the ST-026 §3c entries disposition tracked items whose fields no
 * page emits; the snapshot-display entries disposition the fields
 * converted under the owner show-as-is decision (December 2026),
 * whose sourced snapshot values render instead of markers (see
 * work-status/ST-005.md). No `decidedByReviewerRole` is claimed on
 * the snapshot-display entries either.
 */
export const GLOBAL_FOOTER_SOCIAL_EXCLUSION: IssueExclusion = {
  issueId: "DATA-GLOBAL-SOCIALS-FOOTER-PLACEHOLDERS",
  reason:
    "Source footer social icons are placeholder links, not approved official profiles, so they are deliberately not recreated in the preview. Exclusion proposed pending reviewer-role confirmation.",
};

export const GLOBAL_PROOF_TESTIMONIALS_EXCLUSION: IssueExclusion = {
  issueId: "DATA-PROOF-TESTIMONIALS",
  reason:
    "Placeholder testimonial material deliberately not reproduced; genuine permissioned proof required before any testimonial section. Home states this exclusion on-page and no testimonial is shown in the preview.",
};

export const GLOBAL_CLIENT_COUNT_EXCLUSION: IssueExclusion = {
  issueId: "DATA-HOME-STATS-CLIENT-COUNT",
  reason:
    "Home deliberately excludes the client-count quantity claim in this preview; no dated, defined client count is published and no count is derived from unlike source values. Exclusion disposition for this DATA-HOME-STATS child pending dated, defined statistics.",
};

export const GLOBAL_AWARD_COUNT_EXCLUSION: IssueExclusion = {
  issueId: "DATA-HOME-STATS-AWARD-COUNT",
  reason:
    "Home deliberately excludes the award-count quantity claim in this preview; no dated, defined award count is published and no count is derived from unlike source values. This exclusion covers only the Home count quantity (award names, years, and issuers remain covered by company-domain issues), pending dated, defined statistics.",
};

export const GLOBAL_SOLAR_CAPACITY_EXCLUSION: IssueExclusion = {
  issueId: "DATA-HOME-STATS-SOLAR-CAPACITY",
  reason:
    "Home deliberately excludes the solar-capacity quantity claim in this preview, stating the exclusion on-page; no dated, defined solar figure is published and no figure is derived from unlike source values. Exclusion disposition for this DATA-HOME-STATS child pending dated, defined statistics.",
};

export const GLOBAL_HOME_HEADER_LABEL_EXCLUSION: IssueExclusion = {
  issueId: "DATA-GLOBAL-CONTACT-HOME-HEADER-LABEL",
  reason:
    "Not displayed: the preview shell and contact page render no phone number at all, and the slot is occupied by the DATA-GLOBAL-CONTACT-PRIMARY-PHONE conflict marker. Parent group DATA-GLOBAL-CONTACT: labelling/allocation of the home-header number variant must be resolved and the number approved for display before any number is shown; no variant is chosen by first appearance. Exclusion disposition per ST-026 §3c (verified in dist: no phone links, no phone-like numbers, no point-of-use marker for this issue).",
};

export const GLOBAL_FACILITY_OPERATOR_EXCLUSION: IssueExclusion = {
  issueId: "DATA-GLOBAL-IDENTITY-FACILITY-OPERATOR",
  reason:
    "Not displayed: no page names which legal entity operates any facility as a current fact, and no operator attribution is rendered. Parent group DATA-GLOBAL-IDENTITY: facility slots render the legal-entity marker (DATA-GLOBAL-IDENTITY-LEGAL-ENTITY, shell/footer) and per-facility identity markers instead; an approved operator mapping is required before any entity attribution. Exclusion disposition per ST-026 §3c (verified in dist: no legal-entity names rendered; operator wording appears only in banner/generic prose/marker texts).",
};

/**
 * Snapshot-display exclusions (owner decision, December 2026): the
 * converted fields in `./global.ts` now carry sourced snapshot-preview
 * captured values, so their issues emit no point-of-use marker. The
 * issue records stay registered unchanged as the tracker for any
 * approved (non-snapshot) publication confirmation. Reasons are
 * public-safe (no contact values) and, for the brand issue, recorded
 * here because the review register merges this exclusion list; the
 * brand issue record itself remains defined in the assets domain
 * and must be validated against the merged registry.
 */
export const GLOBAL_PRIMARY_PHONE_SNAPSHOT_EXCLUSION: IssueExclusion = {
  issueId: "DATA-GLOBAL-CONTACT-PRIMARY-PHONE",
  reason:
    "Displayed as the captured head-office number in the local snapshot preview per the owner show-as-is decision (December 2026), so no point-of-use marker is rendered for this field while the snapshot value is shown. The issue stays registered for approved (non-snapshot) publication confirmation of the primary public number.",
};

export const GLOBAL_PUBLICATION_APPROVAL_SNAPSHOT_EXCLUSION: IssueExclusion = {
  issueId: "DATA-GLOBAL-CONTACT-PUBLICATION-APPROVAL",
  reason:
    "Global contact details covered by this issue (the preview gate field and the head-office telefax field) are displayed as captured snapshot values in the local preview per the owner show-as-is decision (December 2026), so no point-of-use marker is rendered for them while the snapshot values are shown. This is preview display only, not approved publication; the issue stays registered for approved (non-snapshot) publication confirmation.",
};

export const GLOBAL_HQ_WORDING_SNAPSHOT_EXCLUSION: IssueExclusion = {
  issueId: "DATA-GLOBAL-ADDRESS-HQ-WORDING",
  reason:
    "The footer head-office address wording is displayed as the captured snapshot primary in the local preview per the owner show-as-is decision (December 2026), so no point-of-use marker is rendered for this field while the snapshot value is shown. The issue stays registered for approved (non-snapshot) publication confirmation of the head-office wording.",
};

export const GLOBAL_HQ_ENQUIRY_SNAPSHOT_EXCLUSION: IssueExclusion = {
  issueId: "DATA-GLOBAL-ADDRESS-HQ-ENQUIRY",
  reason:
    "The public enquiry postal address and email covered by this issue are displayed as captured snapshot values in the local preview per the owner show-as-is decision (December 2026), so no point-of-use marker is rendered for them while the snapshot values are shown. The issue stays registered for approved (non-snapshot) publication confirmation of the enquiry address and email.",
};

export const GLOBAL_HEADER_PROFILES_SNAPSHOT_EXCLUSION: IssueExclusion = {
  issueId: "DATA-GLOBAL-SOCIALS-HEADER-PROFILES",
  reason:
    "The header social profile links are carried as sourced captured snapshot values in the content records per the owner show-as-is decision (December 2026), so no point-of-use marker is rendered for this field. The issue stays registered for approved (non-snapshot) confirmation of the official profiles. The separate footer placeholder exclusion is unchanged.",
};

export const GLOBAL_BRAND_SNAPSHOT_EXCLUSION: IssueExclusion = {
  issueId: "DATA-GLOBAL-BRAND",
  reason:
    "A local logo file now exists under the site assets folder and the assets-domain logo record is sourced, so the global logo field is carried as a sourced snapshot value in the local preview per the owner show-as-is decision (December 2026); no marker is rendered from the global field while the snapshot value is shown. The assets-owned issue stays registered for approved logo files and reuse rights confirmation.",
};

export const GLOBAL_ISSUE_EXCLUSIONS: IssueExclusion[] = [
  GLOBAL_FOOTER_SOCIAL_EXCLUSION,
  GLOBAL_PROOF_TESTIMONIALS_EXCLUSION,
  GLOBAL_CLIENT_COUNT_EXCLUSION,
  GLOBAL_AWARD_COUNT_EXCLUSION,
  GLOBAL_SOLAR_CAPACITY_EXCLUSION,
  GLOBAL_HOME_HEADER_LABEL_EXCLUSION,
  GLOBAL_FACILITY_OPERATOR_EXCLUSION,
  GLOBAL_PRIMARY_PHONE_SNAPSHOT_EXCLUSION,
  GLOBAL_PUBLICATION_APPROVAL_SNAPSHOT_EXCLUSION,
  GLOBAL_HQ_WORDING_SNAPSHOT_EXCLUSION,
  GLOBAL_HQ_ENQUIRY_SNAPSHOT_EXCLUSION,
  GLOBAL_HEADER_PROFILES_SNAPSHOT_EXCLUSION,
  GLOBAL_BRAND_SNAPSHOT_EXCLUSION,
];

/**
 * Child issue ID -> stories.md §4 parent group ID, for the issues defined
 * in this file. The parent groups are retained as references (also named
 * in each `requestedInfo`); they are not separate DataIssue records, to
 * avoid orphan/duplicate coverage. The brand group issue is its own
 * parent and is defined in the assets domain (see header), so it has no
 * entry here. Likewise the DATA-HOME-STATS location-count child is
 * defined in the facilities domain and the warehousing/storage and
 * fleet-size figures in the logistics domain (all rendered as markers
 * on Home) — they are not duplicated or mapped here; see
 * work-status/ST-005.md integration section for the full rollup.
 */
export const GLOBAL_PARENT_GROUP_BY_ISSUE_ID: Readonly<Record<string, string>> = {
  "DATA-GLOBAL-IDENTITY-LEGAL-ENTITY": "DATA-GLOBAL-IDENTITY",
  "DATA-GLOBAL-IDENTITY-FACILITY-OPERATOR": "DATA-GLOBAL-IDENTITY",
  "DATA-GLOBAL-CONTACT-PRIMARY-PHONE": "DATA-GLOBAL-CONTACT",
  "DATA-GLOBAL-CONTACT-HOME-HEADER-LABEL": "DATA-GLOBAL-CONTACT",
  "DATA-GLOBAL-CONTACT-PUBLICATION-APPROVAL": "DATA-GLOBAL-CONTACT",
  "DATA-GLOBAL-ADDRESS-HQ-WORDING": "DATA-GLOBAL-ADDRESS",
  "DATA-GLOBAL-ADDRESS-HQ-ENQUIRY": "DATA-GLOBAL-ADDRESS",
  "DATA-GLOBAL-SOCIALS-HEADER-PROFILES": "DATA-GLOBAL-SOCIALS",
  "DATA-GLOBAL-SOCIALS-FOOTER-PLACEHOLDERS": "DATA-GLOBAL-SOCIALS",
  "DATA-GLOBAL-PRIVACY": "DATA-GLOBAL-PRIVACY",
  "DATA-GLOBAL-CONTACTS-NAMED-STAFF": "DATA-GLOBAL-PRIVACY",
  "DATA-INTEGRATION-QUOTE": "DATA-INTEGRATION-QUOTE",
  "DATA-PROOF-TESTIMONIALS": "DATA-PROOF-TESTIMONIALS",
  "DATA-HOME-STATS-CLIENT-COUNT": "DATA-HOME-STATS",
  "DATA-HOME-STATS-AWARD-COUNT": "DATA-HOME-STATS",
  "DATA-HOME-STATS-SOLAR-CAPACITY": "DATA-HOME-STATS",
};
