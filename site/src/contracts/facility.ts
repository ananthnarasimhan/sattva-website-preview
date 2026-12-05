/**
 * Contract v1 — FacilityCandidate (stories.md §§3, ST-007/ST-013; RB-13/14).
 *
 * A candidate is a source-geography record, NOT a certified current
 * terminal. The eight candidate routes do not assert eight operational
 * terminals, and conflicting source variants (e.g. 10 vs 10.5 acres,
 * placeholder plot figures) stay unresolved fields — never majority-vote
 * winners. Agent L owns candidate records.
 */
import type { EvidenceField } from "./evidence-field";
import type { SourceRef } from "./source-ref";

/**
 * Specification fields keyed by stable field short-name, e.g.
 * "capacity", "area", "address", "contacts", "hours", "services",
 * "customsAuthorisation". Every value is an EvidenceField; unresolved
 * specs reference a real DataIssue and carry no public value.
 */
export type FacilitySpecs = Record<string, EvidenceField<unknown>>;

export interface FacilityCandidate {
  /** Stable candidate ID, e.g. "facility-manali". Implementation data, not a terminal count. */
  id: string;
  /**
   * Sourced geography label as it appears in the source (e.g. "Manali").
   * A label only — it does not assert a distinct current facility/entity.
   */
  label: string;
  /** RouteRecord routeId of the candidate detail page, e.g. "location-manali". */
  routeId: string;
  sourceRefs: SourceRef[];
  /**
   * Facility identity/classification field. Legal-entity and current-
   * status assertions are high-risk: sourced display requires approval,
   * otherwise this stays "needs-confirmation"/"conflicting".
   */
  identity: EvidenceField<string>;
  specs: FacilitySpecs;
}
