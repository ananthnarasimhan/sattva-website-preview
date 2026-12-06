/**
 * ST-009 (Agent T) — tariff-domain DataIssue records.
 *
 * Naming scheme (retaining parent DATA-TARIFFS-APPROVAL, stories.md §4):
 *  - Parent group issue: DATA-TARIFFS-APPROVAL (all 13 applicability paths).
 *  - Per-document bases (prep/ST-009-tariff-inventory.md §4):
 *      T01 DATA-TARIFFS-MANALI-IMPORT-EXPORT      T08 DATA-TARIFFS-VISAKHAPATNAM-IMPORT-EXPORT
 *      T02 DATA-TARIFFS-MANALI-BOND               T09 DATA-TARIFFS-VISAKHAPATNAM-BOND
 *      T03 DATA-TARIFFS-MANALI-LCL                T10 DATA-TARIFFS-ARAKKONAM-TARIFF
 *      T04 DATA-TARIFFS-VICHOOR-IMPORT-EXPORT     T11 DATA-TARIFFS-PONDICHERRY-TARIFF
 *      T05 DATA-TARIFFS-VICHOOR-BOND              T12 DATA-TARIFFS-BENGALURU-IMPORT-EXPORT
 *      T06 DATA-TARIFFS-VICHOOR-LCL               T13 DATA-TARIFFS-BENGALURU-BOND (existing)
 *      T07 DATA-TARIFFS-AMBUR-TARIFF
 *  - Sub-fields where apt: `<BASE>-APPROVAL` (applicability, all 13),
 *    `<BASE>-BINARY` (authorised local copy, T01–T12; for T13 the
 *    existing base ID DATA-TARIFFS-BENGALURU-BOND is itself the binary
 *    issue), `<BASE>-DATE` (internal document date, all except T12),
 *    `<BASE>-TYPE` (document type for T07/T10/T11; CFS-vs-ICD facility
 *    classification for T12/T13).
 *  - Plus DATA-TARIFFS-BENGALURU-IMPORT-DATE-MISMATCH for T12, whose
 *    reader-observed internal date conflicts with its filename token.
 *
 * Total: 1 parent + 13 approval + 13 binary + 12 date + 5 type + 1 mismatch = 45 issues.
 * Owner decision 2026-12-05 ("show all existing data as-is"): all 45
 * issue records below stay registered unchanged. On the tariffs page
 * the date/type/classification/applicability fields now display their
 * sourced snapshot sentences from ./tariffs.ts instead of markers;
 * only the 13 binary issues still render as markers there, because
 * no authorised local copy exists for any record.
 * Reviewers are ROLES only (no named assignees). Labels/requestedInfo are
 * public-safe: no rates, no personal contacts, no withheld values.
 * affectedRoutes = `tariffs` + the related location candidate route.
 * Every unresolved field in ./tariffs.ts references one of these issues
 * whose fieldPaths include that field's path (`${recordId}.<field>`).
 * The two group/conflict issues without a single unresolved contract field
 * (parent DATA-TARIFFS-APPROVAL, T12 date mismatch) list their field paths
 * for ST-016 to render as markers at page/record level.
 */
import type { DataIssue } from "../../contracts/data-issue";
import type { SourceRef } from "../../contracts/source-ref";

function refs(section: string, sourceUrl: string): SourceRef[] {
  return [{ document: "sattva-website-content.md", section, sourceUrl }];
}

const ACT006: SourceRef[] = [
  { document: "action_tobe_performed_final.md", section: "ACT-006 (lines 143–148); RB-06 (line 63)" },
];

