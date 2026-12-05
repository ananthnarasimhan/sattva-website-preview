/**
 * ST-010 (Agent M) — authorised-local-asset inventory records.
 *
 * Contract v1 AssetRecord[] (site/src/contracts/asset.ts).
 * Source of every record: `sattva-website-content.md` (captured
 * 2026-12-05 — capturedAt below is taken from that document's header,
 * line 4). No asset was downloaded for this story: no explicit
 * authorisation and no local copies were supplied in this project, so
 * every record is intentionally unresolved (`status: "missing"`, no
 * `localPath`, no width/height/checksum) with a real DataIssue ID.
 * The renderer (Agent U, components/media) must show a bold-red
 * marker for these records — never a remote image, stock photo, or
 * generated substitute presented as a real Sattva site/customer.
 *
 * Identity honesty rules applied throughout (ACT-021/028):
 * - Filenames/contexts are provenance, NOT confirmed depictions. A
 *   file named e.g. `vichoor.jpg` is recorded with its capturing
 *   context, but whether it actually depicts that facility is
 *   unidentified in the source and needs confirmation.
 * - `asset-bg-01` (`bg_1.jpg`) is used in two different facility
 *   contexts (Manali in §7, Bengaluru in §9), so its ID deliberately
 *   does not assert any facility.
 * - Client logos (`clients/N.jpg`) carry no client names anywhere in
 *   the source capture; none are guessed here.
 * - Award captions are reproduced only where the capture places the
 *   caption unambiguously after its image; the ambiguous/no-caption
 *   cases are flagged in docs/asset-register.md.
 * - Every `alt` is an unresolved EvidenceField: no alt text is
 *   invented for unidentified content, and `decorative` is left
 *   unset because no decorative/informative decision has been made.
 *
 * Asset IDs are implementation data (ResponsiveAsset({ assetId }));
 * they assert nothing about who/what an image depicts.
 */
import type { AssetRecord } from "../../contracts/asset";
import type { EvidenceField } from "../../contracts/evidence-field";
import type { SourceRef } from "../../contracts/source-ref";

const DOCUMENT = "sattva-website-content.md";
/** Explicitly supplied by the source document header (line 4). */
const CAPTURED_AT = "2026-12-05";

function ref(section: string, sourceUrl?: string): SourceRef {
  const r: SourceRef = { document: DOCUMENT, section };
  if (sourceUrl !== undefined) r.sourceUrl = sourceUrl;
  r.capturedAt = CAPTURED_AT;
  return r;
}

/** Unresolved alt: text depends on unidentified content / missing rights. */
function unresolvedAlt(issueId: string, sourceRefs: SourceRef[]): EvidenceField<string> {
  return { status: "needs-confirmation", issueId, sourceRefs };
}

function unresolved(opts: {
  id: string;
  kind: AssetRecord["kind"];
  issueId: string;
  sourceRefs: SourceRef[];
}): AssetRecord {
  return {
    id: opts.id,
    kind: opts.kind,
    status: "missing",
    issueId: opts.issueId,
    alt: unresolvedAlt(opts.issueId, opts.sourceRefs),
    sourceRefs: opts.sourceRefs,
  };
}

const IMG = "https://sattva.in/images/";

