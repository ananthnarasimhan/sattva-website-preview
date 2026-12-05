/**
 * Contract v1 — AssetRecord (stories.md §§3, ST-010).
 * Agent M owns asset records + authorised local files; Agent U owns the
 * renderer. Unapproved/missing assets stay unresolved — never stock or
 * generated substitutes presented as real Sattva sites/customers.
 */
import type { EvidenceField } from "./evidence-field";
import type { SourceRef } from "./source-ref";

export type AssetKind = "image" | "logo" | "video-poster" | "document" | "other";

export type AssetStatus =
  | "available"
  | "missing"
  | "needs-confirmation"
  | "withheld";

export interface AssetRecord {
  /** Stable asset ID used by ResponsiveAsset({ assetId }). */
  id: string;
  kind: AssetKind;
  status: AssetStatus;
  /**
   * Local, base-relative asset path (resolved through assetPath()).
   * Required when status is "available"; must NOT be a remote http(s) URL.
   * Omit when missing/withheld/needs-confirmation.
   */
  localPath?: string;
  /**
   * Alt-text field. An empty string is valid ONLY as an intentional
   * decorative omission (decorative: true) — never as a placeholder
   * fallback for an informative image.
   */
  alt?: EvidenceField<string>;
  /** True only when the asset is purely decorative. */
  decorative?: boolean;
  width?: number;
  height?: number;
  /** Content checksum of the authorised local file, where recorded by M. */
  checksum?: string;
  /** DataIssue ID required unless status is "available". */
  issueId?: string;
  sourceRefs: SourceRef[];
}
