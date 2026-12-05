/**
 * Contract v1 — runtime validators (stories.md §3, ST-002).
 *
 * TypeScript types alone cannot enforce the §3 rules at build time for
 * data records, so these validators are the enforcement point. Every
 * function returns ValidationError[] — an EMPTY array means valid.
 * They never invent, coerce, or fall back to a placeholder value:
 * invalid data is reported, and build-time callers should fail the
 * build (assertNoValidationErrors) rather than render a guessed value.
 *
 * Enforced rules:
 *  - sourced + publication "approved" requires a non-empty approvalRef;
 *  - a sourced HIGH-RISK claim (commercial/legal/safety/certification/
 *    current-role/capacity/current-numeric/contact/identity/tariff/
 *    operational-current/other-high-risk) without approval (i.e.
 *    publication "snapshot-preview") is REJECTED — escalate it to a
 *    "needs-confirmation" unresolved field referencing a real issue;
 *  - unresolved fields carry NO public value: a `value` property,
 *    empty-string/0/"N/A"/placeholder fallbacks, and dummy URLs
 *    ("#", example.com, …) are rejected;
 *  - DataIssue IDs are unique and stable-shaped; reviewer is a ROLE
 *    only (assignee-style keys are rejected — no named assignee field);
 *  - every unresolved field references a real issue whose fieldPaths
 *    include the field, and every issue resolves to a marker
 *    (referencing field) or an explicit IssueExclusion.
 */
import type {
  ClaimKind,
  ContextualEvidenceField,
  EvidenceField,
  EvidenceFieldContext,
} from "../contracts/evidence-field";
import { HIGH_RISK_CLAIM_KINDS } from "../contracts/evidence-field";
import type { DataIssue, IssueExclusion } from "../contracts/data-issue";
import type { AssetRecord } from "../contracts/asset";
import type { TariffRecord } from "../contracts/tariff";
import type { FacilityCandidate } from "../contracts/facility";
import type { RouteRecord } from "../contracts/route";
import { isExternalUrl } from "./base-path";

export interface ValidationError {
  code: string;
  message: string;
  /** Location label, e.g. a fieldPath or "issues[2].id". */
  path?: string;
  issueId?: string;
}

export type ValidationResult = ValidationError[];

const UNRESOLVED_STATUSES: readonly string[] = [
  "missing",
  "conflicting",
  "needs-confirmation",
  "withheld",
];

