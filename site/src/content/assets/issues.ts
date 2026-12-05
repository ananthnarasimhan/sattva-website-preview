/**
 * ST-010 (Agent M) — media-domain DataIssue records (contract v1).
 *
 * Loaded automatically by site/src/lib/registry.ts via the
 * `../content/<domain>/issues.ts` glob (domain: assets). All IDs are
 * unique and stable; reviewers are ROLES only (no named assignees).
 * Labels/requestedInfo are public-safe: no withheld values, no
 * personal contacts, no raw source extracts beyond what the capture
 * already publishes as image contexts.
 *
 * Grouping (stories.md §4): the logo record keeps the group ID
 * DATA-GLOBAL-BRAND; every other category is a child of
 * DATA-ASSETS-PERMISSION. NOTE for Agent F/G integration: if the
 * global domain (ST-005) later defines DATA-GLOBAL-BRAND itself, the
 * duplicate must be reconciled there — the registry throws on
 * duplicate IDs. M defines it here because the ST-010 brief assigns
 * the logo record to that group ID.
 *
 * Every issue is `missing` (no authorised local copy supplied, no
 * rights supplied) and `publicationBlocked` (the affected image slot
 * cannot publish until an authorised local file + rights exist).
 * Each issue's fieldPaths list both `assets.<id>` (the asset record
 * slot) and `assets.<id>.alt` (its unresolved alt field) for every
 * covered asset, so validateFieldIssueReferences passes.
 */
import type { DataIssue } from "../../contracts/data-issue";

const DOCUMENT = "sattva-website-content.md";
const CAPTURED_AT = "2026-12-05";

function pathsFor(assetIds: readonly string[]): string[] {
  return assetIds.flatMap((id) => [`assets.${id}`, `assets.${id}.alt`]);
}

const BRAND_ASSETS = ["asset-logo-01"] as const;

const FACILITY_ASSETS = [
  "asset-new-icd-01",
  "asset-bg-01",
  "asset-vichoor-01",
  "asset-ambur-01",
  "asset-visakhapatnam-01",
  "asset-arakkonam-01",
  "asset-pondicherry-01",
  "asset-bengaluru-01",
  "asset-gummidipoondi-01",
  "asset-bg-04",
] as const;

const PORTRAIT_ASSETS = ["asset-founder-portrait-01"] as const;

const AWARD_ASSETS = [
  "asset-award-01",
  "asset-award-02",
  "asset-award-03",
  "asset-award-04",
  "asset-award-05",
  "asset-award-06",
  "asset-award-07",
  "asset-award-08",
] as const;

const CLIENT_ASSETS = [
  "asset-client-logo-01",
  "asset-client-logo-02",
  "asset-client-logo-03",
  "asset-client-logo-04",
  "asset-client-logo-05",
  "asset-client-logo-06",
  "asset-client-logo-07",
  "asset-client-logo-08",
  "asset-client-logo-09",
  "asset-client-logo-10",
  "asset-client-logo-11",
  "asset-client-logo-12",
  "asset-client-logo-13",
  "asset-client-logo-14",
  "asset-client-logo-15",
  "asset-client-logo-16",
] as const;

const VIDEO_ASSETS = ["asset-video-poster-01"] as const;

const GENERAL_ASSETS = [
  "asset-hero-01",
  "asset-hero-02",
  "asset-hero-03",
  "asset-service-cfs-01",
  "asset-service-icd-01",
  "asset-service-4pl-01",
  "asset-service-rail-terminal-01",
  "asset-service-export-warehousing-01",
  "asset-service-bonded-warehousing-01",
  "asset-service-logistics-parks-01",
  "asset-service-transportation-01",
  "asset-multimodal-01",
  "asset-sustainability-01",
  "asset-focus-background-01",
  "asset-industry-01",
  "asset-industry-02",
  "asset-industry-03",
  "asset-industry-04",
  "asset-footprint-map-01",
  "asset-allied-agro-card-01",
  "asset-allied-it-card-01",
  "asset-philosophy-01",
  "asset-engineering-01",
] as const;

const ALL_ROUTE_IDS = [
  "home",
  "about",
  "about-philosophy",
  "about-founder",
  "about-management",
  "about-awards",
  "about-corporate-office",
  "logistics",
  "logistics-4pl",
  "logistics-cfs",
  "logistics-icd",
  "logistics-parks",
  "locations",
  "location-manali",
  "location-vichoor",
  "location-ambur",
  "location-visakhapatnam",
  "location-arakkonam",
  "location-pondicherry",
  "location-bengaluru",
  "location-gummidipoondi",
  "allied",
  "allied-engineering",
  "allied-agro",
  "allied-it",
  "tariffs",
  "contact",
  "request-quote",
  "tracking",
  "review",
  "not-found",
] as const;

