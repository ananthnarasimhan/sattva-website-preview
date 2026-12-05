/**
 * Contract v1 — deterministic build-time registry loader (stories.md §3).
 *
 * Contributors must NOT edit one central issue/content array. Instead,
 * each domain owns `src/content/<domain>/issues.ts` exporting
 * `issues: DataIssue[]` (a default export of the array, or a single
 * DataIssue, is also accepted). This module eagerly globs those files
 * at build time via import.meta.glob, sorts module paths for
 * determinism, and exposes the merged registry.
 *
 * Domain directories do not all exist yet (Wave 1 agents create them):
 * an absent/empty directory simply contributes no modules — the glob
 * returns {} and the registry is empty but valid.
 *
 * Frozen domain folders: global, company, logistics, facilities,
 * allied, tariffs, assets (site/src/content/<domain>/).
 * Only the owning domain agent writes inside its own folder.
 *
 * ST-021 amendment (Agent F, contract request 1 from ST-003): an
 * ASSET registry loader is frozen beside the issue loader. Agent M
 * owns `src/content/assets/*.ts` exporting `assets: AssetRecord[]`
 * (records/items/assetRecords/default/single-record shapes also
 * accepted, filtered by AssetRecord shape so the sibling issues.ts
 * DataIssue records are never mistaken for assets). ResponsiveAsset
 * (Agent U) should import getAssetById() from here instead of its
 * local glob — see work-status/ST-021.md change request U-1.
 */
import type { DataIssue } from "../contracts/data-issue";
import type { AssetRecord } from "../contracts/asset";
import { validateIssueRegistry } from "./validation";

export type ModuleMap = Record<string, unknown>;

/** Extract a T[] from one eagerly-globbed module (named/default/array/single). */
export function extractFromModule<T>(mod: unknown): T[] {
  if (Array.isArray(mod)) return mod as T[];
  if (typeof mod !== "object" || mod === null) return [];
  const record = mod as Record<string, unknown>;
  // Domain convention: named `issues` array (or generic named collections).
  for (const key of ["issues", "records", "items", "content"]) {
    if (Array.isArray(record[key])) return record[key] as T[];
  }
  if (Array.isArray(record.default)) return record.default as T[];
  if (typeof record.default === "object" && record.default !== null) {
    const nested = extractFromModule<T>(record.default);
    if (nested.length > 0) return nested;
  }
  // Single-record module: an object carrying an `id`.
  if (typeof record.id === "string" && record.id.trim() !== "") {
    return [record as unknown as T];
  }
  return [];
}

/**
 * Collect records from a glob module map in deterministic module-path
 * order. Pure and framework-free so any caller (Astro pages, future
 * tooling) can supply its own import.meta.glob result.
 */
export function collectFromModules<T>(
  modules: ModuleMap,
  extract: (mod: unknown) => T[] = (mod) => extractFromModule<T>(mod),
): T[] {
  const paths = Object.keys(modules).sort((a, b) => a.localeCompare(b));
  return paths.flatMap((path) => extract(modules[path]));
}

/** Collect DataIssue records from a glob module map (deterministic order). */
export function loadIssuesFromModules(modules: ModuleMap): DataIssue[] {
  return collectFromModules<DataIssue>(modules, (mod) =>
    extractFromModule<DataIssue>(mod),
  );
}

export interface IssueRegistry {
  /** All issues sorted by ID (deterministic output for the review register). */
  readonly issues: readonly DataIssue[];
  readonly byId: ReadonlyMap<string, DataIssue>;
  getById(issueId: string): DataIssue | undefined;
  has(issueId: string): boolean;
}

/**
 * Build an ID-indexed registry. Throws on duplicate IDs at build time —
 * duplicates are a contract violation, never silently merged. (Use
 * validateIssueRegistry() when callers want the full error list instead.)
 */
export function createIssueRegistry(issues: readonly DataIssue[]): IssueRegistry {
  const byId = new Map<string, DataIssue>();
  for (const issue of issues) {
    if (byId.has(issue.id)) {
      throw new Error(
        `createIssueRegistry: duplicate DataIssue ID "${issue.id}" — IDs must be unique and stable`,
      );
    }
    byId.set(issue.id, issue);
  }
  const sorted = [...issues].sort((a, b) => a.id.localeCompare(b.id));
  return {
    issues: sorted,
    byId,
    getById: (issueId: string) => byId.get(issueId),
    has: (issueId: string) => byId.has(issueId),
  };
}

/** Validate issues (shape + uniqueness) and return all errors; empty = valid. */
export function validateIssues(
  issues: readonly DataIssue[],
  options?: Parameters<typeof validateIssueRegistry>[1],
): ReturnType<typeof validateIssueRegistry> {
  return validateIssueRegistry(issues, options);
}

// ------------------------------------------------- build-time glob registry
// Eager glob of domain-owned issue files. Absent domains contribute {}.
const domainIssueModules = import.meta.glob("../content/*/issues.ts", {
  eager: true,
}) as ModuleMap;

