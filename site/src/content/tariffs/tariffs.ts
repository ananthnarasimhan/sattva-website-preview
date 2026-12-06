/**
 * ST-009 (Agent T) — the complete 13-document tariff inventory.
 *
 * Exactly 13 TariffRecord objects (T01–T13 in work-status/ST-009.md):
 * Manali ×3, Vichoor ×3, Ambur ×1, Visakhapatnam ×2, Arakkonam ×1,
 * Pondicherry ×1, Bengaluru ×2. Source: sattva-website-content.md
 * Appendix A (lines 1161–1197) + per-location blocks; corrections per
 * action_tobe_performed_final.md ACT-006 and RB-06/07/08.
 *
 * HARD RULES honoured here (stories ST-009, RB-06/07/08; owner decision
 * 2026-12-05 "show all existing data as-is" for display only):
 *  - NO rates or tariff tables are transcribed or carried in this file.
 *  - NO invented facts: display conversions use only sourced tokens,
 *    source-page contexts and the owner decision itself. Every
 *    `applicability` field carries the sourced snapshot sentence
 *    APPLICABILITY_AS_PUBLISHED (below), which states business
 *    confirmation is still pending; the per-document
 *    DATA-TARIFFS-*-APPROVAL issues and parent DATA-TARIFFS-APPROVAL
 *    remain registered in ./issues.ts (all 45 issues kept).
 *  - A filename date token (`filenameDateToken`, verbatim) is NEVER
 *    promoted to a certified effective date. The displayed document
 *    date (`observedDocumentDateField`) is a sourced snapshot value
 *    labelled "(per filename)" from that token for most records, an
 *    absence sentence for T10, the verbatim ambiguous token for T11,
 *    and — T12 only — document-content effective 01-08-2026 (RB-07)
 *    with its filename token noted. The core `observedDocumentDate`
 *    plain field stays present only for T12; all other core internal
 *    dates stay absent (incl. T13).
 *  - No authorised local binary exists for any record (none supplied),
 *    so every `localBinary` stays unresolved and `checksum` is omitted.
 *    T13's reader-service 422 does NOT prove the origin file is broken
 *    (RB-07); its binary issue is the existing DATA-TARIFFS-BENGALURU-BOND.
 *  - Commented-out Bengaluru PDFs and legacy leads (chennai-stv.pdf etc.)
 *    are EXCLUDED from this inventory — see work-status/ST-009.md only.
 *
 * Contract note: the frozen TariffRecord (contracts/tariff.ts) has no
 * filename-token, document-type-evidence, or internal-date-evidence
 * fields, so those are carried on the TariffInventoryRecord extension
 * below (core contract fields unchanged and present on every record).
 * Field paths follow the validator convention `${recordId}.<field>`:
 *   .localBinary .applicability .observedDocumentDate .documentType
 *   .facilityClassification .filenameDateToken
 * Every unresolved field references a real issue in ./issues.ts whose
 * fieldPaths include that path.
 */
import type { EvidenceField, UnresolvedFieldStatus } from "../../contracts/evidence-field";
import type { TariffRecord } from "../../contracts/tariff";
import type { SourceRef } from "../../contracts/source-ref";

/**
 * A TariffRecord plus the ST-009 evidence separation the frozen contract
 * cannot express: verbatim filename date token, internal-date evidence,
 * document-type evidence, and (T12/T13 only) facility classification.
 */
