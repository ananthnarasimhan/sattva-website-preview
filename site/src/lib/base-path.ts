/**
 * Contract v1 — base-path utilities (stories.md §3).
 *
 * All internal links and asset URLs must work at both "/" and a non-root
 * base such as the test-only "/preview-fixture/". These helpers prefix
 * the configured base EXACTLY ONCE and preserve, verbatim:
 *  - encoded paths ("%20" stays "%20" — never decoded or re-encoded),
 *  - query strings and fragments,
 *  - trailing slashes.
 * External URLs (http(s)://, protocol-relative //, mailto:, tel:, data:)
 * are handled separately: they pass through unchanged. Callers that
 * render user/source-supplied URLs should check isExternalUrl() first
 * and apply the external-link warning behaviour (Agent U/J).
 *
 * Default base comes from Astro/Vite `import.meta.env.BASE_URL`, which
 * Astro sets from the `base` in astro.config.mjs (ASTRO_BASE env). Tests
 * and non-Astro callers may pass an explicit base — string or options.
 */

export interface BasePathOptions {
  /** Explicit base, e.g. "/" (root), "/preview-fixture/", or "preview-fixture". */
  base?: string;
}

const EXTERNAL_SCHEME = /^(?:https?:|mailto:|tel:|data:|blob:)/i;

/** True for http(s)://, protocol-relative //host, mailto:, tel:, data:, blob: URLs. */
export function isExternalUrl(value: string): boolean {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (trimmed.startsWith("//")) return true;
  return EXTERNAL_SCHEME.test(trimmed);
}

/**
 * Normalise a base to "" (root) or "/segment[/segment...]" with no
 * trailing slash. Query/fragment suffixes on the base are discarded.
 */
export function normalizeBase(base?: string | null): string {
  if (base === null || base === undefined) return "";
  let raw = String(base).trim();
  if (raw === "" || raw === "/") return "";
  const suffixAt = raw.search(/[?#]/);
  if (suffixAt >= 0) raw = raw.slice(0, suffixAt);
  const withLeadingSlash = raw.startsWith("/") ? raw : `/${raw}`;
  const stripped = withLeadingSlash.replace(/\/+$/, "");
  return stripped === "/" ? "" : stripped;
}

/** The build-configured base (Astro BASE_URL), normalised. "" means root hosting. */
export function getConfiguredBase(): string {
  const env = (import.meta as { env?: { BASE_URL?: string } }).env;
  return normalizeBase(env?.BASE_URL);
}

function resolveBase(options?: BasePathOptions | string): string {
  if (typeof options === "string") return normalizeBase(options);
  if (options && typeof options.base === "string") return normalizeBase(options.base);
  return getConfiguredBase();
}

/** Split a path into pathname + verbatim suffix (first "?" or "#"). */
function splitSuffix(raw: string): { pathname: string; suffix: string } {
  const at = raw.search(/[?#]/);
  if (at < 0) return { pathname: raw, suffix: "" };
  return { pathname: raw.slice(0, at), suffix: raw.slice(at) };
}

function applyBase(rawPath: string, options?: BasePathOptions | string): string {
  if (typeof rawPath !== "string") {
    throw new TypeError(`sitePath/assetPath expect a string path, got ${typeof rawPath}`);
  }
  // External URLs are handled separately — pass through untouched.
  if (isExternalUrl(rawPath)) return rawPath;

  const base = resolveBase(options);

  // Empty, fragment-only, and query-only references are same-page refs.
  if (rawPath === "") return base ? `${base}/` : "/";
  if (rawPath.startsWith("#") || rawPath.startsWith("?")) return rawPath;

  const { pathname, suffix } = splitSuffix(rawPath);
  if (pathname === "") return rawPath;

  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  // Already prefixed exactly once (also the bare-base case) — never double-prefix.
  if (base && (normalizedPath === base || normalizedPath.startsWith(`${base}/`))) {
    return `${normalizedPath}${suffix}`;
  }

  return `${base}${normalizedPath}${suffix}`;
}

/**
 * Prefix an internal route or path with the configured base exactly once.
 * Accepts route paths ("/contact/"), relative paths ("contact/"),
 * encoded paths ("/a%20b/"), and paths with query/fragment
 * ("/tariffs/?type=bond#top"). Trailing slashes are preserved.
 */
export function sitePath(routeOrPath: string, options?: BasePathOptions | string): string {
  return applyBase(routeOrPath, options);
}

/** Same base policy for local assets, e.g. assetPath("/assets/hero%20img.jpg"). */
export function assetPath(path: string, options?: BasePathOptions | string): string {
  return applyBase(path, options);
}

/**
 * ST-021 disposition (Agent F) for ST-003 contract request 3 —
 * the frozen allowed-external-link rule, mirroring EvidenceLink's
 * render-point checks exactly: http(s) only, parseable, hostname
 * present, no whitespace, no userinfo credentials. Returns the
 * normalised href, or null when the value must NOT become a link.
 *
 * Disposition for a sourced-but-disallowed value is deliberately
 * "label as plain text, no href" (never `href="#"`, never an unsafe
 * scheme, no fabricated issue marker): a malformed sourced URL is a
 * content defect for its owner to fix upstream (the ST-002 validator
 * already rejects placeholder/dummy URLs), not a missing-data gap
 * with an invented issue ID. Unresolved fields never reach this
 * helper — EvidenceLink delegates those to MissingData.
 * Agent U may replace EvidenceLink's local copy with this helper.
 */
export function getAllowedHttpUrl(raw: string): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (trimmed === "" || /\s/.test(trimmed)) return null;
  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (url.hostname === "") return null;
  // Credentials in a public preview link are never appropriate.
  if (url.username !== "" || url.password !== "") return null;
  return url.href;
}