const T01_REFS = refs(
  "Appendix A — CFS Manali (line 1167); per-location Manali block (lines 520–526)",
  "https://sattva.in/images/pdf/manali/STV-IMPORT-EXPORT-TARIFF-NOV-2026.pdf",
);
const T02_REFS = refs(
  "Appendix A — CFS Manali (line 1168); per-location Manali block (lines 520–526)",
  "https://sattva.in/images/pdf/manali/STV-BOND-TARIFF-NOV-2026.pdf",
);
const T03_REFS = refs(
  "Appendix A — CFS Manali (line 1169); per-location Manali block (lines 520–526)",
  "https://sattva.in/images/pdf/manali/STV-LCL-TARIFF-NOV-2026.pdf",
);
const T04_REFS = refs(
  "Appendix A — CFS Vichoor (line 1173); per-location Vichoor block (lines 565–571)",
  "https://sattva.in/images/pdf/vichoor/SLP-IMPORT-EXPORT-TARIFF-NOV-2026.pdf",
);
const T05_REFS = refs(
  "Appendix A — CFS Vichoor (line 1174); per-location Vichoor block (lines 565–571)",
  "https://sattva.in/images/pdf/vichoor/SLP-BOND-TARIFF-NOV-2026.pdf",
);
const T06_REFS = refs(
  "Appendix A — CFS Vichoor (line 1175); per-location Vichoor block (lines 565–571)",
  "https://sattva.in/images/pdf/vichoor/SLP-LCL-TARIFF-NOV-2026.pdf",
);
const T07_REFS = refs(
  "Appendix A — CFS Ambur (line 1179); per-location Ambur block (lines 610–612)",
  "https://sattva.in/images/pdf/AMBUR-TARIFF-2025.pdf",
);
const T08_REFS = refs(
  "Appendix A — CFS Visakhapatnam (line 1183); per-location Visakhapatnam block (lines 651–656)",
  "https://sattva.in/images/pdf/VISAKHA-IMPORT-AND-EXPORT-TARIFF-WEF19-08-24.pdf",
);
const T09_REFS = refs(
  "Appendix A — CFS Visakhapatnam (line 1184); per-location Visakhapatnam block (lines 651–656)",
  "https://sattva.in/images/pdf/VISAKHA-BOND-TARIFF-WEF-19-08-24.pdf",
);
const T10_REFS = refs(
  "Appendix A — ICD Arakkonam (line 1188); per-location Arakkonam block (lines 722–724)",
  "https://sattva.in/images/pdf/Arakkonam.pdf",
);
const T11_REFS = refs(
  "Appendix A — ICD Pondicherry (line 1192); per-location Pondicherry block (lines 770–772)",
  "https://sattva.in/images/pdf/pondy-icd/ICD-PONDY-TARIFF-4-21.pdf",
);
const T12_REFS = refs(
  "Appendix A — ICD Bengaluru (line 1196); per-location Bengaluru block (lines 808–813)",
  "https://sattva.in/images/pdf/bengaluru/SATTVA-CFS-BANGALORE%20TARIFF-WEF-01-06-25.pdf",
);
const T13_REFS = refs(
  "Appendix A — ICD Bengaluru (line 1197); per-location Bengaluru block (lines 808–813)",
  "https://sattva.in/images/pdf/bengaluru/SATTVA-CFS-BANGALORE-BOND-TARIFF-WEF-01-06-25.pdf",
);
const RB07_REFS: SourceRef[] = [
  ...T12_REFS,
  {
    document: "action_tobe_performed_final.md",
    section: "RB-07 (line 64); ACT-006 (lines 143–148)",
    sourceUrl:
      "https://sattva.in/images/pdf/bengaluru/SATTVA-CFS-BANGALORE%20TARIFF-WEF-01-06-25.pdf",
  },
];

const ALL_TARIFF_REFS: SourceRef[] = [
  { document: "sattva-website-content.md", section: "Appendix A — All tariff PDF links (lines 1161–1197)" },
  { document: "action_tobe_performed_final.md", section: "ACT-006 (lines 143–148); RB-06 (line 63); RB-07 (line 64); RB-08 (line 65)" },
  { document: "stories.md", section: "§4 DATA-TARIFFS-APPROVAL (line 184); ST-009 (lines 392–404)" },
];

