/**
 * ST-005 (Agent G) — Global content fields, contract v1.
 *
 * `EvidenceField`-typed records for the future header/footer/contact
 * shell (Agents U/J consume these; no page imports this module yet).
 * Every unresolved field references a real issue in `./issues.ts` whose
 * `fieldPaths` include the field's stable path (see
 * GLOBAL_EVIDENCE_FIELDS), and carries NO public value.
 *
 * Publication safety: no restricted source value is copied here — no
 * phone numbers, email addresses, street addresses, social URLs/handles,
 * logo URLs, map coordinates, or named contacts. Conflicting phone and
 * head-office address wordings are represented only as conflicts by
 * source section; no variant is chosen by first appearance or frequency.
 *
 * The single sourced field is the display wordmark text below: snapshot
 * text only (consumers must validate it as plain descriptive text, not as
 * an approved identity/legal claim), pending DATA-GLOBAL-BRAND (logo)
 * and DATA-GLOBAL-IDENTITY-LEGAL-ENTITY (legal name). Ownership split:
 * DATA-GLOBAL-BRAND is defined in `content/assets` (Agent M, ST-010)
 * because it covers the logo asset record there; the global logo field
 * below only references it (missing) — it is not redefined in the global
 * domain (the registry rejects duplicate issue IDs).
 */
import type { ContextualEvidenceField, EvidenceField } from "../../contracts/index";

const HEADER_TOP_BAR = {
  document: "sattva-website-content.md",
  section: "Global header, navigation and footer — Header top bar",
} as const;
const FOOTER_CONTACT_INFO = {
  document: "sattva-website-content.md",
  section: "Global header, navigation and footer — Footer (Contact Info)",
} as const;
const CONTACT_HEAD_OFFICE = {
  document: "sattva-website-content.md",
  section: "§15 Contact — Head office",
} as const;

/** Global fields consumed later by the header, footer, and contact page. */
export interface GlobalContent {
  /** Sourced snapshot wordmark text ("Sattva"); not a legal-entity claim. */
  displayName: EvidenceField<string>;
  /** Approved legal entity name — unresolved (DATA-GLOBAL-IDENTITY-LEGAL-ENTITY). */
  legalEntityName: EvidenceField<string>;
  /** Approved operator per facility/geography candidate — unresolved. Exclusion-dispositioned (ST-026 §3c): no page renders this field; absent from the GLOBAL_EVIDENCE_FIELDS walk while the exclusion stands (validator allows exactly one disposition per issue). Re-add both if a page ever renders it. */
  facilityOperators: EvidenceField<string>;
  /** Primary public phone — conflicting across source sections; no value. */
  primaryPhone: EvidenceField<string>;
  /** Phone shown in the home-page header and its labelling — conflicting; no value. Exclusion-dispositioned (ST-026 §3c): no page renders this field (shell/contact show no phone number; the primary-phone conflict marker occupies the slot); absent from the GLOBAL_EVIDENCE_FIELDS walk while the exclusion stands. Re-add both if a page ever renders it. */
  homeHeaderPhone: EvidenceField<string>;
  /** Gate: approval to publish any global contact details in the preview. */
  contactPublicationApproval: EvidenceField<boolean>;
  /** Head-office telefax channel in the contact section — approval-gated; no value. */
  hqTelefax: EvidenceField<string>;
  /** Head-office address wording — conflicting between footer and contact section; no value. */
  hqAddressWording: EvidenceField<string>;
  /** Approved public enquiry postal address — needs approval; no value. */
  enquiryAddress: EvidenceField<string>;
  /** Approved public enquiry email address — needs approval; no value. */
  enquiryEmail: EvidenceField<string>;
  /** Approved local logo asset — missing (rights/files); no path or URL. Issue defined in assets domain (M, ST-010), referenced here. */
  logo: EvidenceField<string>;
  /** Official header social profile links — need confirmation; no URLs copied. */
  headerSocialProfiles: EvidenceField<string[]>;
  /** Owner-approved preview/privacy notice — missing. */
  privacyNotice: EvidenceField<string>;
  /** Named staff contact details — withheld pending publication approval. */
  namedStaffContacts: EvidenceField<string>;
  /** Live enquiry integration (backend/routing/privacy/abuse/ownership) — missing; required for a later live release only. The preview demo renders its marker via this field's issue. */
  enquiryIntegration: EvidenceField<string>;
}