export interface TariffInventoryRecord extends TariffRecord {
  /**
   * Date-looking token taken verbatim from sourceFilename, if any.
   * Provenance only — NOT an effective date. Omitted for T10 (Arakkonam
   * filename carries no date token at all).
   */
  filenameDateToken?: string;
  /**
   * Document date as displayed (owner decision 2026-12-05). Sourced
   * snapshot values derived ONLY from sourced facts: filename date
   * tokens labelled "(per filename)" for most records, an absence
   * sentence for T10 (no token), the verbatim ambiguous token for
   * T11, and document-content effective date + filename token for
   * T12. The core `observedDocumentDate` plain field stays present
   * only for T12 (the only internally stated date); filename tokens
   * are never promoted to certified effective dates.
   */
  observedDocumentDateField: EvidenceField<string>;
  /**
   * Document-type display evidence. Sourced (snapshot-preview) enum
   * values where the source link label/filename states the type.
   * For T07/T10/T11 (core `documentType` stays "unknown" — no type
   * invented) the sourced value is a sentence naming the source-page
   * context and stating that the type is not labelled in the source.
   */
  documentTypeField: EvidenceField<string>;
  /**
   * Present only for T12/T13: sourced snapshot sentence naming both
   * published contexts (listed under ICD in Appendix A; filename
   * prefix says CFS) — the ambiguity is displayed as text, neither
   * variant chosen (owner decision 2026-12-05).
   */
  facilityClassificationField?: EvidenceField<string>;
}

function unresolved<T>(
  status: UnresolvedFieldStatus,
  issueId: string,
  sourceRefs: SourceRef[],
): EvidenceField<T> {
  return { status, issueId, sourceRefs };
}

/**
 * Owner decision 2026-12-05 ("show all existing data as-is"): applicability
 * is displayed as published on the current website in this preview, with
 * business confirmation still pending (tracked in /review/). This is a
 * snapshot-preview display sentence, not an approval claim and no
 * approvalRef is invented.
 */
const APPLICABILITY_AS_PUBLISHED =
  "As published on the current website (owner decision 2026-12-05: shown as-is in this preview; applicability pending business confirmation)";

function sourcedText(value: string, sourceRefs: SourceRef[]): EvidenceField<string> {
  return { status: "sourced", value, sourceRefs, publication: "snapshot-preview" };
}

function tariffRefs(appendixSection: string, locationSection: string, sourceUrl: string): SourceRef[] {
  return [
    { document: "sattva-website-content.md", section: appendixSection, sourceUrl },
    { document: "sattva-website-content.md", section: locationSection, sourceUrl },
  ];
}

// ------------------------------------------------------------------ T01
const T01_URL = "https://sattva.in/images/pdf/manali/STV-IMPORT-EXPORT-TARIFF-NOV-2026.pdf";
const T01_REFS = tariffRefs(
  "Appendix A — CFS Manali (line 1167)",
  "Per-location block: Manali, Chennai (lines 520–526)",
  T01_URL,
);

const T02_URL = "https://sattva.in/images/pdf/manali/STV-BOND-TARIFF-NOV-2026.pdf";
const T02_REFS = tariffRefs(
  "Appendix A — CFS Manali (line 1168)",
  "Per-location block: Manali, Chennai (lines 520–526)",
  T02_URL,
);

const T03_URL = "https://sattva.in/images/pdf/manali/STV-LCL-TARIFF-NOV-2026.pdf";
const T03_REFS = tariffRefs(
  "Appendix A — CFS Manali (line 1169)",
  "Per-location block: Manali, Chennai (lines 520–526)",
  T03_URL,
);

const T04_URL = "https://sattva.in/images/pdf/vichoor/SLP-IMPORT-EXPORT-TARIFF-NOV-2026.pdf";
const T04_REFS = tariffRefs(
  "Appendix A — CFS Vichoor (line 1173)",
  "Per-location block: Vichoor, Chennai (lines 565–571)",
  T04_URL,
);

const T05_URL = "https://sattva.in/images/pdf/vichoor/SLP-BOND-TARIFF-NOV-2026.pdf";
const T05_REFS = tariffRefs(
  "Appendix A — CFS Vichoor (line 1174)",
  "Per-location block: Vichoor, Chennai (lines 565–571)",
  T05_URL,
);

const T06_URL = "https://sattva.in/images/pdf/vichoor/SLP-LCL-TARIFF-NOV-2026.pdf";
const T06_REFS = tariffRefs(
  "Appendix A — CFS Vichoor (line 1175)",
  "Per-location block: Vichoor, Chennai (lines 565–571)",
  T06_URL,
);