const PLACEHOLDER_STRINGS = new Set([
  "",
  "n/a",
  "na",
  "n.a.",
  "tbd",
  "todo",
  "-",
  "--",
  "null",
  "undefined",
  "none",
  "#",
  "placeholder",
  "dummy",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

/** True for values that must never be rendered as a factual fallback. */
export function isPlaceholderValue(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") {
    const lower = value.trim().toLowerCase();
    if (PLACEHOLDER_STRINGS.has(lower)) return true;
    if (lower.includes("lorem ipsum")) return true;
    if (lower.includes("example.com") || lower.includes("example.org")) return true;
    if (/^https?:\/\/\S*example\.(com|org)\b/.test(lower)) return true;
    return false;
  }
  if (Array.isArray(value) && value.length === 0) return true;
  return false;
}

function err(
  code: string,
  message: string,
  path?: string,
  issueId?: string,
): ValidationError {
  const error: ValidationError = { code, message };
  if (path !== undefined) error.path = path;
  if (issueId !== undefined) error.issueId = issueId;
  return error;
}

/** Fail fast at build time when validation produced errors. */
export function assertNoValidationErrors(
  errors: ValidationError[],
  what = "content validation",
): void {
  if (errors.length > 0) {
    const detail = errors
      .map((e) => `  - [${e.code}]${e.path ? ` ${e.path}:` : ""} ${e.message}`)
      .join("\n");
    throw new Error(`${what} failed with ${errors.length} error(s):\n${detail}`);
  }
}

// ---------------------------------------------------------------- SourceRef

export function validateSourceRef(ref: unknown, path = "sourceRef"): ValidationError[] {
  const errors: ValidationError[] = [];
  if (!isRecord(ref)) {
    return [err("invalid-source-ref", "SourceRef must be an object", path)];
  }
  if (!nonEmptyString(ref.document)) {
    errors.push(err("source-ref-document", "SourceRef.document must be a non-empty string", `${path}.document`));
  }
  if (!nonEmptyString(ref.section)) {
    errors.push(err("source-ref-section", "SourceRef.section must be a non-empty string", `${path}.section`));
  }
  if (ref.sourceUrl !== undefined && !nonEmptyString(ref.sourceUrl)) {
    errors.push(err("source-ref-url", "SourceRef.sourceUrl, when present, must be a non-empty string", `${path}.sourceUrl`));
  }
  if (ref.capturedAt !== undefined && !nonEmptyString(ref.capturedAt)) {
    errors.push(err("source-ref-captured-at", "SourceRef.capturedAt must be a non-empty string when supplied", `${path}.capturedAt`));
  }
  return errors;
}

export function validateSourceRefs(refs: unknown, path = "sourceRefs"): ValidationError[] {
  if (!Array.isArray(refs)) {
    return [err("invalid-source-refs", "sourceRefs must be an array", path)];
  }
  return refs.flatMap((ref, i) => validateSourceRef(ref, `${path}[${i}]`));
}

// ------------------------------------------------------------ EvidenceField

/**
 * Validate one EvidenceField. `context.claimKind` declares what the
 * field is used for; high-risk kinds reject snapshot-preview display.
 * Accepts unknown so malformed domain data is reported, not crashed.
 */
export function validateEvidenceField<T>(
  field: EvidenceField<T> | unknown,
  context: EvidenceFieldContext = {},
): ValidationError[] {
  const errors: ValidationError[] = [];
  const path = context.fieldPath ?? "field";
  const claimKind: ClaimKind = context.claimKind ?? "descriptive";

  if (!isRecord(field)) {
    return [err("invalid-field", "EvidenceField must be an object", path)];
  }
  const status = field.status;
  const issueId = nonEmptyString(field.issueId) ? field.issueId : undefined;

  if (status === "sourced") {
    if (!("value" in field) || field.value === undefined) {
      errors.push(err("sourced-missing-value", "Sourced field must carry a value", path, issueId));
    } else if (isPlaceholderValue(field.value)) {
      errors.push(
        err(
          "placeholder-value",
          "Sourced value is an empty/placeholder fallback (empty string, N/A, dummy URL, …) — use an unresolved field with a real issue instead",
          path,
          issueId,
        ),
      );
    }
    if (typeof field.value === "number") {
      if (!Number.isFinite(field.value)) {
        errors.push(err("invalid-numeric-value", "Sourced numeric value must be finite", path, issueId));
      } else if (
        field.value === 0 &&
        (claimKind === "capacity" || claimKind === "numeric-current")
      ) {
        errors.push(
          err(
            "zero-fallback",
            "0 must not be used as a capacity/numeric fallback — use an unresolved field with a real issue",
            path,
            issueId,
          ),
        );
      }
    }
    errors.push(...validateSourceRefs(field.sourceRefs, `${path}.sourceRefs`));
    if (Array.isArray(field.sourceRefs) && field.sourceRefs.length === 0) {
      errors.push(err("sourced-no-source", "Sourced field must reference at least one source", `${path}.sourceRefs`, issueId));
    }
    if (field.publication !== "snapshot-preview" && field.publication !== "approved") {
      errors.push(
        err("invalid-publication", 'Publication must be "snapshot-preview" or "approved"', `${path}.publication`, issueId),
      );
    }
    if (field.publication === "approved" && !nonEmptyString(field.approvalRef)) {
      errors.push(
        err("approved-without-approval-ref", 'Publication "approved" requires a non-empty approvalRef', `${path}.approvalRef`, issueId),
      );
    }
    if (
      field.approvalRef !== undefined &&
      !nonEmptyString(field.approvalRef)
    ) {
      errors.push(err("invalid-approval-ref", "approvalRef, when present, must be a non-empty string", `${path}.approvalRef`, issueId));
    }
    if (
      field.publication === "snapshot-preview" &&
      HIGH_RISK_CLAIM_KINDS.includes(claimKind)
    ) {
      errors.push(
        err(
          "high-risk-without-approval",
          `A sourced ${claimKind} claim without approval must not be displayed from a snapshot — escalate to a "needs-confirmation" field referencing a real issue, or supply approval evidence`,
          path,
          issueId,
        ),
      );
    }
    return errors;
  }

  if (typeof status === "string" && UNRESOLVED_STATUSES.includes(status)) {
    const fieldPath = context.fieldPath ?? path;
    if ("value" in field && field.value !== undefined) {
      errors.push(
        err(
          "unresolved-has-value",
          "Unresolved field must not carry a public value or fallback — conflicting/withheld values stay out of public fields",
          fieldPath,
          issueId,
        ),
      );
    }
    if (field.publication === "approved") {
      errors.push(
        err("unresolved-approved", "Unresolved field cannot claim publication \"approved\"", fieldPath, issueId),
      );
    }
    if (!nonEmptyString(field.issueId) || /\s/.test(field.issueId) || isPlaceholderValue(field.issueId)) {
      errors.push(
        err("unresolved-missing-issue", "Unresolved field must reference a real issue via a non-empty issueId (no whitespace)", fieldPath, issueId),
      );
    }
    errors.push(...validateSourceRefs(field.sourceRefs, `${fieldPath}.sourceRefs`));
    return errors;
  }

  errors.push(err("invalid-status", `Unknown EvidenceField status: ${String(status)}`, path, issueId));
  return errors;
}

/** Validate a list of contextual fields (fieldPath + claimKind + field). */
export function validateEvidenceFields(
  entries: readonly ContextualEvidenceField<unknown>[],
): ValidationError[] {
  return entries.flatMap((entry, i) =>
    validateEvidenceField(entry.field, {
      fieldPath: entry.fieldPath ?? `fields[${i}]`,
      claimKind: entry.claimKind,
    }),
  );
}

// ---------------------------------------------------------------- DataIssue

const EMAIL_PATTERN = /\S+@\S+\.\S+/;
const ASSIGNEE_KEYS = ["assignee", "assignedTo", "assigneeName", "ownerName", "assignedPerson"];

export function validateDataIssue(
  issue: DataIssue | unknown,
  options: { knownRouteIds?: ReadonlySet<string> | readonly string[] } = {},
): ValidationError[] {
  const errors: ValidationError[] = [];
  if (!isRecord(issue)) {
    return [err("invalid-issue", "DataIssue must be an object")];
  }
  const id = nonEmptyString(issue.id) ? issue.id : undefined;
  const path = id ? `issue:${id}` : "issue";

  for (const key of ASSIGNEE_KEYS) {
    if (key in issue) {
      errors.push(
        err("named-assignee-not-allowed", `DataIssue must not carry "${key}" — reviewer is a ROLE only (requestedReviewerRole)`, path, id),
      );
    }
  }

  if (!nonEmptyString(issue.id) || /\s/.test(issue.id)) {
    errors.push(err("invalid-issue-id", "DataIssue.id must be a non-empty stable ID without whitespace", path, id));
  }
  if (!nonEmptyString(issue.label) || isPlaceholderValue(issue.label)) {
    errors.push(err("invalid-issue-label", "DataIssue.label must be a non-empty public-safe label", `${path}.label`, id));
  }
  if (!Array.isArray(issue.fieldPaths) || issue.fieldPaths.length === 0) {
    errors.push(err("invalid-field-paths", "DataIssue.fieldPaths must be a non-empty array of stable field paths", `${path}.fieldPaths`, id));
  } else {
    const seen = new Set<string>();
    issue.fieldPaths.forEach((fp, i) => {
      if (!nonEmptyString(fp)) {
        errors.push(err("invalid-field-path", "Each fieldPath must be a non-empty string", `${path}.fieldPaths[${i}]`, id));
      } else if (seen.has(fp)) {
        errors.push(err("duplicate-field-path", `Duplicate fieldPath "${fp}" within one issue`, `${path}.fieldPaths[${i}]`, id));
      } else {
        seen.add(fp);
      }
    });
  }

  const validStatuses = [...UNRESOLVED_STATUSES, "resolved"];
  if (typeof issue.status !== "string" || !validStatuses.includes(issue.status)) {
    errors.push(err("invalid-issue-status", `DataIssue.status must be one of: ${validStatuses.join(", ")}`, `${path}.status`, id));
  }
  if (!nonEmptyString(issue.requestedInfo) || isPlaceholderValue(issue.requestedInfo)) {
    errors.push(err("invalid-requested-info", "DataIssue.requestedInfo must be a non-empty public-safe request", `${path}.requestedInfo`, id));
  }
  if (!nonEmptyString(issue.requestedReviewerRole)) {
    errors.push(err("invalid-reviewer-role", "DataIssue.requestedReviewerRole must be a non-empty ROLE (never a named person)", `${path}.requestedReviewerRole`, id));
  }
  for (const key of ["label", "requestedInfo"] as const) {
    const value = issue[key];
    if (typeof value === "string" && EMAIL_PATTERN.test(value)) {
      errors.push(err("public-exposure", `DataIssue.${key} must not contain an email address or other personal data — public records are public-safe only`, `${path}.${key}`, id));
    }
  }
  errors.push(...validateSourceRefs(issue.sourceRefs, `${path}.sourceRefs`));

  if (!Array.isArray(issue.affectedRoutes)) {
    errors.push(err("invalid-affected-routes", "DataIssue.affectedRoutes must be an array of routeIds", `${path}.affectedRoutes`, id));
  } else {
    const known = options.knownRouteIds
      ? new Set(options.knownRouteIds)
      : undefined;
    issue.affectedRoutes.forEach((routeId, i) => {
      if (!nonEmptyString(routeId)) {
        errors.push(err("invalid-affected-route", "Each affectedRoute must be a non-empty routeId", `${path}.affectedRoutes[${i}]`, id));
      } else if (known && !known.has(routeId)) {
        errors.push(err("unknown-route", `Unknown routeId "${routeId}" in affectedRoutes (not in the route manifest)`, `${path}.affectedRoutes[${i}]`, id));
      }
    });
  }

  if (!["P0", "P1", "P2", "P3"].includes(String(issue.priority))) {
    errors.push(err("invalid-priority", "DataIssue.priority must be P0, P1, P2, or P3", `${path}.priority`, id));
  }
  if (typeof issue.publicationBlocked !== "boolean") {
    errors.push(err("invalid-publication-blocked", "DataIssue.publicationBlocked must be a boolean", `${path}.publicationBlocked`, id));
  }
  return errors;
}

/** Validate a whole issue list: per-issue rules + ID uniqueness. */
export function validateIssueRegistry(
  issues: readonly (DataIssue | unknown)[],
  options: { knownRouteIds?: ReadonlySet<string> | readonly string[] } = {},
): ValidationError[] {
  const errors: ValidationError[] = [];
  const seen = new Map<string, number>();
  issues.forEach((issue, i) => {
    errors.push(...validateDataIssue(issue, options).map((e) => ({
      ...e,
      path: e.path ?? `issues[${i}]`,
    })));
    if (isRecord(issue) && nonEmptyString(issue.id)) {
      const first = seen.get(issue.id);
      if (first !== undefined) {
        errors.push(
          err(
            "duplicate-issue-id",
            `Duplicate DataIssue ID "${issue.id}" (first at issues[${first}]) — IDs must be unique and stable`,
            `issues[${i}].id`,
            issue.id,
          ),
        );
      } else {
        seen.set(issue.id, i);
      }
    }
  });
  return errors;
}

// ------------------------------------------------------- field <-> issue refs

/** Collect issueIds referenced by unresolved fields in contextual entries. */
export function collectUnresolvedIssueIds(
  entries: readonly ContextualEvidenceField<unknown>[],
): Set<string> {
  const ids = new Set<string>();
  for (const entry of entries) {
    const field = entry.field as EvidenceField<unknown> | undefined;
    if (
      field &&
      typeof field.status === "string" &&
      UNRESOLVED_STATUSES.includes(field.status) &&
      nonEmptyString((field as { issueId?: unknown }).issueId)
    ) {
      ids.add((field as { issueId: string }).issueId);
    }
  }
  return ids;
}

/**
 * Every unresolved field must reference a real issue, and that issue's
 * fieldPaths must include the field's own fieldPath.
 */
export function validateFieldIssueReferences(
  entries: readonly ContextualEvidenceField<unknown>[],
  issues: readonly DataIssue[],
): ValidationError[] {
  const errors: ValidationError[] = [];
  const byId = new Map(issues.map((issue) => [issue.id, issue]));
  for (const entry of entries) {
    const field = entry.field;
    if (typeof field.status !== "string" || !UNRESOLVED_STATUSES.includes(field.status)) {
      continue;
    }
    const issueId = (field as { issueId?: unknown }).issueId;
    if (!nonEmptyString(issueId)) continue; // already reported by validateEvidenceField
    const issue = byId.get(issueId);
    if (!issue) {
      errors.push(
        err("unknown-issue-reference", `Field "${entry.fieldPath}" references unknown issue "${issueId}" — every unresolved field must reference a real issue`, entry.fieldPath, issueId),
      );
    } else if (!issue.fieldPaths.includes(entry.fieldPath)) {
      errors.push(
        err("issue-field-path-mismatch", `Issue "${issueId}" does not list fieldPath "${entry.fieldPath}" — add it to the issue's fieldPaths or fix the reference`, entry.fieldPath, issueId),
      );
    }
  }
  return errors;
}

/**
 * Every issue must resolve to a rendered marker (referenced by an
 * unresolved field) or an explicit exclusion entry.
 */
export function validateIssueCoverage(
  issues: readonly DataIssue[],
  markerIssueIds: Iterable<string>,
  exclusions: readonly IssueExclusion[] = [],
): ValidationError[] {
  const errors: ValidationError[] = [];
  const markerIds = new Set(markerIssueIds);
  const knownIds = new Set(issues.map((i) => i.id));
  const excludedIds = new Set<string>();

  for (const exclusion of exclusions) {
    if (!nonEmptyString(exclusion.issueId)) {
      errors.push(err("invalid-exclusion", "IssueExclusion.issueId must be non-empty"));
      continue;
    }
    if (!knownIds.has(exclusion.issueId)) {
      errors.push(err("exclusion-unknown-issue", `Exclusion references unknown issue "${exclusion.issueId}"`, undefined, exclusion.issueId));
    }
    if (!nonEmptyString(exclusion.reason) || isPlaceholderValue(exclusion.reason)) {
      errors.push(err("exclusion-missing-reason", `Exclusion for "${exclusion.issueId}" must carry a non-empty reason`, undefined, exclusion.issueId));
    }
    if (excludedIds.has(exclusion.issueId)) {
      errors.push(err("duplicate-exclusion", `Duplicate exclusion for issue "${exclusion.issueId}"`, undefined, exclusion.issueId));
    }
    if (markerIds.has(exclusion.issueId)) {
      errors.push(err("conflicting-disposition", `Issue "${exclusion.issueId}" is both referenced by a field (marker) and excluded — choose exactly one disposition`, undefined, exclusion.issueId));
    }
    excludedIds.add(exclusion.issueId);
  }

  for (const issue of issues) {
    if (!markerIds.has(issue.id) && !excludedIds.has(issue.id)) {
      errors.push(
        err(
          "orphan-issue",
          `Issue "${issue.id}" is not referenced by any unresolved field and has no explicit exclusion — gaps must not silently disappear`,
          `issue:${issue.id}`,
          issue.id,
        ),
      );
    }
  }
  return errors;
}

// ------------------------------------------------------------------ Routes

export function validateRouteManifest(routes: readonly RouteRecord[]): ValidationError[] {
  const errors: ValidationError[] = [];
  const seenIds = new Set<string>();
  const seenPaths = new Set<string>();
  routes.forEach((route, i) => {
    const path = `routes[${i}]`;
    if (!nonEmptyString(route.routeId) || /\s/.test(route.routeId)) {
      errors.push(err("invalid-route-id", "RouteRecord.routeId must be a non-empty ID without whitespace", `${path}.routeId`));
    } else if (seenIds.has(route.routeId)) {
      errors.push(err("duplicate-route-id", `Duplicate routeId "${route.routeId}"`, `${path}.routeId`));
    } else {
      seenIds.add(route.routeId);
    }
    if (!nonEmptyString(route.path)) {
      errors.push(err("invalid-route-path", "RouteRecord.path must be non-empty", `${path}.path`));
    } else {
      if (seenPaths.has(route.path)) {
        errors.push(err("duplicate-route-path", `Duplicate route path "${route.path}"`, `${path}.path`));
      } else {
        seenPaths.add(route.path);
      }
      const is404 = route.path === "404.html";
      if (!is404 && !route.path.startsWith("/")) {
        errors.push(err("invalid-route-path", 'Route paths must start with "/" (or be "404.html")', `${path}.path`));
      } else if (!is404 && route.path !== "/" && !route.path.endsWith("/")) {
        errors.push(err("invalid-route-path", 'Directory route paths must end with "/" (trailing-slash static routes)', `${path}.path`));
      }
    }
    if (route.stage !== "skeleton" && route.stage !== "full") {
      errors.push(err("invalid-route-stage", 'RouteRecord.stage must be "skeleton" or "full"', `${path}.stage`));
    }
    if (!nonEmptyString(route.title)) {
      errors.push(err("invalid-route-title", "RouteRecord.title must be non-empty", `${path}.title`));
    }
    if (!nonEmptyString(route.ownerRole)) {
      errors.push(err("invalid-route-owner", "RouteRecord.ownerRole must be a non-empty agent role code", `${path}.ownerRole`));
    }
  });
  return errors;
}

// ------------------------------------------------------------------ Assets

export function validateAssetRecord(asset: AssetRecord | unknown): ValidationError[] {
  const errors: ValidationError[] = [];
  if (!isRecord(asset)) return [err("invalid-asset", "AssetRecord must be an object")];
  const id = nonEmptyString(asset.id) ? asset.id : undefined;
  const path = id ? `asset:${id}` : "asset";

  if (!nonEmptyString(asset.id) || /\s/.test(asset.id)) {
    errors.push(err("invalid-asset-id", "AssetRecord.id must be a non-empty ID without whitespace", `${path}.id`, id));
  }
  if (!["image", "logo", "video-poster", "document", "other"].includes(String(asset.kind))) {
    errors.push(err("invalid-asset-kind", "AssetRecord.kind is not a known asset kind", `${path}.kind`, id));
  }
  const status = asset.status;
  if (!["available", "missing", "needs-confirmation", "withheld"].includes(String(status))) {
    errors.push(err("invalid-asset-status", "AssetRecord.status is not a known asset status", `${path}.status`, id));
  }
  if (status === "available") {
    if (!nonEmptyString(asset.localPath) || isPlaceholderValue(asset.localPath)) {
      errors.push(err("available-without-path", "Available asset must carry a real localPath", `${path}.localPath`, id));
    } else if (isExternalUrl(asset.localPath)) {
      errors.push(err("remote-asset-not-allowed", "Available assets must be authorised LOCAL files — remote URLs are not allowed as local assets", `${path}.localPath`, id));
    }
    if (nonEmptyString(asset.issueId)) {
      errors.push(err("available-with-issue", "Available asset should not reference an unresolved issueId", `${path}.issueId`, id));
    }
  } else if (["missing", "needs-confirmation", "withheld"].includes(String(status))) {
    if (!nonEmptyString(asset.issueId)) {
      errors.push(err("unresolved-asset-without-issue", "Unresolved asset must reference a real DataIssue via issueId", `${path}.issueId`, id));
    }
    if (nonEmptyString(asset.localPath)) {
      errors.push(err("unresolved-asset-with-path", "Unresolved asset must not carry a localPath presented as available", `${path}.localPath`, id));
    }
  }
  errors.push(...validateSourceRefs(asset.sourceRefs, `${path}.sourceRefs`));

  // Intentional decorative omission: sourced alt "" with decorative:true
  // is valid and skips generic placeholder rejection. Otherwise an empty
  // informative alt is rejected by validateEvidenceField below.
  const isDecorativeEmptyAlt =
    asset.decorative === true &&
    isRecord(asset.alt) &&
    asset.alt.status === "sourced" &&
    typeof (asset.alt as { value?: unknown }).value === "string" &&
    ((asset.alt as { value: string }).value.trim() === "");
  if (asset.alt !== undefined && !isDecorativeEmptyAlt) {
    errors.push(
      ...validateEvidenceField(asset.alt, { fieldPath: `${path}.alt`, claimKind: "descriptive" }),
    );
  }
  return errors;
}

// ------------------------------------------------------------------ Tariffs

export function validateTariffRecord(record: TariffRecord | unknown): ValidationError[] {
  const errors: ValidationError[] = [];
  if (!isRecord(record)) return [err("invalid-tariff", "TariffRecord must be an object")];
  const id = nonEmptyString(record.id) ? record.id : undefined;
  const path = id ? `tariff:${id}` : "tariff";

  if (!nonEmptyString(record.id) || /\s/.test(record.id)) {
    errors.push(err("invalid-tariff-id", "TariffRecord.id must be a non-empty ID without whitespace", `${path}.id`, id));
  }
  if (!nonEmptyString(record.facilityCandidateId)) {
    errors.push(err("invalid-tariff-facility", "TariffRecord.facilityCandidateId must reference a FacilityCandidate", `${path}.facilityCandidateId`, id));
  }
  if (!["import-export", "bond", "lcl", "other", "unknown"].includes(String(record.documentType))) {
    errors.push(err("invalid-tariff-type", "TariffRecord.documentType is not a known document type", `${path}.documentType`, id));
  }
  errors.push(...validateSourceRefs(record.sourceRefs, `${path}.sourceRefs`));

  errors.push(
    ...validateEvidenceField(record.localBinary, {
      fieldPath: `${path}.localBinary`,
      claimKind: "descriptive",
    }),
  );
  if (isRecord(record.localBinary) && record.localBinary.status === "sourced") {
    const value = (record.localBinary as { value?: unknown }).value;
    if (typeof value === "string") {
      if (isExternalUrl(value)) {
        errors.push(err("remote-tariff-binary", "Sourced localBinary must be an authorised local file, not a remote URL", `${path}.localBinary`, id));
      } else if (!value.toLowerCase().endsWith(".pdf")) {
        errors.push(err("invalid-tariff-binary", "Sourced localBinary must be a local .pdf path", `${path}.localBinary`, id));
      }
    }
  }
  // Applicability is a commercial claim: snapshot-preview display is rejected.
  errors.push(
    ...validateEvidenceField(record.applicability, {
      fieldPath: `${path}.applicability`,
      claimKind: "tariff",
    }),
  );
  return errors;
}

// ---------------------------------------------------------------- Facilities

const FACILITY_IDENTITY_KIND: ClaimKind = "identity";

export function validateFacilityCandidate(
  candidate: FacilityCandidate | unknown,
  options: { knownRouteIds?: ReadonlySet<string> | readonly string[] } = {},
): ValidationError[] {
  const errors: ValidationError[] = [];
  if (!isRecord(candidate)) return [err("invalid-facility", "FacilityCandidate must be an object")];
  const id = nonEmptyString(candidate.id) ? candidate.id : undefined;
  const path = id ? `facility:${id}` : "facility";

  if (!nonEmptyString(candidate.id) || /\s/.test(candidate.id)) {
    errors.push(err("invalid-facility-id", "FacilityCandidate.id must be a non-empty ID without whitespace", `${path}.id`, id));
  }
  if (!nonEmptyString(candidate.label)) {
    errors.push(err("invalid-facility-label", "FacilityCandidate.label must be a non-empty sourced geography label", `${path}.label`, id));
  }
  if (!nonEmptyString(candidate.routeId)) {
    errors.push(err("invalid-facility-route", "FacilityCandidate.routeId must reference a manifest routeId", `${path}.routeId`, id));
  } else if (options.knownRouteIds && !new Set(options.knownRouteIds).has(candidate.routeId)) {
    errors.push(err("unknown-route", `Unknown facility routeId "${candidate.routeId}" (not in the route manifest)`, `${path}.routeId`, id));
  }
  errors.push(...validateSourceRefs(candidate.sourceRefs, `${path}.sourceRefs`));

  errors.push(
    ...validateEvidenceField(candidate.identity, {
      fieldPath: `${path}.identity`,
      claimKind: FACILITY_IDENTITY_KIND,
    }),
  );

  if (!isRecord(candidate.specs)) {
    errors.push(err("invalid-facility-specs", "FacilityCandidate.specs must be a record of fieldName -> EvidenceField", `${path}.specs`, id));
  } else {
    const claimKindFor = (name: string): ClaimKind => {
      const n = name.toLowerCase();
      if (n.includes("capacity") || n.includes("area") || n.includes("size")) return "capacity";
      if (n.includes("contact") || n.includes("phone") || n.includes("email")) return "contact";
      if (n.includes("address") || n.includes("identity") || n.includes("entity") || n.includes("classif")) return "identity";
      if (n.includes("custom") || n.includes("authoris") || n.includes("certif") || n.includes("licence") || n.includes("license")) return "certification";
      if (n.includes("hour") || n.includes("operation") || n.includes("status")) return "operational-current";
      if (n.includes("distance") || n.includes("port")) return "numeric-current";
      if (n.includes("price") || n.includes("rate") || n.includes("tariff") || n.includes("charge")) return "commercial";
      return "descriptive";
    };
    for (const [name, specField] of Object.entries(candidate.specs)) {
      errors.push(
        ...validateEvidenceField(specField, {
          fieldPath: `${path}.specs.${name}`,
          claimKind: claimKindFor(name),
        }),
      );
    }
  }
  return errors;
}
