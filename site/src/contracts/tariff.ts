/**
 * Contract v1 — TariffRecord (stories.md §§3, ST-009/ST-016; RB-06/07/08).
 *
 * Separates original source identity/history from current applicability:
 * an old filename/date does NOT prove a tariff expired, and a reader
 * failure does NOT prove the origin file is broken. No rates are carried
 * through this contract as approved facts without approval evidence.
 * Agent T owns the 13 records.
 */
import type { EvidenceField } from "./evidence-field";
import type { SourceRef } from "./source-ref";

export type TariffDocumentType =
  | "import-export"
  | "bond"
  | "lcl"
  | "other"
  | "unknown";

export interface TariffRecord {
  /** Stable tariff-document ID, unique per source document. */
  id: string;
  /** FacilityCandidate ID this document was sourced under, e.g. "facility-manali". */
  facilityCandidateId: string;
  documentType: TariffDocumentType;
  /** Original source URL (source identity only — not an approved/current link claim). */
  sourceUrl?: string;
  /** Original source filename, verbatim where supplied. */
  sourceFilename?: string;
  /**
   * Document date as observed in the source document itself, only where
   * actually stated. A filename date token is NOT an effective date.
   */
  observedDocumentDate?: string;
  /**
   * Authorised local binary path, or an unresolved field referencing a
   * real DataIssue when no authorised local copy exists. Sourced values
   * must be local paths (never remote URLs, never "#" placeholders).
   */
  localBinary: EvidenceField<string>;
  /**
   * Current applicability as an evidence field. A "sourced" value here is
   * a commercial claim: without approvalRef + publication "approved" the
   * validator rejects it (claimKind "tariff").
   */
  applicability: EvidenceField<string>;
  /** Checksum of the authorised local binary, where one exists. */
  checksum?: string;
  sourceRefs: SourceRef[];
}