/** Raw glob map of domain issue modules (for diagnostics/tooling). */
export const DOMAIN_ISSUE_MODULES: ModuleMap = domainIssueModules;

/**
 * All domain issues merged deterministically (module path, then
 * declaration order). Empty until Wave 1 domain agents add their
 * src/content/<domain>/issues.ts files — that is expected and valid.
 */
export const ALL_ISSUES: DataIssue[] = loadIssuesFromModules(domainIssueModules);

/** ID-indexed, ID-sorted issue registry for layout/review consumers. */
export const ISSUE_REGISTRY: IssueRegistry = createIssueRegistry(ALL_ISSUES);

/** Convenience lookup used by MissingData (Agent U, ST-003). */
export function getIssueById(issueId: string): DataIssue | undefined {
  return ISSUE_REGISTRY.getById(issueId);
}

// -------------------------------------------------- build-time asset registry
// ST-021 (Agent F): frozen asset loader beside the issue loader.

function isAssetRecordShape(value: unknown): value is AssetRecord {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    record.id.trim() !== "" &&
    typeof record.kind === "string" &&
    record.kind.trim() !== "" &&
    typeof record.status === "string" &&
    record.status.trim() !== ""
  );
}

/**
 * Extract AssetRecord-shaped entries from one eagerly-globbed module.
 * Accepted shapes (first matching key wins, in this order):
 * `assets`, `records`, `items`, `assetRecords` arrays, a default
 * array/object, or a single record. Every candidate is filtered by
 * AssetRecord shape (id + kind + status strings), so DataIssue
 * records from a sibling issues.ts are never collected as assets.
 */
export function extractAssetsFromModule(mod: unknown): AssetRecord[] {
  if (Array.isArray(mod)) return mod.filter(isAssetRecordShape);
  if (typeof mod !== "object" || mod === null) return [];
  const record = mod as Record<string, unknown>;
  for (const key of ["assets", "records", "items", "assetRecords"]) {
    if (Array.isArray(record[key])) {
      return (record[key] as unknown[]).filter(isAssetRecordShape);
    }
  }
  if (Array.isArray(record.default)) {
    return (record.default as unknown[]).filter(isAssetRecordShape);
  }
  if (typeof record.default === "object" && record.default !== null) {
    const nested = extractAssetsFromModule(record.default);
    if (nested.length > 0) return nested;
  }
  return isAssetRecordShape(record) ? [record] : [];
}

/** Collect AssetRecords from a glob module map (deterministic order). */
export function loadAssetsFromModules(modules: ModuleMap): AssetRecord[] {
  return collectFromModules<AssetRecord>(modules, extractAssetsFromModule);
}

export interface AssetRegistry {
  /** All assets sorted by ID (deterministic output). */
  readonly assets: readonly AssetRecord[];
  readonly byId: ReadonlyMap<string, AssetRecord>;
  getById(assetId: string): AssetRecord | undefined;
  has(assetId: string): boolean;
}

/**
 * Build an ID-indexed asset registry. Throws on duplicate asset IDs
 * at build time — duplicates are a contract violation, never silently
 * merged (ResponsiveAsset's former first-wins de-duplication is
 * superseded by this fail-visible behaviour).
 */
export function createAssetRegistry(assets: readonly AssetRecord[]): AssetRegistry {
  const byId = new Map<string, AssetRecord>();
  for (const asset of assets) {
    if (byId.has(asset.id)) {
      throw new Error(
        `createAssetRegistry: duplicate AssetRecord ID "${asset.id}" — IDs must be unique and stable`,
      );
    }
    byId.set(asset.id, asset);
  }
  const sorted = [...assets].sort((a, b) => a.id.localeCompare(b.id));
  return {
    assets: sorted,
    byId,
    getById: (assetId: string) => byId.get(assetId),
    has: (assetId: string) => byId.has(assetId),
  };
}

// Eager glob of M-owned asset record modules. Absent folder -> {}.
// Note: this also matches content/assets/issues.ts; extraction is
// shape-filtered, so DataIssue records contribute nothing here.
const domainAssetModules = import.meta.glob("../content/assets/*.ts", {
  eager: true,
}) as ModuleMap;

/** Raw glob map of asset modules (for diagnostics/tooling). */
export const DOMAIN_ASSET_MODULES: ModuleMap = domainAssetModules;

/** All M-registered assets merged deterministically (module path, then declaration order). */
export const ALL_ASSETS: AssetRecord[] = loadAssetsFromModules(domainAssetModules);

/** ID-indexed, ID-sorted asset registry for ResponsiveAsset (Agent U). */
export const ASSET_REGISTRY: AssetRegistry = createAssetRegistry(ALL_ASSETS);

/** Convenience lookup used by ResponsiveAsset (Agent U, ST-003). */
export function getAssetById(assetId: string): AssetRecord | undefined {
  return ASSET_REGISTRY.getById(assetId);
}
