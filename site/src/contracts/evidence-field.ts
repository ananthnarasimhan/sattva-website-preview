/**
 * Contract v1 — EvidenceField (stories.md §3, implemented exactly).
 *
 * Every business value that may be unresolved, disputed, withheld, or
 * confirmation-dependent is modelled as an EvidenceField. There is no
 * third "plain string" state for such values: a field is either sourced
 * (with provenance and a publication state) or unresolved (with a real
 * DataIssue ID and NO public value / invented fallback).
 */
import type { SourceRef } from "./source-ref";

export type PublicationState = "snapshot-preview" | "approved";

export type UnresolvedFieldStatus =
  | "missing"
  | "conflicting"
  | "needs-confirmation"
  | "withheld";

export type EvidenceField<T> =
  | {
      status: "sourced";
      value: T;
      sourceRefs: SourceRef[];
      publication: PublicationState;
      /** Required when publication is "approved" (enforced by the validator). */
      approvalRef?: string;
    }
  | {
      status: UnresolvedFieldStatus;
      issueId: string;
      sourceRefs: SourceRef[];
      // No public value or invented fallback.
    };

export type SourcedField<T> = Extract<EvidenceField<T>, { status: "sourced" }>;
export type UnresolvedField<T> = Extract<
  EvidenceField<T>,
  { status: UnresolvedFieldStatus }
>;

/**
 * What kind of claim a field is used for. This lives OUTSIDE EvidenceField
 * (in a field-context record supplied by the domain owner at validation
 * time) so the §3 field shape stays exactly as frozen. The validator uses
 * it to enforce the high-risk rule: a sourced commercial / legal / safety /
 * certification / current-role / capacity / current numeric claim shown
 * only as "snapshot-preview" (i.e. without actual approval) is rejected and
 * must be escalated to "needs-confirmation".
 */
export type ClaimKind =
  | "descriptive"
  | "commercial"
  | "legal"
  | "safety"
  | "certification"
  | "current-role"
  | "capacity"
  | "numeric-current"
  | "contact"
  | "identity"
  | "tariff"
  | "operational-current"
  | "other-high-risk";

/** Claim kinds that require actual approval before public display. */
export const HIGH_RISK_CLAIM_KINDS: readonly ClaimKind[] = [
  "commercial",
  "legal",
  "safety",
  "certification",
  "current-role",
  "capacity",
  "numeric-current",
  "contact",
  "identity",
  "tariff",
  "operational-current",
  "other-high-risk",
];

/** Context a domain owner supplies per field when validating it. */
export interface EvidenceFieldContext {
  /** Stable field path, e.g. "global.primaryPhone" or "facility.bengaluru.capacity". */
  fieldPath?: string;
  /** Defaults to "descriptive" when omitted. */
  claimKind?: ClaimKind;
}

/** A field plus the context needed to validate it (domain-owned records use this shape). */
export interface ContextualEvidenceField<T> {
  fieldPath: string;
  field: EvidenceField<T>;
  claimKind?: ClaimKind;
}
