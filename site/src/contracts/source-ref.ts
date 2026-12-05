/**
 * Contract v1 — SourceRef (stories.md §3).
 *
 * A source reference points at captured source material. It is provenance,
 * not proof that a sourced value is a current approved business fact:
 * publication state on EvidenceField carries that distinction.
 */
export interface SourceRef {
  /** Source document identifier or name, e.g. a captured-content document name. */
  document: string;
  /** Section within that document, e.g. "§1" or a heading path. */
  section: string;
  /** Original source URL, only where supplied by the source. */
  sourceUrl?: string;
  /** Capture date/time, ONLY if explicitly supplied by the source. */
  capturedAt?: string;
}
