/**
 * ST-021 (Agent F) — preview metadata rules helper.
 *
 * F-owned metadata contract for every emitted HTML page. PreviewLayout
 * (Agent U) currently hardcodes the robots meta and banner text; this
 * module is the single source of truth for those strings and for the
 * title/description/canonical/OG rules below. U adoption is requested
 * in work-status/ST-021.md (layout edits are U's, never F's here).
 *
 * Rules (stories.md ST-021 + §2):
 * - `robots` is ALWAYS "noindex, nofollow" — there is no input that
 *   removes or weakens it in the preview.
 * - Titles come from the F-owned route manifest (derived when the
 *   caller passes none) or a caller-supplied full title. Manifest
 *   titles are working labels (sourced page scope), never invented
 *   proof points or approval claims.
 * - Descriptions are optional; when present they must be truthful
 *   preview-scope text — no placeholder/example domains, no email
 *   addresses, no "approved for operational use" / certified /
 *   guaranteed claims (narrow guardrail patterns; semantic truth of
 *   a description remains the page owner's responsibility).
 * - Missing absolute inputs (canonical URL, OG image origin) cause
 *   OMISSION — never `https://example.com`, never a guessed account
 *   or production host, never a fake share image, and never a
 *   placeholder inside a machine-readable URL tag. Invalid supplied
 *   absolute inputs are validation ERRORS, not silent fallbacks.
 * - No production sitemap, JSON-LD, GSC token, CNAME, analytics, or
 *   production canonical is produced by this helper, ever.
 * - OG image, when an absolute origin is actually supplied AND an
 *   approved local image path is supplied, resolves through
 *   assetPath() (base-aware) against that origin. Without a supplied
 *   origin the OG image is omitted.
 */
import { getRouteById } from "../config/routes";
import { assetPath } from "./base-path";
import {
  assertNoValidationErrors,
  isPlaceholderValue,
  type ValidationError,
} from "./validation";

export const PREVIEW_ROBOTS_CONTENT = "noindex, nofollow";
export const PREVIEW_BANNER_TEXT =
  "Website preview — content requires review; not for operational use.";
export const PREVIEW_TITLE_SUFFIX = "— Sattva website preview";

export interface PageMetadataInput {
  /** Manifest routeId (site/src/config/routes.ts). Required. */
  routeId: string;
  /** Full document title. Derived from the manifest when omitted. */
  title?: string;
  /** Optional preview-scope description. Omit rather than invent. */
  description?: string;
  /**
   * Absolute canonical URL, ONLY when a real origin has been approved
   * and supplied. Omit in the preview (the default) — never guessed.
   */
  canonicalUrl?: string;
  /**
   * Absolute site origin (e.g. an approved https origin), ONLY when
   * actually supplied by deployment configuration. Used solely to
   * absolutise an OG image. Omit → OG image omitted.
   */
  siteOrigin?: string;
  /** Approved LOCAL OG image path (resolved via assetPath). Never remote. */
  ogImagePath?: string;
}

export interface PageMetadata {
  routeId: string;
  title: string;
  description?: string;
  /** Always PREVIEW_ROBOTS_CONTENT in the preview. */
  robots: typeof PREVIEW_ROBOTS_CONTENT;
  /** Present only when a valid absolute canonicalUrl was supplied. */
  canonicalUrl?: string;
  /** Present only when both a valid siteOrigin and local ogImagePath were supplied. */
  ogImageUrl?: string;
}

const EXAMPLE_DOMAIN = /example\.(com|org)\b/i;
const EMAIL_PATTERN = /\S+@\S+\.\S+/;
const UNVERIFIED_CLAIM =
  /\b(approved for operational use|certified|guaranteed)\b/i;
const OG_IMAGE_EXTENSION = /\.(png|jpe?g|webp|svg|avif)$/i;

function metadataError(
  code: string,
  message: string,
  path: string,
): ValidationError {
  return { code, message, path };
}

function isValidAbsoluteHttpUrl(raw: string): boolean {
  if (raw.trim() === "" || /\s/.test(raw.trim())) return false;
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return false;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return false;
  if (url.hostname === "") return false;
  if (url.username !== "" || url.password !== "") return false;
  return true;
}

/**
 * Derived document title for a manifest route:
 * "<manifest title> — Sattva website preview".
 * Throws on an unknown routeId (callers wanting the error list should
 * use validatePageMetadata instead).
 */
export function getPreviewTitle(routeId: string, customTitle?: string): string {
  if (typeof customTitle === "string" && customTitle.trim() !== "") {
    return customTitle.trim();
  }
  const route = getRouteById(routeId);
  if (!route) {
    throw new Error(
      `getPreviewTitle: unknown routeId "${routeId}" (not in the route manifest)`,
    );
  }
  return `${route.title} ${PREVIEW_TITLE_SUFFIX}`;
}