export const GLOBAL_CONTENT: GlobalContent = {
  displayName: {
    status: "sourced",
    value: "Sattva",
    sourceRefs: [
      HEADER_TOP_BAR,
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Footer (copyright line)",
      },
    ],
    publication: "snapshot-preview",
  },
  legalEntityName: {
    status: "needs-confirmation",
    issueId: "DATA-GLOBAL-IDENTITY-LEGAL-ENTITY",
    sourceRefs: [
      FOOTER_CONTACT_INFO,
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-IDENTITY)",
      },
    ],
  },
  facilityOperators: {
    status: "needs-confirmation",
    issueId: "DATA-GLOBAL-IDENTITY-FACILITY-OPERATOR",
    sourceRefs: [
      FOOTER_CONTACT_INFO,
      {
        document: "stories.md",
        section: "§4 Global, contacts, and identity (DATA-GLOBAL-IDENTITY)",
      },
    ],
  },
  primaryPhone: {
    status: "conflicting",
    issueId: "DATA-GLOBAL-CONTACT-PRIMARY-PHONE",
    sourceRefs: [HEADER_TOP_BAR, FOOTER_CONTACT_INFO, CONTACT_HEAD_OFFICE],
  },
  homeHeaderPhone: {
    status: "conflicting",
    issueId: "DATA-GLOBAL-CONTACT-HOME-HEADER-LABEL",
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section:
          "Global header, navigation and footer — Header top bar (home page vs other pages)",
      },
    ],
  },
  contactPublicationApproval: {
    status: "needs-confirmation",
    issueId: "DATA-GLOBAL-CONTACT-PUBLICATION-APPROVAL",
    sourceRefs: [HEADER_TOP_BAR, FOOTER_CONTACT_INFO, CONTACT_HEAD_OFFICE],
  },
  hqTelefax: {
    status: "needs-confirmation",
    issueId: "DATA-GLOBAL-CONTACT-PUBLICATION-APPROVAL",
    sourceRefs: [CONTACT_HEAD_OFFICE],
  },
  hqAddressWording: {
    status: "conflicting",
    issueId: "DATA-GLOBAL-ADDRESS-HQ-WORDING",
    sourceRefs: [FOOTER_CONTACT_INFO, CONTACT_HEAD_OFFICE],
  },
  enquiryAddress: {
    status: "needs-confirmation",
    issueId: "DATA-GLOBAL-ADDRESS-HQ-ENQUIRY",
    sourceRefs: [FOOTER_CONTACT_INFO, CONTACT_HEAD_OFFICE],
  },
  enquiryEmail: {
    status: "needs-confirmation",
    issueId: "DATA-GLOBAL-ADDRESS-HQ-ENQUIRY",
    sourceRefs: [HEADER_TOP_BAR, FOOTER_CONTACT_INFO, CONTACT_HEAD_OFFICE],
  },
  logo: {
    status: "missing",
    issueId: "DATA-GLOBAL-BRAND",
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Header top bar (logo reference)",
      },
    ],
  },
  headerSocialProfiles: {
    status: "needs-confirmation",
    issueId: "DATA-GLOBAL-SOCIALS-HEADER-PROFILES",
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Header top bar (social links)",
      },
    ],
  },
  privacyNotice: {
    status: "missing",
    issueId: "DATA-GLOBAL-PRIVACY",
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section:
          "Global header, navigation and footer (whole section — no privacy notice present)",
      },
    ],
  },
  namedStaffContacts: {
    status: "withheld",
    issueId: "DATA-GLOBAL-CONTACTS-NAMED-STAFF",
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "§15 Contact — Head office and accordions",
      },
      FOOTER_CONTACT_INFO,
    ],
  },
  enquiryIntegration: {
    status: "missing",
    issueId: "DATA-INTEGRATION-QUOTE",
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Request A Quote",
      },
      CONTACT_HEAD_OFFICE,
    ],
  },
};