export const issues: DataIssue[] = [
  // ------------------------------------------------------- parent group
  {
    id: "DATA-TARIFFS-APPROVAL",
    label: "approved applicability, type/effective date and owner for each tariff document",
    fieldPaths: [
      "tariff-manali-import-export.applicability",
      "tariff-manali-bond.applicability",
      "tariff-manali-lcl.applicability",
      "tariff-vichoor-import-export.applicability",
      "tariff-vichoor-bond.applicability",
      "tariff-vichoor-lcl.applicability",
      "tariff-ambur.applicability",
      "tariff-visakhapatnam-import-export.applicability",
      "tariff-visakhapatnam-bond.applicability",
      "tariff-arakkonam.applicability",
      "tariff-pondicherry.applicability",
      "tariff-bengaluru-import-export.applicability",
      "tariff-bengaluru-bond.applicability",
    ],
    status: "needs-confirmation",
    requestedInfo:
      "Parent group issue retained for the 13 per-document children below: approved applicability, exact type/effective date, publication status and owner for each linked tariff document. An old filename/date alone does not prove expiry or validity.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: ALL_TARIFF_REFS,
    affectedRoutes: [
      "tariffs",
      "location-manali",
      "location-vichoor",
      "location-ambur",
      "location-visakhapatnam",
      "location-arakkonam",
      "location-pondicherry",
      "location-bengaluru",
    ],
    priority: "P1",
    publicationBlocked: true,
  },

  // ---------------------------------------------------------- T01 Manali IE
  {
    id: "DATA-TARIFFS-MANALI-IMPORT-EXPORT-APPROVAL",
    label: "approved applicability for the Manali import/export tariff",
    fieldPaths: ["tariff-manali-import-export.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T01_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-manali"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-MANALI-IMPORT-EXPORT-BINARY",
    label: "authorised local copy of the Manali import/export tariff PDF",
    fieldPaths: ["tariff-manali-import-export.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T01_REFS,
    affectedRoutes: ["tariffs", "location-manali"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-MANALI-IMPORT-EXPORT-DATE",
    label: "document date stated in the Manali import/export tariff",
    fieldPaths: ["tariff-manali-import-export.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The filename token alone is not an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T01_REFS,
    affectedRoutes: ["tariffs", "location-manali"],
    priority: "P1",
    publicationBlocked: true,
  },

  // ------------------------------------------------------------- T02 Manali bond
  {
    id: "DATA-TARIFFS-MANALI-BOND-APPROVAL",
    label: "approved applicability for the Manali bond tariff",
    fieldPaths: ["tariff-manali-bond.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T02_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-manali"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-MANALI-BOND-BINARY",
    label: "authorised local copy of the Manali bond tariff PDF",
    fieldPaths: ["tariff-manali-bond.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T02_REFS,
    affectedRoutes: ["tariffs", "location-manali"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-MANALI-BOND-DATE",
    label: "document date stated in the Manali bond tariff",
    fieldPaths: ["tariff-manali-bond.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The filename token alone is not an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T02_REFS,
    affectedRoutes: ["tariffs", "location-manali"],
    priority: "P1",
    publicationBlocked: true,
  },

  // --------------------------------------------------------------- T03 Manali LCL
  {
    id: "DATA-TARIFFS-MANALI-LCL-APPROVAL",
    label: "approved applicability for the Manali LCL tariff",
    fieldPaths: ["tariff-manali-lcl.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T03_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-manali"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-MANALI-LCL-BINARY",
    label: "authorised local copy of the Manali LCL tariff PDF",
    fieldPaths: ["tariff-manali-lcl.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T03_REFS,
    affectedRoutes: ["tariffs", "location-manali"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-MANALI-LCL-DATE",
    label: "document date stated in the Manali LCL tariff",
    fieldPaths: ["tariff-manali-lcl.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The filename token alone is not an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T03_REFS,
    affectedRoutes: ["tariffs", "location-manali"],
    priority: "P1",
    publicationBlocked: true,
  },

  // ---------------------------------------------------------- T04 Vichoor IE
  {
    id: "DATA-TARIFFS-VICHOOR-IMPORT-EXPORT-APPROVAL",
    label: "approved applicability for the Vichoor import/export tariff",
    fieldPaths: ["tariff-vichoor-import-export.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T04_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-vichoor"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-VICHOOR-IMPORT-EXPORT-BINARY",
    label: "authorised local copy of the Vichoor import/export tariff PDF",
    fieldPaths: ["tariff-vichoor-import-export.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T04_REFS,
    affectedRoutes: ["tariffs", "location-vichoor"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-VICHOOR-IMPORT-EXPORT-DATE",
    label: "document date stated in the Vichoor import/export tariff",
    fieldPaths: ["tariff-vichoor-import-export.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The filename token alone is not an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T04_REFS,
    affectedRoutes: ["tariffs", "location-vichoor"],
    priority: "P1",
    publicationBlocked: true,
  },

  // ------------------------------------------------------------- T05 Vichoor bond
  {
    id: "DATA-TARIFFS-VICHOOR-BOND-APPROVAL",
    label: "approved applicability for the Vichoor bond tariff",
    fieldPaths: ["tariff-vichoor-bond.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T05_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-vichoor"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-VICHOOR-BOND-BINARY",
    label: "authorised local copy of the Vichoor bond tariff PDF",
    fieldPaths: ["tariff-vichoor-bond.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T05_REFS,
    affectedRoutes: ["tariffs", "location-vichoor"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-VICHOOR-BOND-DATE",
    label: "document date stated in the Vichoor bond tariff",
    fieldPaths: ["tariff-vichoor-bond.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The filename token alone is not an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T05_REFS,
    affectedRoutes: ["tariffs", "location-vichoor"],
    priority: "P1",
    publicationBlocked: true,
  },

  // --------------------------------------------------------------- T06 Vichoor LCL
  {
    id: "DATA-TARIFFS-VICHOOR-LCL-APPROVAL",
    label: "approved applicability for the Vichoor LCL tariff",
    fieldPaths: ["tariff-vichoor-lcl.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T06_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-vichoor"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-VICHOOR-LCL-BINARY",
    label: "authorised local copy of the Vichoor LCL tariff PDF",
    fieldPaths: ["tariff-vichoor-lcl.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T06_REFS,
    affectedRoutes: ["tariffs", "location-vichoor"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-VICHOOR-LCL-DATE",
    label: "document date stated in the Vichoor LCL tariff",
    fieldPaths: ["tariff-vichoor-lcl.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The filename token alone is not an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T06_REFS,
    affectedRoutes: ["tariffs", "location-vichoor"],
    priority: "P1",
    publicationBlocked: true,
  },

  // -------------------------------------------------------------- T07 Ambur
  {
    id: "DATA-TARIFFS-AMBUR-TARIFF-APPROVAL",
    label: "approved applicability for the Ambur tariff",
    fieldPaths: ["tariff-ambur.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T07_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-ambur"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-AMBUR-TARIFF-BINARY",
    label: "authorised local copy of the Ambur tariff PDF",
    fieldPaths: ["tariff-ambur.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T07_REFS,
    affectedRoutes: ["tariffs", "location-ambur"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-AMBUR-TARIFF-DATE",
    label: "document date stated in the Ambur tariff",
    fieldPaths: ["tariff-ambur.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The filename token alone is not an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T07_REFS,
    affectedRoutes: ["tariffs", "location-ambur"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-AMBUR-TARIFF-TYPE",
    label: "tariff type of the Ambur tariff document",
    fieldPaths: ["tariff-ambur.documentType"],
    status: "missing",
    requestedInfo:
      "Confirm the type of this tariff document (for example import/export, bond or LCL). The source link label does not state a type.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T07_REFS,
    affectedRoutes: ["tariffs", "location-ambur"],
    priority: "P2",
    publicationBlocked: true,
  },

  // --------------------------------------------------- T08 Visakhapatnam IE
  {
    id: "DATA-TARIFFS-VISAKHAPATNAM-IMPORT-EXPORT-APPROVAL",
    label: "approved applicability for the Visakhapatnam import/export tariff",
    fieldPaths: ["tariff-visakhapatnam-import-export.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T08_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-visakhapatnam"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-VISAKHAPATNAM-IMPORT-EXPORT-BINARY",
    label: "authorised local copy of the Visakhapatnam import/export tariff PDF",
    fieldPaths: ["tariff-visakhapatnam-import-export.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T08_REFS,
    affectedRoutes: ["tariffs", "location-visakhapatnam"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-VISAKHAPATNAM-IMPORT-EXPORT-DATE",
    label: "document date stated in the Visakhapatnam import/export tariff",
    fieldPaths: ["tariff-visakhapatnam-import-export.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The filename token alone is not an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T08_REFS,
    affectedRoutes: ["tariffs", "location-visakhapatnam"],
    priority: "P1",
    publicationBlocked: true,
  },

  // --------------------------------------------------- T09 Visakhapatnam bond
  {
    id: "DATA-TARIFFS-VISAKHAPATNAM-BOND-APPROVAL",
    label: "approved applicability for the Visakhapatnam bond tariff",
    fieldPaths: ["tariff-visakhapatnam-bond.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T09_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-visakhapatnam"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-VISAKHAPATNAM-BOND-BINARY",
    label: "authorised local copy of the Visakhapatnam bond tariff PDF",
    fieldPaths: ["tariff-visakhapatnam-bond.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T09_REFS,
    affectedRoutes: ["tariffs", "location-visakhapatnam"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-VISAKHAPATNAM-BOND-DATE",
    label: "document date stated in the Visakhapatnam bond tariff",
    fieldPaths: ["tariff-visakhapatnam-bond.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The filename token alone is not an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T09_REFS,
    affectedRoutes: ["tariffs", "location-visakhapatnam"],
    priority: "P1",
    publicationBlocked: true,
  },

  // ---------------------------------------------------------- T10 Arakkonam
  {
    id: "DATA-TARIFFS-ARAKKONAM-TARIFF-APPROVAL",
    label: "approved applicability for the Arakkonam tariff",
    fieldPaths: ["tariff-arakkonam.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T10_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-arakkonam"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-ARAKKONAM-TARIFF-BINARY",
    label: "authorised local copy of the Arakkonam tariff PDF",
    fieldPaths: ["tariff-arakkonam.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T10_REFS,
    affectedRoutes: ["tariffs", "location-arakkonam"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-ARAKKONAM-TARIFF-DATE",
    label: "document date stated in the Arakkonam tariff",
    fieldPaths: ["tariff-arakkonam.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. This filename carries no date token, and no internal date is stated in the sources.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T10_REFS,
    affectedRoutes: ["tariffs", "location-arakkonam"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-ARAKKONAM-TARIFF-TYPE",
    label: "tariff type of the Arakkonam tariff document",
    fieldPaths: ["tariff-arakkonam.documentType"],
    status: "missing",
    requestedInfo:
      "Confirm the type of this tariff document (for example import/export, bond or LCL). The source link label does not state a type.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T10_REFS,
    affectedRoutes: ["tariffs", "location-arakkonam"],
    priority: "P2",
    publicationBlocked: true,
  },

  // -------------------------------------------------------- T11 Pondicherry
  {
    id: "DATA-TARIFFS-PONDICHERRY-TARIFF-APPROVAL",
    label: "approved applicability for the Pondicherry tariff",
    fieldPaths: ["tariff-pondicherry.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T11_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-pondicherry"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-PONDICHERRY-TARIFF-BINARY",
    label: "authorised local copy of the Pondicherry tariff PDF",
    fieldPaths: ["tariff-pondicherry.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T11_REFS,
    affectedRoutes: ["tariffs", "location-pondicherry"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-PONDICHERRY-TARIFF-DATE",
    label: "document date stated in the Pondicherry tariff",
    fieldPaths: ["tariff-pondicherry.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The ambiguous filename token alone is not an effective date and must not be decoded by inference.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T11_REFS,
    affectedRoutes: ["tariffs", "location-pondicherry"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-PONDICHERRY-TARIFF-TYPE",
    label: "tariff type of the Pondicherry tariff document",
    fieldPaths: ["tariff-pondicherry.documentType"],
    status: "missing",
    requestedInfo:
      "Confirm the type of this tariff document (for example import/export, bond or LCL). The source link label does not state a type.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T11_REFS,
    affectedRoutes: ["tariffs", "location-pondicherry"],
    priority: "P2",
    publicationBlocked: true,
  },

  // --------------------------------------------------------- T12 Bengaluru IE
  {
    id: "DATA-TARIFFS-BENGALURU-IMPORT-EXPORT-APPROVAL",
    label: "approved applicability for the Bengaluru import/export tariff",
    fieldPaths: ["tariff-bengaluru-import-export.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...RB07_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-bengaluru"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-BENGALURU-IMPORT-EXPORT-BINARY",
    label: "authorised local copy of the Bengaluru import/export tariff PDF",
    fieldPaths: ["tariff-bengaluru-import-export.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply an authorised local copy of this PDF for preview publication, or confirm it must remain unavailable. No checksum exists until a binary is supplied.",
    requestedReviewerRole: "operations lead",
    sourceRefs: RB07_REFS,
    affectedRoutes: ["tariffs", "location-bengaluru"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-BENGALURU-IMPORT-EXPORT-TYPE",
    label: "CFS or ICD classification for the Bengaluru import/export tariff",
    fieldPaths: ["tariff-bengaluru-import-export.facilityClassification"],
    status: "conflicting",
    requestedInfo:
      "Confirm whether the Bengaluru facility/document classification is CFS or ICD, reconciling the sourced filename wording with the sourced page grouping. The import/export document type itself is sourced.",
    requestedReviewerRole: "operations lead",
    sourceRefs: RB07_REFS,
    affectedRoutes: ["tariffs", "location-bengaluru"],
    priority: "P2",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-BENGALURU-IMPORT-DATE-MISMATCH",
    label: "resolution of the Bengaluru import tariff filename-date mismatch",
    fieldPaths: [
      "tariff-bengaluru-import-export.observedDocumentDate",
      "tariff-bengaluru-import-export.filenameDateToken",
    ],
    status: "conflicting",
    requestedInfo:
      "Confirm which date governs for this document — the reader-observed internal date or the filename token — and the correct filename/effective-date pair. Record the mismatch; do not promote the filename token to an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: RB07_REFS,
    affectedRoutes: ["tariffs", "location-bengaluru"],
    priority: "P1",
    publicationBlocked: false,
  },

  // ----------------------------------------------------------- T13 Bengaluru bond
  {
    id: "DATA-TARIFFS-BENGALURU-BOND",
    label: "readable verified copy of the Bengaluru bond tariff PDF",
    fieldPaths: ["tariff-bengaluru-bond.localBinary"],
    status: "missing",
    requestedInfo:
      "Supply a readable verified copy of this PDF for local publication and inspect the real binary, content type and rendering. A reader-service 422 does not prove the origin file is broken or unavailable.",
    requestedReviewerRole: "operations lead",
    sourceRefs: [...T13_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-bengaluru"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-BENGALURU-BOND-APPROVAL",
    label: "approved applicability for the Bengaluru bond tariff",
    fieldPaths: ["tariff-bengaluru-bond.applicability"],
    status: "needs-confirmation",
    requestedInfo:
      "Under parent DATA-TARIFFS-APPROVAL: certify current applicability, publication status and owner for this document. Do not infer validity from the filename alone.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: [...T13_REFS, ...ACT006],
    affectedRoutes: ["tariffs", "location-bengaluru"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-BENGALURU-BOND-DATE",
    label: "document date stated in the Bengaluru bond tariff",
    fieldPaths: ["tariff-bengaluru-bond.observedDocumentDate"],
    status: "missing",
    requestedInfo:
      "Confirm the effective/document date stated inside this tariff document. The filename token alone is not an effective date.",
    requestedReviewerRole: "finance/commercial tariff approver",
    sourceRefs: T13_REFS,
    affectedRoutes: ["tariffs", "location-bengaluru"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-TARIFFS-BENGALURU-BOND-TYPE",
    label: "CFS or ICD classification for the Bengaluru bond tariff",
    fieldPaths: ["tariff-bengaluru-bond.facilityClassification"],
    status: "conflicting",
    requestedInfo:
      "Confirm whether the Bengaluru facility/document classification is CFS or ICD, reconciling the sourced filename wording with the sourced page grouping. The bond document type itself is sourced.",
    requestedReviewerRole: "operations lead",
    sourceRefs: T13_REFS,
    affectedRoutes: ["tariffs", "location-bengaluru"],
    priority: "P2",
    publicationBlocked: true,
  },
];