/** Validate a metadata input. Empty error array = valid. */
export function validatePageMetadata(input: PageMetadataInput): ValidationError[] {
  const errors: ValidationError[] = [];
  const route = getRouteById(input.routeId);
  if (!route) {
    errors.push(
      metadataError(
        "unknown-route",
        `Unknown routeId "${input.routeId}" — titles must come from the route manifest`,
        "routeId",
      ),
    );
  }

  if (input.title !== undefined) {
    if (isPlaceholderValue(input.title)) {
      errors.push(
        metadataError("invalid-title", "Title must be non-empty, non-placeholder text (or omit it to derive from the manifest)", "title"),
      );
    } else if (input.title.length > 160) {
      errors.push(metadataError("title-too-long", "Title exceeds 160 characters", "title"));
    }
  }
  if (typeof input.title === "string" && EXAMPLE_DOMAIN.test(input.title)) {
    errors.push(metadataError("example-domain-not-allowed", "Title must not contain example.com/org — never emit placeholder domains", "title"));
  }

  if (input.description !== undefined) {
    if (isPlaceholderValue(input.description)) {
      errors.push(
        metadataError("invalid-description", "Description, when present, must be non-empty truthful preview text — omit it instead of using a placeholder", "description"),
      );
    } else {
      if (input.description.length > 500) {
        errors.push(metadataError("description-too-long", "Description exceeds 500 characters", "description"));
      }
      if (EXAMPLE_DOMAIN.test(input.description)) {
        errors.push(metadataError("example-domain-not-allowed", "Description must not contain example.com/org", "description"));
      }
      if (EMAIL_PATTERN.test(input.description)) {
        errors.push(metadataError("public-exposure", "Description must not contain an email address or other personal data", "description"));
      }
      if (UNVERIFIED_CLAIM.test(input.description)) {
        errors.push(
          metadataError(
            "unverified-approval-claim",
            'Description must not claim approval/certification ("approved for operational use", "certified", "guaranteed") without supplied approval evidence',
            "description",
          ),
        );
      }
    }
  }

  if (input.canonicalUrl !== undefined) {
    if (!isValidAbsoluteHttpUrl(input.canonicalUrl) || EXAMPLE_DOMAIN.test(input.canonicalUrl)) {
      errors.push(
        metadataError(
          "invalid-canonical-url",
          "canonicalUrl, when supplied, must be a real absolute http(s) URL (no placeholders, no userinfo) — otherwise omit it entirely",
          "canonicalUrl",
        ),
      );
    }
  }
  if (input.siteOrigin !== undefined) {
    if (!isValidAbsoluteHttpUrl(input.siteOrigin) || EXAMPLE_DOMAIN.test(input.siteOrigin)) {
      errors.push(
        metadataError(
          "invalid-site-origin",
          "siteOrigin, when supplied, must be a real absolute http(s) origin — otherwise omit it (and any OG image)",
          "siteOrigin",
        ),
      );
    }
  }
  if (input.ogImagePath !== undefined) {
    const p = input.ogImagePath.trim();
    if (
      p === "" ||
      isPlaceholderValue(p) ||
      /^(?:https?:)?\/\//i.test(p) ||
      /^[a-z][a-z0-9+.-]*:/i.test(p) ||
      !OG_IMAGE_EXTENSION.test(p)
    ) {
      errors.push(
        metadataError(
          "invalid-og-image",
          "ogImagePath must be an approved LOCAL image path (png/jpg/webp/svg/avif) — remote or guessed share images are never emitted",
          "ogImagePath",
        ),
      );
    }
  }
  return errors;
}

/**
 * Build validated PageMetadata. Throws (via assertNoValidationErrors)
 * on any validation error — invalid absolute inputs are never silently
 * replaced with guessed URLs. Missing optional inputs are simply
 * omitted from the result.
 */
export function buildPageMetadata(input: PageMetadataInput): PageMetadata {
  assertNoValidationErrors(validatePageMetadata(input), "page metadata validation");
  const metadata: PageMetadata = {
    routeId: input.routeId,
    title: getPreviewTitle(input.routeId, input.title),
    robots: PREVIEW_ROBOTS_CONTENT,
  };
  if (typeof input.description === "string" && input.description.trim() !== "") {
    metadata.description = input.description.trim();
  }
  if (input.canonicalUrl !== undefined) {
    metadata.canonicalUrl = new URL(input.canonicalUrl.trim()).href;
  }
  if (input.siteOrigin !== undefined && input.ogImagePath !== undefined) {
    const origin = new URL(input.siteOrigin.trim()).origin;
    metadata.ogImageUrl = `${origin}${assetPath(input.ogImagePath.trim())}`;
  }
  return metadata;
}