export const assets: AssetRecord[] = [
  // ---------------------------------------------------------- global brand
  unresolved({
    id: "asset-logo-01",
    kind: "logo",
    issueId: "DATA-GLOBAL-BRAND",
    sourceRefs: [
      ref(
        "Global header, navigation and footer — Header top bar (logo links to index.php; repeated on every page)",
        `${IMG}logo_footer.png`,
      ),
    ],
  }),

  // ------------------------------------------------------- facility images
  unresolved({
    id: "asset-new-icd-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    sourceRefs: [
      ref("§1 Home — New ICD and Warehouse at Bengaluru (announcement image)", `${IMG}New-ICD.jpg`),
    ],
  }),
  unresolved({
    id: "asset-bg-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    sourceRefs: [
      ref("§7 Container Freight Stations — Manali, Chennai (after Infrastructure list)", `${IMG}bg_1.jpg`),
      ref("§9 Logistics Park — Bengaluru (after Infrastructure list; same file reused)", `${IMG}bg_1.jpg`),
    ],
  }),
  unresolved({
    id: "asset-vichoor-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    sourceRefs: [ref("§7 Container Freight Stations — Vichoor, Chennai", `${IMG}vichoor.jpg`)],
  }),
  unresolved({
    id: "asset-ambur-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    sourceRefs: [ref("§7 Container Freight Stations — Ambur", `${IMG}ambur.jpg`)],
  }),
  unresolved({
    id: "asset-visakhapatnam-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    sourceRefs: [ref("§7 Container Freight Stations — Visakhapatnam", `${IMG}visakha.jpg`)],
  }),
  unresolved({
    id: "asset-arakkonam-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    sourceRefs: [ref("§8 Inland Container Depots — SICAL SATTVA ICD (Arakkonam)", `${IMG}arakkonam.jpg`)],
  }),
  unresolved({
    id: "asset-pondicherry-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    sourceRefs: [
      ref("§8 Inland Container Depots — Pondicherry", `${IMG}pondicherry.jpg`),
      ref("§9 Logistics Park — Pondicherry (same file reused)", `${IMG}pondicherry.jpg`),
    ],
  }),
  unresolved({
    id: "asset-bengaluru-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    sourceRefs: [ref("§8 Inland Container Depots — Bengaluru", `${IMG}bengaluru.jpg`)],
  }),
  unresolved({
    id: "asset-gummidipoondi-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    sourceRefs: [ref("§9 Logistics Park — Gummidipoondi", `${IMG}gummidipoondi.jpg`)],
  }),
  unresolved({
    id: "asset-bg-04",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-FACILITY-IMAGES",
    sourceRefs: [
      ref("§6 4PL Logistics (after Services list, before Infrastructure)", `${IMG}bg_4.jpg`),
    ],
  }),

  // -------------------------------------------------------------- portraits
  unresolved({
    id: "asset-founder-portrait-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-PORTRAITS",
    sourceRefs: [ref("§3 Founder (portrait image; person identity not confirmed in source)", `${IMG}founder.jpg`)],
  }),

  // ----------------------------------------------------------------- awards
  unresolved({
    id: "asset-award-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-AWARDS",
    sourceRefs: [ref("§5 Awards — awards4.png (caption captured after image: “Corporate Social Responsibility Award of the year 2012 - SATTVA GROUP”)", `${IMG}awards4.png`)],
  }),
  unresolved({
    id: "asset-award-02",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-AWARDS",
    sourceRefs: [ref("§5 Awards — awards5.png (caption captured after image: “Best Inland Container Depot of the year 2012 - SATTVA LOGISTICS GROUP”)", `${IMG}awards5.png`)],
  }),
  unresolved({
    id: "asset-award-03",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-AWARDS",
    sourceRefs: [ref("§5 Awards — awards6.png (no caption between this image and the next in source; caption unidentified)", `${IMG}awards6.png`)],
  }),
  unresolved({
    id: "asset-award-04",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-AWARDS",
    sourceRefs: [ref("§5 Awards — awards7.png (caption text “2015 Exim awared” follows this image; association ambiguous in source)", `${IMG}awards7.png`)],
  }),
  unresolved({
    id: "asset-award-05",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-AWARDS",
    sourceRefs: [ref("§5 Awards — awards9.png (caption captured after image: “Award shield 1”)", `${IMG}awards9.png`)],
  }),
  unresolved({
    id: "asset-award-06",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-AWARDS",
    sourceRefs: [ref("§5 Awards — awards10.png (caption captured after image: “Chairman Award recd from Nirmala Sitharaman-ministry of shipping -2-2016”)", `${IMG}awards10.png`)],
  }),
  unresolved({
    id: "asset-award-07",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-AWARDS",
    sourceRefs: [ref("§5 Awards — awards11.png (caption captured after image: “Sattva-CFS Specific Award 2015”)", `${IMG}awards11.png`)],
  }),
  unresolved({
    id: "asset-award-08",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-AWARDS",
    sourceRefs: [ref("§5 Awards — awards12.png (caption captured after image: “Sattva-CFS Specific Award 2014”)", `${IMG}awards12.png`)],
  }),

  // ------------------------------------------------------------ client logos
  // Source capture gives NO client names for any of these 16 files.
  unresolved({
    id: "asset-client-logo-01",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 1 of 16; client unidentified in source)", `${IMG}clients/1.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-02",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 2 of 16; client unidentified in source)", `${IMG}clients/2.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-03",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 3 of 16; client unidentified in source)", `${IMG}clients/3.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-04",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 4 of 16; client unidentified in source)", `${IMG}clients/4.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-05",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 5 of 16; client unidentified in source)", `${IMG}clients/5.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-06",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 6 of 16; client unidentified in source)", `${IMG}clients/6.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-07",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 7 of 16; client unidentified in source)", `${IMG}clients/7.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-08",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 8 of 16; client unidentified in source)", `${IMG}clients/8.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-09",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 9 of 16; client unidentified in source)", `${IMG}clients/9.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-10",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 10 of 16; client unidentified in source)", `${IMG}clients/10.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-11",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 11 of 16; client unidentified in source)", `${IMG}clients/11.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-12",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 12 of 16; client unidentified in source)", `${IMG}clients/12.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-13",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 13 of 16; client unidentified in source)", `${IMG}clients/13.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-14",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 14 of 16; client unidentified in source)", `${IMG}clients/14.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-15",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 15 of 16; client unidentified in source)", `${IMG}clients/15.jpg`)],
  }),
  unresolved({
    id: "asset-client-logo-16",
    kind: "logo",
    issueId: "DATA-ASSETS-PERMISSION-CLIENT-LOGOS",
    sourceRefs: [ref("§1 Home — Clients (logo 16 of 16; client unidentified in source)", `${IMG}clients/16.jpg`)],
  }),

  // ----------------------------------------------------------- video artwork
  // The Home “Corporate presentation” is a Vimeo embed. No poster/
  // artwork file URL is captured in the source document; this record
  // covers the poster slot only and must not be read as a file.
  unresolved({
    id: "asset-video-poster-01",
    kind: "video-poster",
    issueId: "DATA-ASSETS-PERMISSION-VIDEO-ARTWORK",
    sourceRefs: [
      ref(
        "§1 Home — Corporate presentation (Vimeo embed https://player.vimeo.com/video/505989028; no poster file captured)",
        "https://vimeo.com/505989028",
      ),
    ],
  }),

  // ------------------------------------------------------ general/home images
  unresolved({
    id: "asset-hero-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Hero sliders, slide 1: “Entering The Era of Ecologistics”", `${IMG}slider2.jpg`)],
  }),
  unresolved({
    id: "asset-hero-02",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Hero sliders, slide 2: “Logistics For The Present And The Future”", `${IMG}slider3.jpg`)],
  }),
  unresolved({
    id: "asset-hero-03",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Hero sliders, slide 3: “Innovation. Excellence. Accountable.”", `${IMG}slider4.jpg`)],
  }),
  unresolved({
    id: "asset-service-cfs-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Logistics Services: CFS card", `${IMG}s2.jpg`)],
  }),
  unresolved({
    id: "asset-service-icd-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Logistics Services: ICD card", `${IMG}s3.jpg`)],
  }),
  unresolved({
    id: "asset-service-4pl-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Logistics Services: 4PL Logistics card", `${IMG}s9.jpg`)],
  }),
  unresolved({
    id: "asset-service-rail-terminal-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Logistics Services: Container Rail Terminal card", `${IMG}s6.jpg`)],
  }),
  unresolved({
    id: "asset-service-export-warehousing-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Logistics Services: Export Warehousing card", `${IMG}s4.jpg`)],
  }),
  unresolved({
    id: "asset-service-bonded-warehousing-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Logistics Services: Public Bonded Warehousing card", `${IMG}s8.jpg`)],
  }),
  unresolved({
    id: "asset-service-logistics-parks-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Logistics Services: Logistics Parks card", `${IMG}s7.jpg`)],
  }),
  unresolved({
    id: "asset-service-transportation-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Logistics Services: Transportation card", `${IMG}s5.jpg`)],
  }),
  unresolved({
    id: "asset-multimodal-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Multi-modal Logistics section image (subject unidentified in source)", `${IMG}sattva-m.jpg`)],
  }),
  unresolved({
    id: "asset-sustainability-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Sustainability section image (subject unidentified in source)", `${IMG}sustainability.jpg`)],
  }),
  unresolved({
    id: "asset-focus-background-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Our Focus section background image (subject unidentified in source)", `${IMG}popup_bg.jpg`)],
  }),
  unresolved({
    id: "asset-industry-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Industries We Serve: Industrial", `${IMG}icon-box-img-1.jpg`)],
  }),
  unresolved({
    id: "asset-industry-02",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Industries We Serve: Automotive", `${IMG}icon-box-img-2.jpg`)],
  }),
  unresolved({
    id: "asset-industry-03",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Industries We Serve: Consumer and Retail", `${IMG}icon-box-img-3.jpg`)],
  }),
  unresolved({
    id: "asset-industry-04",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Industries We Serve: Technology", `${IMG}icon-box-img-4.jpg`)],
  }),
  unresolved({
    id: "asset-footprint-map-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Our Footprint map graphic (locations depicted unidentified in source; text list required beside it per ACT-021)", `${IMG}map.jpg`)],
  }),
  unresolved({
    id: "asset-allied-agro-card-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Allied Services: Agro Processing card", `${IMG}blog_img_2.jpg`)],
  }),
  unresolved({
    id: "asset-allied-it-card-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Allied Services: IT Services card", `${IMG}blog_img_3.jpg`)],
  }),
  unresolved({
    id: "asset-philosophy-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§2 Philosophy (image after body text; subject unidentified in source)", `${IMG}sattva-abt.jpg`)],
  }),
  unresolved({
    id: "asset-engineering-01",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§11 Engineering & Construction — Infrastructure section image (subject unidentified in source)", `${IMG}ec_4.jpg`)],
  }),
];

/** Lookup by stable asset ID (returns undefined for unknown IDs). */
export function getAssetById(assetId: string): AssetRecord | undefined {
  return assets.find((a) => a.id === assetId);
}
