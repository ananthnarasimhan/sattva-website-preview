/**
 * ST-005 (Agent G) — Global content fields, contract v1.
 *
 * `EvidenceField`-typed records for the future header/footer/contact
 * shell (Agents U/J consume these; no page imports this module yet).
 * Every unresolved field references a real issue in `./issues.ts` whose
 * `fieldPaths` include the field's stable path (see
 * GLOBAL_EVIDENCE_FIELDS), and carries NO public value.
 *
 * OWNER DECISION 2026-12-05 ("Show all existing data as-is"):
 * overriding the earlier confirm-first display rule for this local
 * snapshot preview only, the fields whose values are stated in the
 * captured Global header/footer and §15 Contact sections are now
 * carried below as sourced `snapshot-preview` values transcribed
 * exactly from those sections (documented primaries for conflicts:
 * primary phone = footer/§15 head-office exact wording; head-office
 * address = footer wording). `publication` stays "snapshot-preview",
 * NOT "approved": the validator's high-risk rule would normally
 * require approval for contact/identity claims (see the claim-kind
 * note on GLOBAL_EVIDENCE_FIELDS) — display proceeds solely under
 * the owner's show-as-is decision, and the tracker issues in
 * `./issues.ts` stay registered for approved-publication confirmation.
 * Fields with no defensible captured value stay unresolved with no
 * public value (legal entity name, home-header labelling, facility
 * operators, privacy notice, named staff contacts, enquiry
 * integration); see work-status/ST-005.md (2026-12-05 section) for
 * the per-field ledger and source-line spot-checks.
 *
 * The display wordmark text is snapshot text only (consumers must
 * validate it as plain descriptive text, not as an approved
 * identity/legal claim), pending DATA-GLOBAL-IDENTITY-LEGAL-ENTITY
 * (legal name). Ownership split: DATA-GLOBAL-BRAND is defined in
 * `content/assets` (Agent M, ST-010) because it covers the logo
 * asset record there; it is not redefined in the global domain (the
 * registry rejects duplicate issue IDs). The global logo field below
 * became sourced only after a local logo file was verified under
 * `site/public/assets/` at runtime, matching the assets-domain
 * `asset-logo-01` record; the brand issue stays registered in the
 * assets tracker (dispositioned in `./issues.ts`, merged registry).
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
  /** Approved legal entity name — unresolved (DATA-GLOBAL-IDENTITY-LEGAL-ENTITY). The source gives no explicit legal-entity statement beyond display-name usage ("Sattva" / "Sattva Logistics Group" place name), so no legal name is invented. */
  legalEntityName: EvidenceField<string>;
  /** Approved operator per facility/geography candidate — unresolved. Exclusion-dispositioned (ST-026 §3c): no page renders this field; absent from the GLOBAL_EVIDENCE_FIELDS walk while the exclusion stands (validator allows exactly one disposition per issue). Re-add both if a page ever renders it. */
  facilityOperators: EvidenceField<string>;
  /** Primary public phone — sourced snapshot-preview. Primary is the exact wording shared by the footer and the §15 head-office block (the sub-page header shows the same number in international format; the different home-header number is NOT chosen — see homeHeaderPhone). */
  primaryPhone: EvidenceField<string>;
  /** Phone shown in the home-page header and its labelling — conflicting; no value. Exclusion-dispositioned (ST-026 §3c): no page renders this field (shell/contact show no phone number; the primary-phone conflict marker occupies the slot); absent from the GLOBAL_EVIDENCE_FIELDS walk while the exclusion stands. Re-add both if a page ever renders it. */
  homeHeaderPhone: EvidenceField<string>;
  /** Gate: approval to publish global contact details in the preview — sourced boolean `true` for this snapshot preview under the owner show-as-is decision (NOT approved publication; publication stays "snapshot-preview"). The boolean type is preserved; see work-status/ST-005.md. */
  contactPublicationApproval: EvidenceField<boolean>;
  /** Head-office telefax — sourced snapshot-preview, transcribed exactly as published in §15 (spacing preserved). */
  hqTelefax: EvidenceField<string>;
  /** Head-office address wording — sourced snapshot-preview; primary is the footer wording (the §15 wording differs and is not chosen). */
  hqAddressWording: EvidenceField<string>;
  /** Public enquiry postal address — sourced snapshot-preview, footer wording as published. */
  enquiryAddress: EvidenceField<string>;
  /** Public enquiry email address — sourced snapshot-preview; header, footer, and §15 agree exactly. */
  enquiryEmail: EvidenceField<string>;
  /** Local logo asset — sourced snapshot-preview local path, converted only after a local file under `site/public/assets/` was verified at runtime against the assets-domain `asset-logo-01` record. Issue defined in assets domain (M, ST-010); retained there. */
  logo: EvidenceField<string>;
  /** Header social profile links — sourced snapshot-preview, the header's live profile URLs exactly as published (footer "#" placeholders stay excluded). */
  headerSocialProfiles: EvidenceField<string[]>;
  /** Owner-approved preview/privacy notice — missing. */
  privacyNotice: EvidenceField<string>;
  /** Named staff contact details — withheld. §15 publishes no named head-office contacts (its accordion bodies are empty in the source), and this single-string field cannot faithfully carry invented summaries; facility-level contacts are the facilities domain's lane. */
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
    status: "sourced",
    // Primary (owner show-as-is decision): exact wording shared by the
    // footer Contact Info line and the §15 Head office phone line.
    // The sub-page header shows the same number in international
    // format; the different home-header number is not chosen here.
    value: "044-24612829",
    sourceRefs: [HEADER_TOP_BAR, FOOTER_CONTACT_INFO, CONTACT_HEAD_OFFICE],
    publication: "snapshot-preview",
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
    status: "sourced",
    // Approval-state gate, NOT a captured value: `true` records only
    // that the owner show-as-is decision permits displaying the
    // captured contact details in this local snapshot preview.
    // Publication remains "snapshot-preview" (never "approved");
    // approved-publication confirmation stays with the tracker issue.
    value: true,
    sourceRefs: [
      {
        document: "work-status/deployment-decisions.md",
        section: "FINAL local-only / show-as-is decision",
      },
      CONTACT_HEAD_OFFICE,
    ],
    publication: "snapshot-preview",
  },
  hqTelefax: {
    status: "sourced",
    // §15 Head office telefax line, transcribed exactly (including
    // the space before the hyphen as published).
    value: "044 -24613245",
    sourceRefs: [CONTACT_HEAD_OFFICE],
    publication: "snapshot-preview",
  },
  hqAddressWording: {
    status: "sourced",
    // Primary (owner show-as-is decision): footer Contact Info
    // wording, transcribed exactly. The differing §15 head-office
    // wording (prefixed fragment, trailing period) is not chosen.
    value:
      "Level 4, 153 (Old 82) Santhome High Road, Raja Annamalaipuram, Chennai, Tamil Nadu – 600028",
    sourceRefs: [FOOTER_CONTACT_INFO, CONTACT_HEAD_OFFICE],
    publication: "snapshot-preview",
  },
  enquiryAddress: {
    status: "sourced",
    // Footer Contact Info address wording, transcribed exactly (the
    // published enquiry postal address in the footer; §15 agrees on
    // the same street address apart from its prefixed fragment).
    value:
      "Level 4, 153 (Old 82) Santhome High Road, Raja Annamalaipuram, Chennai, Tamil Nadu – 600028",
    sourceRefs: [FOOTER_CONTACT_INFO, CONTACT_HEAD_OFFICE],
    publication: "snapshot-preview",
  },
  enquiryEmail: {
    status: "sourced",
    // Header top-bar, footer, and §15 Head office email lines agree
    // exactly; transcribed as published.
    value: "sattvacorporate@sattva.in",
    sourceRefs: [HEADER_TOP_BAR, FOOTER_CONTACT_INFO, CONTACT_HEAD_OFFICE],
    publication: "snapshot-preview",
  },
  logo: {
    status: "sourced",
    // Local authorised copy verified at runtime under
    // `site/public/assets/brand/logo.png` (matching the assets-domain
    // `asset-logo-01` available record's localPath, dimensions, and
    // source reference). No remote logo URL is carried as the value;
    // the assets-owned brand issue stays registered in its domain.
    value: "/assets/brand/logo.png",
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Header top bar (logo reference)",
      },
    ],
    publication: "snapshot-preview",
  },
  headerSocialProfiles: {
    status: "sourced",
    // Header top-bar live profile URLs, transcribed exactly in source
    // order (YouTube, Instagram, X). The footer placeholder icons
    // linking to "#" are NOT carried here (exclusion stands).
    value: [
      "https://www.youtube.com/@sattvalogisticspvtltd5223",
      "https://www.instagram.com/sattva.logistics?igsh=em9kbjNdW1lcnRo",
      "https://x.com/sattvalogroup?s=21",
    ],
    sourceRefs: [
      {
        document: "sattva-website-content.md",
        section: "Global header, navigation and footer — Header top bar (social links)",
      },
    ],
    publication: "snapshot-preview",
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
 * OWNER SHOW-AS-IS UPDATE (2026-12-05): the converted fields
 * (`primaryPhone`, `contactPublicationApproval`, `hqTelefax`,
 * `hqAddressWording`, `enquiryAddress`, `enquiryEmail`,
 * `headerSocialProfiles`, and `logo`) remain in this walk as sourced
 * `snapshot-preview` entries with their existing stable fieldPaths.
 * Their claimKinds are deliberately KEPT honest — contact/identity
 * are high-risk kinds — so `validateEvidenceFields` would normally
 * REJECT snapshot-preview display of the converted contact/identity
 * fields (it requires approval). Display proceeds solely under the
 * owner's show-as-is decision for this local preview; publication is
 * NOT "approved", and consumers must not treat these snapshot values
 * as approved current claims. The corresponding tracker issues stay
 * registered in `./issues.ts`, dispositioned there by explicit
 * snapshot-display exclusions (exactly-one-disposition rule: sourced
 * fields emit no marker). Reclassifying the kinds to `descriptive`
 * to make the validator pass was rejected as dishonest for contact /
 * address claims; reconciliation of the validator rule is a
 * coordinator follow-up (see work-status/ST-005.md).
 *
 * Claim-kind note: `displayName` is descriptive snapshot wordmark text
 * only. Consumers must not reclassify it as an identity/legal claim
 * without actual approval evidence (see the legal-entity issue).
 *
 * Cross-domain note: the logo entry uses the assets-domain field path
 * (`assets.asset-logo-01`) listed by the assets-owned brand issue, so
 * `validateFieldIssueReferences(GLOBAL_EVIDENCE_FIELDS, ALL_ISSUES)`
 * passes against the merged registry. Validate the logo entry (and
 * the brand snapshot-display exclusion in `./issues.ts`) against the
 * merged registry, not against `GLOBAL_ISSUES` alone (the brand
 * issue is not defined in the global domain). Access the field itself
 * via `GLOBAL_CONTENT.logo`.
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