const T07_URL = "https://sattva.in/images/pdf/AMBUR-TARIFF-2025.pdf";
const T07_REFS = tariffRefs(
  "Appendix A — CFS Ambur (line 1179)",
  "Per-location block: Ambur (lines 610–612)",
  T07_URL,
);

const T08_URL = "https://sattva.in/images/pdf/VISAKHA-IMPORT-AND-EXPORT-TARIFF-WEF19-08-24.pdf";
const T08_REFS = tariffRefs(
  "Appendix A — CFS Visakhapatnam (line 1183)",
  "Per-location block: Visakhapatnam (lines 651–656)",
  T08_URL,
);

const T09_URL = "https://sattva.in/images/pdf/VISAKHA-BOND-TARIFF-WEF-19-08-24.pdf";
const T09_REFS = tariffRefs(
  "Appendix A — CFS Visakhapatnam (line 1184)",
  "Per-location block: Visakhapatnam (lines 651–656)",
  T09_URL,
);

const T10_URL = "https://sattva.in/images/pdf/Arakkonam.pdf";
const T10_REFS = tariffRefs(
  "Appendix A — ICD Arakkonam (line 1188)",
  "Per-location block: Arakkonam / SICAL SATTVA ICD (lines 722–724)",
  T10_URL,
);

const T11_URL = "https://sattva.in/images/pdf/pondy-icd/ICD-PONDY-TARIFF-4-21.pdf";
const T11_REFS = tariffRefs(
  "Appendix A — ICD Pondicherry (line 1192)",
  "Per-location block: Pondicherry (lines 770–772)",
  T11_URL,
);

const T12_URL = "https://sattva.in/images/pdf/bengaluru/SATTVA-CFS-BANGALORE%20TARIFF-WEF-01-06-25.pdf";
const T12_REFS: SourceRef[] = [
  ...tariffRefs(
    "Appendix A — ICD Bengaluru (line 1196)",
    "Per-location block: Bengaluru (lines 808–813)",
    T12_URL,
  ),
  {
    document: "action_tobe_performed_final.md",
    section: "RB-07 (line 64); ACT-006 (lines 143–148)",
    sourceUrl: T12_URL,
  },
];

const T13_URL = "https://sattva.in/images/pdf/bengaluru/SATTVA-CFS-BANGALORE-BOND-TARIFF-WEF-01-06-25.pdf";
const T13_REFS: SourceRef[] = [
  ...tariffRefs(
    "Appendix A — ICD Bengaluru (line 1197)",
    "Per-location block: Bengaluru (lines 808–813)",
    T13_URL,
  ),
  {
    document: "action_tobe_performed_final.md",
    section: "RB-07 (line 64); ACT-006 (lines 143–148)",
    sourceUrl: T13_URL,
  },
];

/**
 * Exactly 13 records. Count: Manali ×3 (T01–T03), Vichoor ×3 (T04–T06),
 * Ambur ×1 (T07), Visakhapatnam ×2 (T08–T09), Arakkonam ×1 (T10),
 * Pondicherry ×1 (T11), Bengaluru ×2 (T12–T13) = 13.
 * `facilityCandidateId` follows the facility.ts convention
 * ("facility-<geography>"); Agent L owns the candidate records (ST-007).
 */