export const issues: DataIssue[] = [
  {
    id: "DATA-GLOBAL-BRAND",
    label: "approved logo files and reuse rights",
    // ST-021 serial integration (Agent F, authorised one-line merge):
    // "global.logo" added so the global domain's logo field validates
    // against this single assets-owned definition under EITHER
    // canonical registration (G currently registers it as
    // "assets.asset-logo-01" in GLOBAL_EVIDENCE_FIELDS; see
    // work-status/ST-005.md + ST-021.md). Single definition stays here.
    fieldPaths: [...pathsFor(BRAND_ASSETS), "global.logo"],
    status: "missing",
    requestedInfo:
      "Provide approved logo files (including the header/footer logo) as authorised local copies with reuse rights, plus any applicable brand guidance. Until then the preview shows the sourced text wordmark and this marker; no logo image is fetched remotely.",
    requestedReviewerRole: "brand owner",
    sourceRefs: [
      { document: DOCUMENT, section: "Global header, navigation and footer — Header top bar", sourceUrl: "https://sattva.in/images/logo_footer.png", capturedAt: CAPTURED_AT },
    ],
    affectedRoutes: [...ALL_ROUTE_IDS],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    label: "authorised facility photos with confirmed identities and rights",
    fieldPaths: pathsFor(FACILITY_ASSETS),
    status: "missing",
    requestedInfo:
      "Provide authorised local copies of the facility-context photos with confirmed subject identities (which site/building each photo actually depicts) and reuse rights, or confirm replacements. One background file is reused for two different facility contexts in the source, so its subject needs explicit confirmation. Until then facility/media slots show markers; no stock or borrowed photos are substituted.",
    requestedReviewerRole: "operations lead",
    sourceRefs: [
      { document: DOCUMENT, section: "§§6–9 facility/service pages (bg_4, bg_1, vichoor, ambur, visakha, arakkonam, pondicherry, bengaluru, gummidipoondi) and §1 Home — New ICD and Warehouse at Bengaluru", capturedAt: CAPTURED_AT },
    ],
    affectedRoutes: [
      "home",
      "logistics-4pl",
      "logistics-cfs",
      "logistics-icd",
      "logistics-parks",
      "location-manali",
      "location-vichoor",
      "location-ambur",
      "location-visakhapatnam",
      "location-arakkonam",
      "location-pondicherry",
      "location-bengaluru",
      "location-gummidipoondi",
    ],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ASSETS-PERMISSION-PORTRAITS",
    label: "authorised portrait photos with confirmed person identities and consent",
    fieldPaths: pathsFor(PORTRAIT_ASSETS),
    status: "missing",
    requestedInfo:
      "Provide authorised local portrait copies with confirmed person identities and publication consent for each portrait slot (the Founder page portrait is captured; the Management page has no portrait files in the source capture, so any management portraits need supply rather than inference). Until then portrait slots show markers and no person is identified from a filename.",
    requestedReviewerRole: "leadership office",
    sourceRefs: [
      { document: DOCUMENT, section: "§3 Founder (founder.jpg); §4 Management contains no image elements in the source capture", sourceUrl: "https://sattva.in/images/founder.jpg", capturedAt: CAPTURED_AT },
    ],
    affectedRoutes: ["about-founder", "about-management"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ASSETS-PERMISSION-AWARDS",
    label: "authorised award photos with confirmed captions and rights",
    fieldPaths: pathsFor(AWARD_ASSETS),
    status: "missing",
    requestedInfo:
      "Provide authorised local award-photo copies with confirmed caption-to-photo associations, award names/years/recipients, and reuse rights. In the source capture one photo has no following caption and one caption follows two consecutive photos ambiguously, so those associations need confirmation rather than inference. Until then award media slots show markers.",
    requestedReviewerRole: "communications owner",
    sourceRefs: [
      { document: DOCUMENT, section: "§5 Awards (awards4/5/6/7/9/10/11/12.png)", capturedAt: CAPTURED_AT },
    ],
    affectedRoutes: ["about-awards"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    label: "permissioned client logos with confirmed client identities",
    fieldPaths: pathsFor(CLIENT_ASSETS),
    status: "missing",
    requestedInfo:
      "Provide publication permission plus confirmed client identity for each of the 16 client-logo files (the source capture names no client for any file), as authorised local copies, or confirm their removal. Until permission exists there is no client-logo wall in the preview. Never reuse placeholder testimonials as proof.",
    requestedReviewerRole: "customer-relationship owner",
    sourceRefs: [
      { document: DOCUMENT, section: "§1 Home — Clients (clients/1.jpg … clients/16.jpg; clients unidentified in source)", capturedAt: CAPTURED_AT },
    ],
    affectedRoutes: ["home"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ASSETS-PERMISSION-VIDEO-ARTWORK",
    label: "authorised corporate-video poster/artwork or facade decision",
    fieldPaths: pathsFor(VIDEO_ASSETS),
    status: "missing",
    requestedInfo:
      "Provide an authorised local poster/artwork file for the Home corporate-presentation video, or confirm a facade/marker treatment. The source captures only a remote video embed and no poster file; the preview must not auto-load a remote embed. Until supplied, the video slot shows a marker.",
    requestedReviewerRole: "communications owner",
    sourceRefs: [
      { document: DOCUMENT, section: "§1 Home — Corporate presentation (Vimeo embed; no poster file captured)", sourceUrl: "https://vimeo.com/505989028", capturedAt: CAPTURED_AT },
    ],
    affectedRoutes: ["home"],
    priority: "P1",
    publicationBlocked: true,
  },
  {
    id: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    label: "authorised general/editorial images with confirmed subjects",
    fieldPaths: pathsFor(GENERAL_ASSETS),
    status: "missing",
    requestedInfo:
      "Provide authorised local copies of the hero, service-card, industry, footprint-map, philosophy, and allied-card images with confirmed subject identities and reuse rights, or confirm replacements/omissions section by section. Subjects are unidentified in the source capture, so alt text cannot be written yet. Until then these media slots show markers; no stock or generated substitutes are presented as real.",
    requestedReviewerRole: "communications owner",
    sourceRefs: [
      { document: DOCUMENT, section: "§1 Home (hero sliders, service cards, industries, footprint, allied cards), §2 Philosophy, §11 Engineering & Construction", capturedAt: CAPTURED_AT },
    ],
    affectedRoutes: ["home", "about-philosophy", "allied-engineering", "allied-agro", "allied-it"],
    priority: "P1",
    publicationBlocked: true,
  },
];
