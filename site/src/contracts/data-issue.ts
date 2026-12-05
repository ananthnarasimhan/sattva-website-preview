/**
 * Contract v1 — DataIssue (stories.md §3/§4).
 *
 * One public-safe record per missing/disputed/withheld/confirmation-
 * dependent ITEM (split to field/document level by domain owners, keeping
 * the stories.md §4 group ID as a reference where applicable).
 *
 * There is deliberately NO named-assignee field: `requestedReviewerRole`
 * is a ROLE only. Inventing a named person is forbidden; the validator
 * rejects records carrying assignee-style keys.
 *
 * Public-safety: `label` and `requestedInfo` are shown on the public
 * review register / inside bold-red markers, so they must never contain
 * withheld values, private approval evidence, personal mobiles/emails,
 * or raw source extracts that expose what was intentionally withheld.
 * Conflicting source values stay in restricted source notes (outside the
 * publishing repository); the public record shows only the conflict and
 * what is needed.
 */
import type { SourceRef } from "./source-ref";
import type { UnresolvedFieldStatus } from "./evidence-field";

export type IssuePriority = "P0" | "P1" | "P2" | "P3";

export type DataIssueStatus = UnresolvedFieldStatus | "resolved";

export interface DataIssue {
  /** Unique, stable ID, e.g. "DATA-TRACKING-PORTAL". Never reused for a different gap. */
  id: string;
  /**
   * Short public-safe label resolved by MissingData inside the marker,
   * e.g. "approved secure tracking portal URL" (rendered as
   * "DATA REQUIRED — approved secure tracking portal URL").
   */
  label: string;
  /** Stable field paths this issue covers, e.g. ["tracking.portalUrl"]. */
  fieldPaths: string[];
  status: DataIssueStatus;
  /** What information/decision is requested from the reviewer. Public-safe; no withheld values. */
  requestedInfo: string;
  /** Requested reviewer ROLE only (e.g. "operations lead"). Never a named person. */
  requestedReviewerRole: string;
  sourceRefs: SourceRef[];
  /** Affected routeIds from the route manifest (site/src/config/routes.ts). */
  affectedRoutes: string[];
  priority: IssuePriority;
  /** True when this gap blocks publication of the affected claim/route content. */
  publicationBlocked: boolean;
}

/**
 * Explicit exclusion: an issue that is deliberately NOT rendered as a
 * marker at a field position (e.g. a section excluded from the preview).
 * Every DataIssue must resolve to either a rendered marker (referenced by
 * an unresolved EvidenceField) or an explicit exclusion entry, so gaps
 * cannot silently disappear. Full dist cross-checks are a later story.
 */
export interface IssueExclusion {
  issueId: string;
  /** Public-safe reason for exclusion. */
  reason: string;
  /** Reviewer role that decided the exclusion, if applicable. Never a named person. */
  decidedByReviewerRole?: string;
}