export const TARIFF_RECORDS: TariffInventoryRecord[] = [
  // ---------------------------------------------------------- T01 Manali
  {
    id: "tariff-manali-import-export",
    facilityCandidateId: "facility-manali",
    documentType: "import-export",
    sourceUrl: T01_URL,
    sourceFilename: "STV-IMPORT-EXPORT-TARIFF-NOV-2026.pdf",
    filenameDateToken: "NOV-2026",
    // No internal date stated in sources; displayed date is the filename token, labelled as such.
    observedDocumentDateField: sourcedText("Nov 2026 (per filename)", T01_REFS),
    documentTypeField: {
      status: "sourced",
      value: "import-export",
      sourceRefs: T01_REFS,
      publication: "snapshot-preview",
    },
    localBinary: unresolved(
      "missing",
      "DATA-TARIFFS-MANALI-IMPORT-EXPORT-BINARY",
      T01_REFS,
    ),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T01_REFS),
    sourceRefs: T01_REFS,
  },
  // ----------------------------------------------------------- T02 Manali
  {
    id: "tariff-manali-bond",
    facilityCandidateId: "facility-manali",
    documentType: "bond",
    sourceUrl: T02_URL,
    sourceFilename: "STV-BOND-TARIFF-NOV-2026.pdf",
    filenameDateToken: "NOV-2026",
    observedDocumentDateField: sourcedText("Nov 2026 (per filename)", T02_REFS),
    documentTypeField: {
      status: "sourced",
      value: "bond",
      sourceRefs: T02_REFS,
      publication: "snapshot-preview",
    },
    localBinary: unresolved("missing", "DATA-TARIFFS-MANALI-BOND-BINARY", T02_REFS),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T02_REFS),
    sourceRefs: T02_REFS,
  },
  // ------------------------------------------------------------- T03 Manali
  {
    id: "tariff-manali-lcl",
    facilityCandidateId: "facility-manali",
    documentType: "lcl",
    sourceUrl: T03_URL,
    sourceFilename: "STV-LCL-TARIFF-NOV-2026.pdf",
    filenameDateToken: "NOV-2026",
    observedDocumentDateField: sourcedText("Nov 2026 (per filename)", T03_REFS),
    documentTypeField: {
      status: "sourced",
      value: "lcl",
      sourceRefs: T03_REFS,
      publication: "snapshot-preview",
    },
    localBinary: unresolved("missing", "DATA-TARIFFS-MANALI-LCL-BINARY", T03_REFS),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T03_REFS),
    sourceRefs: T03_REFS,
  },
  // ---------------------------------------------------------- T04 Vichoor
  {
    id: "tariff-vichoor-import-export",
    facilityCandidateId: "facility-vichoor",
    documentType: "import-export",
    sourceUrl: T04_URL,
    sourceFilename: "SLP-IMPORT-EXPORT-TARIFF-NOV-2026.pdf",
    filenameDateToken: "NOV-2026",
    observedDocumentDateField: sourcedText("Nov 2026 (per filename)", T04_REFS),
    documentTypeField: {
      status: "sourced",
      value: "import-export",
      sourceRefs: T04_REFS,
      publication: "snapshot-preview",
    },
    localBinary: unresolved(
      "missing",
      "DATA-TARIFFS-VICHOOR-IMPORT-EXPORT-BINARY",
      T04_REFS,
    ),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T04_REFS),
    sourceRefs: T04_REFS,
  },
  // ----------------------------------------------------------- T05 Vichoor
  {
    id: "tariff-vichoor-bond",
    facilityCandidateId: "facility-vichoor",
    documentType: "bond",
    sourceUrl: T05_URL,
    sourceFilename: "SLP-BOND-TARIFF-NOV-2026.pdf",
    filenameDateToken: "NOV-2026",
    observedDocumentDateField: sourcedText("Nov 2026 (per filename)", T05_REFS),
    documentTypeField: {
      status: "sourced",
      value: "bond",
      sourceRefs: T05_REFS,
      publication: "snapshot-preview",
    },
    localBinary: unresolved("missing", "DATA-TARIFFS-VICHOOR-BOND-BINARY", T05_REFS),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T05_REFS),
    sourceRefs: T05_REFS,
  },
  // ------------------------------------------------------------- T06 Vichoor
  {
    id: "tariff-vichoor-lcl",
    facilityCandidateId: "facility-vichoor",
    documentType: "lcl",
    sourceUrl: T06_URL,
    sourceFilename: "SLP-LCL-TARIFF-NOV-2026.pdf",
    filenameDateToken: "NOV-2026",
    observedDocumentDateField: sourcedText("Nov 2026 (per filename)", T06_REFS),
    documentTypeField: {
      status: "sourced",
      value: "lcl",
      sourceRefs: T06_REFS,
      publication: "snapshot-preview",
    },
    localBinary: unresolved("missing", "DATA-TARIFFS-VICHOOR-LCL-BINARY", T06_REFS),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T06_REFS),
    sourceRefs: T06_REFS,
  },
  // -------------------------------------------------------------- T07 Ambur
  {
    id: "tariff-ambur",
    facilityCandidateId: "facility-ambur",
    // Source label is only "Check our Tariffs" — type not stated.
    documentType: "unknown",
    sourceUrl: T07_URL,
    sourceFilename: "AMBUR-TARIFF-2025.pdf",
    filenameDateToken: "2025",
    observedDocumentDateField: sourcedText("2025 (per filename)", T07_REFS),
    documentTypeField: sourcedText(
      "Tariff (Ambur CFS page — type not labelled in source)",
      T07_REFS,
    ),
    localBinary: unresolved("missing", "DATA-TARIFFS-AMBUR-TARIFF-BINARY", T07_REFS),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T07_REFS),
    sourceRefs: T07_REFS,
  },
  // --------------------------------------------------- T08 Visakhapatnam
  {
    id: "tariff-visakhapatnam-import-export",
    facilityCandidateId: "facility-visakhapatnam",
    documentType: "import-export",
    sourceUrl: T08_URL,
    sourceFilename: "VISAKHA-IMPORT-AND-EXPORT-TARIFF-WEF19-08-24.pdf",
    filenameDateToken: "WEF19-08-24",
    observedDocumentDateField: sourcedText("WEF19-08-24 (per filename)", T08_REFS),
    documentTypeField: {
      status: "sourced",
      value: "import-export",
      sourceRefs: T08_REFS,
      publication: "snapshot-preview",
    },
    localBinary: unresolved(
      "missing",
      "DATA-TARIFFS-VISAKHAPATNAM-IMPORT-EXPORT-BINARY",
      T08_REFS,
    ),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T08_REFS),
    sourceRefs: T08_REFS,
  },
  // --------------------------------------------------- T09 Visakhapatnam
  {
    id: "tariff-visakhapatnam-bond",
    facilityCandidateId: "facility-visakhapatnam",
    documentType: "bond",
    sourceUrl: T09_URL,
    sourceFilename: "VISAKHA-BOND-TARIFF-WEF-19-08-24.pdf",
    filenameDateToken: "WEF-19-08-24",
    observedDocumentDateField: sourcedText("WEF-19-08-24 (per filename)", T09_REFS),
    documentTypeField: {
      status: "sourced",
      value: "bond",
      sourceRefs: T09_REFS,
      publication: "snapshot-preview",
    },
    localBinary: unresolved(
      "missing",
      "DATA-TARIFFS-VISAKHAPATNAM-BOND-BINARY",
      T09_REFS,
    ),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T09_REFS),
    sourceRefs: T09_REFS,
  },
  // ---------------------------------------------------------- T10 Arakkonam
  {
    id: "tariff-arakkonam",
    facilityCandidateId: "facility-arakkonam",
    // Source label is only "Check our Tariffs" — type not stated.
    documentType: "unknown",
    sourceUrl: T10_URL,
    sourceFilename: "Arakkonam.pdf",
    // No filenameDateToken: the filename carries no date token at all.
    observedDocumentDateField: sourcedText("No date in source filename", T10_REFS),
    documentTypeField: sourcedText(
      "Tariff (Arakkonam ICD page — type not labelled in source)",
      T10_REFS,
    ),
    localBinary: unresolved("missing", "DATA-TARIFFS-ARAKKONAM-TARIFF-BINARY", T10_REFS),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T10_REFS),
    sourceRefs: T10_REFS,
  },
  // -------------------------------------------------------- T11 Pondicherry
  {
    id: "tariff-pondicherry",
    facilityCandidateId: "facility-pondicherry",
    // Source label is only "Check our Tariffs" — type not stated.
    documentType: "unknown",
    sourceUrl: T11_URL,
    sourceFilename: "ICD-PONDY-TARIFF-4-21.pdf",
    // Ambiguous token kept verbatim; do not infer a date from it.
    filenameDateToken: "4-21",
    observedDocumentDateField: sourcedText("4-21 (per filename, ambiguous)", T11_REFS),
    documentTypeField: sourcedText(
      "Tariff (Pondicherry ICD page — type not labelled in source)",
      T11_REFS,
    ),
    localBinary: unresolved(
      "missing",
      "DATA-TARIFFS-PONDICHERRY-TARIFF-BINARY",
      T11_REFS,
    ),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T11_REFS),
    sourceRefs: T11_REFS,
  },
  // --------------------------------------------------------- T12 Bengaluru
  {
    id: "tariff-bengaluru-import-export",
    facilityCandidateId: "facility-bengaluru",
    documentType: "import-export",
    // Original source URL as sourced, including the %20 encoding;
    // the literal-space filename is kept in sourceFilename below.
    sourceUrl: T12_URL,
    sourceFilename: "SATTVA-CFS-BANGALORE TARIFF-WEF-01-06-25.pdf",
    filenameDateToken: "WEF-01-06-25",
    // ONLY record with sourced internal-date content: the readable
    // %20 content is effective 01-08-2026 (RB-07), which mismatches
    // the June-2025 filename token — mismatch issue stays registered
    // in ./issues.ts, and the token is NOT promoted to an effective
    // date. The displayed value names both facts instead of a marker;
    // it is snapshot provenance of reader content, not approval.
    observedDocumentDate: "01-08-2026",
    observedDocumentDateField: {
      status: "sourced",
      value:
        "Effective 01-08-2026 per document content; filename token Jun 2025 (WEF-01-06-25)",
      sourceRefs: T12_REFS,
      publication: "snapshot-preview",
    },
    documentTypeField: {
      status: "sourced",
      value: "import-export",
      sourceRefs: T12_REFS,
      publication: "snapshot-preview",
    },
    facilityClassificationField: sourcedText(
      "Listed under ICD (Appendix A); filename prefix says CFS",
      T12_REFS,
    ),
    localBinary: unresolved(
      "missing",
      "DATA-TARIFFS-BENGALURU-IMPORT-EXPORT-BINARY",
      T12_REFS,
    ),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T12_REFS),
    sourceRefs: T12_REFS,
  },
  // ----------------------------------------------------------- T13 Bengaluru
  {
    id: "tariff-bengaluru-bond",
    facilityCandidateId: "facility-bengaluru",
    documentType: "bond",
    sourceUrl: T13_URL,
    sourceFilename: "SATTVA-CFS-BANGALORE-BOND-TARIFF-WEF-01-06-25.pdf",
    filenameDateToken: "WEF-01-06-25",
    // Core internal date stays absent (not stated); the displayed
    // date is sourced only from the filename token, per above. The
    // reader-service 422 on this document does not prove the origin
    // file is broken (RB-07).
    observedDocumentDateField: sourcedText("WEF-01-06-25 (per filename)", T13_REFS),
    documentTypeField: {
      status: "sourced",
      value: "bond",
      sourceRefs: T13_REFS,
      publication: "snapshot-preview",
    },
    facilityClassificationField: sourcedText(
      "Listed under ICD (Appendix A); filename prefix says CFS",
      T13_REFS,
    ),
    // Existing stories.md §4 issue: readable verified PDF required;
    // inspect the real binary/content-type/rendering before any
    // failure claim about the origin file.
    localBinary: unresolved("missing", "DATA-TARIFFS-BENGALURU-BOND", T13_REFS),
    applicability: sourcedText(APPLICABILITY_AS_PUBLISHED, T13_REFS),
    sourceRefs: T13_REFS,
  },
];

/** Look up one inventory record by its stable record ID. */
export function getTariffRecordById(id: string): TariffInventoryRecord | undefined {
  return TARIFF_RECORDS.find((record) => record.id === id);
}

/** All inventory records sourced under one facility candidate, in T01–T13 order. */
export function getTariffRecordsByFacilityCandidateId(
  facilityCandidateId: string,
): TariffInventoryRecord[] {
  return TARIFF_RECORDS.filter((record) => record.facilityCandidateId === facilityCandidateId);
}