/**
 * Every global field with its stable `fieldPath` and claim kind, for
 * contract-v1 validation by future consumers:
 * `validateEvidenceFields(GLOBAL_EVIDENCE_FIELDS)` plus
 * `validateFieldIssueReferences(GLOBAL_EVIDENCE_FIELDS, GLOBAL_ISSUES)`.
 * The footer-placeholder socials issue, the testimonials issue, the
 * Home client/award/solar statistic children, and (since ST-026 §3c)
 * `homeHeaderPhone` + `facilityOperators` are deliberately absent here:
 * their dispositions are exclusion records in `./issues.ts`, not
 * markers, and the frozen coverage validator permits exactly one
 * disposition per issue. The last two fields remain in `GLOBAL_CONTENT`
 * for future consumers but are not walked/emitted by any page; re-add
 * their entries here (and remove their exclusions) only if a page ever
 * renders them. `enquiryIntegration` IS present because its issue is
 * rendered as a point-of-use marker on the enquiry demo page (ST-018).
 *
 * Claim-kind note: `displayName` is descriptive snapshot wordmark text
 * only. Consumers must not reclassify it as an identity/legal claim
 * without actual approval evidence (see the legal-entity issue).
 *
 * Cross-domain note: the logo entry uses the assets-domain field path
 * (`assets.asset-logo-01`) listed by the assets-owned brand issue, so
 * `validateFieldIssueReferences(GLOBAL_EVIDENCE_FIELDS, ALL_ISSUES)`
 * passes against the merged registry. Validate the logo entry against
 * the merged registry, not against `GLOBAL_ISSUES` alone (the brand
 * issue is not defined in the global domain). Access the field itself
 * via `GLOBAL_CONTENT.logo`. If F/M prefer `global.logo` as the
 * canonical path instead, M should add it to that issue's `fieldPaths`
 * in the assets file (G must not edit it).
 */
export const GLOBAL_EVIDENCE_FIELDS: ContextualEvidenceField<unknown>[] = [
  { fieldPath: "global.displayName", field: GLOBAL_CONTENT.displayName, claimKind: "descriptive" },
  { fieldPath: "global.legalEntityName", field: GLOBAL_CONTENT.legalEntityName, claimKind: "identity" },
  { fieldPath: "global.primaryPhone", field: GLOBAL_CONTENT.primaryPhone, claimKind: "contact" },
  {
    fieldPath: "global.contactPublicationApproval",
    field: GLOBAL_CONTENT.contactPublicationApproval,
    claimKind: "contact",
  },
  { fieldPath: "global.hqTelefax", field: GLOBAL_CONTENT.hqTelefax, claimKind: "contact" },
  { fieldPath: "global.hqAddressWording", field: GLOBAL_CONTENT.hqAddressWording, claimKind: "identity" },
  { fieldPath: "global.enquiryAddress", field: GLOBAL_CONTENT.enquiryAddress, claimKind: "contact" },
  { fieldPath: "global.enquiryEmail", field: GLOBAL_CONTENT.enquiryEmail, claimKind: "contact" },
  { fieldPath: "assets.asset-logo-01", field: GLOBAL_CONTENT.logo, claimKind: "descriptive" },
  {
    fieldPath: "global.headerSocialProfiles",
    field: GLOBAL_CONTENT.headerSocialProfiles,
    claimKind: "contact",
  },
  { fieldPath: "global.privacyNotice", field: GLOBAL_CONTENT.privacyNotice, claimKind: "other-high-risk" },
  {
    fieldPath: "global.namedStaffContacts",
    field: GLOBAL_CONTENT.namedStaffContacts,
    claimKind: "contact",
  },
  {
    fieldPath: "global.enquiryIntegration",
    field: GLOBAL_CONTENT.enquiryIntegration,
    claimKind: "contact",
  },
];
