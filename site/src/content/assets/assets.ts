/**
 * ST-010 (Agent M) — authorised-local-asset inventory records.
 *
 * Contract v1 AssetRecord[] (site/src/contracts/asset.ts).
 * Source of every record: `sattva-website-content.md` (captured
 * 2026-12-05 — capturedAt below is taken from that document's header,
 * line 4). Five slots (asset-hero-02, asset-service-cfs-01,
 * asset-service-icd-01, asset-service-4pl-01,
 * asset-service-logistics-parks-01) were updated 2026-12-05 at user
 * request to carry freely-licensed Wikimedia Commons stock
 * photographs as local files (status "available", /assets/stock/),
 * used ONLY as clearly-labelled illustrative imagery — never
 * presented as Sattva facilities. Credits/licenses: per-record
 * sourceRefs + docs/asset-register.md. On 2026-12-05, under the
 * owner's "show all existing data as-is" decision, 21 further slots
 * (facility, philosophy, founder portrait, awards, global logo)
 * were flipped to "available" with the company's own published
 * images downloaded locally from the captured sattva.in URLs
 * (/assets/originals/, logo under /assets/brand/); their alt text
 * uses as-published framing only and does not assert verified
 * depiction beyond the published source context. Every other record remains
 * intentionally unresolved (`status: "missing"`, no `localPath`, no
 * width/height/checksum) with a real DataIssue ID.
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

/** Download provenance ref added 2026-12-05 (owner show-as-is decision). */
function downloadRef(sourceUrl: string): SourceRef {
  return {
    document: "sattva-website-content.md captured URL",
    section: "downloaded 2026-12-05 per owner show-as-is decision",
    sourceUrl,
  };
}

/**
 * Available record carrying the company's own published image,
 * downloaded locally from its captured sattva.in URL. Alt text is
 * as-published framing only (snapshot-preview): it describes what the
 * source context claims, never a verified depiction. No issueId —
 * available records omit it per contract.
 */
function original(opts: {
  id: string;
  kind: AssetRecord["kind"];
  localPath: string;
  altValue: string;
  width: number;
  height: number;
  checksum: string;
  sourceRefs: SourceRef[];
}): AssetRecord {
  const firstUrl = opts.sourceRefs[0]?.sourceUrl;
  const allRefs: SourceRef[] = firstUrl
    ? [...opts.sourceRefs, downloadRef(firstUrl)]
    : opts.sourceRefs;
  return {
    id: opts.id,
    kind: opts.kind,
    status: "available",
    localPath: opts.localPath,
    alt: {
      status: "sourced",
      value: opts.altValue,
      publication: "snapshot-preview",
      sourceRefs: allRefs,
    },
    width: opts.width,
    height: opts.height,
    checksum: opts.checksum,
    sourceRefs: allRefs,
  };
}

const IMG = "https://sattva.in/images/";

export const assets: AssetRecord[] = [
  // ---------------------------------------------------------- global brand
  original({
    id: "asset-logo-01",
    kind: "logo",
    localPath: "/assets/brand/logo.png",
    altValue:
      "Sattva logo as published on the current website in the global header/footer (source §1).",
    width: 893,
    height: 189,
    checksum: "a591604a5c09bdabb2f278a63985df4747835a4d8d102646c12ce1a816f05d80",
    sourceRefs: [
      ref(
        "Global header, navigation and footer — Header top bar (logo links to index.php; repeated on every page)",
        `${IMG}logo_footer.png`,
      ),
    ],
  }),

  // ------------------------------------------------------- facility images
  original({
    id: "asset-new-icd-01",
    kind: "image",
    localPath: "/assets/originals/asset-new-icd-01.jpg",
    altValue:
      "Photograph as published on the current website for the New ICD and Warehouse at Bengaluru announcement (source §1).",
    width: 1000,
    height: 646,
    checksum: "84dc65eb3fc4e6b3b863a49ac6f9a25caa9d2c9de197d60baa9abd043aad7254",
    sourceRefs: [
      ref("§1 Home — New ICD and Warehouse at Bengaluru (announcement image)", `${IMG}New-ICD.jpg`),
    ],
  }),
  original({
    id: "asset-bg-01",
    kind: "image",
    localPath: "/assets/originals/asset-bg-01.jpg",
    altValue:
      "Photograph as published on the current website in the Manali CFS context (source §7) and the Bengaluru Logistics Park context (source §9); subject not identified in source.",
    width: 1600,
    height: 900,
    checksum: "d9a5a443a8f327dbcf26d4c1a5f629e71988a28ae11b685908816a825a3a03d7",
    sourceRefs: [
      ref("§7 Container Freight Stations — Manali, Chennai (after Infrastructure list)", `${IMG}bg_1.jpg`),
      ref("§9 Logistics Park — Bengaluru (after Infrastructure list; same file reused)", `${IMG}bg_1.jpg`),
    ],
  }),
  original({
    id: "asset-vichoor-01",
    kind: "image",
    localPath: "/assets/originals/asset-vichoor-01.jpg",
    altValue:
      "Photograph as published on the current website for Vichoor, Chennai (source §7).",
    width: 800,
    height: 600,
    checksum: "171e273d2b3d1ddbde677a688f0e2428451142eed9d128648d5ae933c3df72be",
    sourceRefs: [ref("§7 Container Freight Stations — Vichoor, Chennai", `${IMG}vichoor.jpg`)],
  }),
  original({
    id: "asset-ambur-01",
    kind: "image",
    localPath: "/assets/originals/asset-ambur-01.jpg",
    altValue: "Photograph as published on the current website for Ambur (source §7).",
    width: 800,
    height: 600,
    checksum: "69d1e4b102ee49841ea9789286252d4be33fa4a384c93ae6081bfee8866c8d21",
    sourceRefs: [ref("§7 Container Freight Stations — Ambur", `${IMG}ambur.jpg`)],
  }),
  original({
    id: "asset-visakhapatnam-01",
    kind: "image",
    localPath: "/assets/originals/asset-visakhapatnam-01.jpg",
    altValue:
      "Photograph as published on the current website for Visakhapatnam (source §7).",
    width: 800,
    height: 600,
    checksum: "a8d06db2a96862ec4f39c9f5052c863b2b5b818acb961620d300bcbcaa08e048",
    sourceRefs: [ref("§7 Container Freight Stations — Visakhapatnam", `${IMG}visakha.jpg`)],
  }),
  original({
    id: "asset-arakkonam-01",
    kind: "image",
    localPath: "/assets/originals/asset-arakkonam-01.jpg",
    altValue:
      "Photograph as published on the current website for SICAL SATTVA ICD (Arakkonam) (source §8).",
    width: 800,
    height: 600,
    checksum: "99f1889ee03ae9b8a1c3bc72c139c681dcef8db3f5da7f0bdd32e25dcb543ae1",
    sourceRefs: [ref("§8 Inland Container Depots — SICAL SATTVA ICD (Arakkonam)", `${IMG}arakkonam.jpg`)],
  }),
  original({
    id: "asset-pondicherry-01",
    kind: "image",
    localPath: "/assets/originals/asset-pondicherry-01.jpg",
    altValue:
      "Photograph as published on the current website for Pondicherry in the ICD context (source §8) and the Logistics Park context (source §9).",
    width: 800,
    height: 600,
    checksum: "e0b6fd7a4271318311e8153797eb91a73a89b3b49470a41dc0df104a75d6255a",
    sourceRefs: [
      ref("§8 Inland Container Depots — Pondicherry", `${IMG}pondicherry.jpg`),
      ref("§9 Logistics Park — Pondicherry (same file reused)", `${IMG}pondicherry.jpg`),
    ],
  }),
  original({
    id: "asset-bengaluru-01",
    kind: "image",
    localPath: "/assets/originals/asset-bengaluru-01.jpg",
    altValue:
      "Photograph as published on the current website for Bengaluru ICD (source §8).",
    width: 800,
    height: 600,
    checksum: "e19e6e2b055df8d2e5140667d7406c5c94fc38a0fb9c8c567e22e130d3f45fc7",
    sourceRefs: [ref("§8 Inland Container Depots — Bengaluru", `${IMG}bengaluru.jpg`)],
  }),
  original({
    id: "asset-gummidipoondi-01",
    kind: "image",
    localPath: "/assets/originals/asset-gummidipoondi-01.jpg",
    altValue:
      "Photograph as published on the current website for Gummidipoondi Logistics Park (source §9).",
    width: 800,
    height: 600,
    checksum: "ecff9685c3a4f14d179882cf31c13187410faf3c4dd0165a009bca929dabbba1",
    sourceRefs: [ref("§9 Logistics Park — Gummidipoondi", `${IMG}gummidipoondi.jpg`)],
  }),
  original({
    id: "asset-bg-04",
    kind: "image",
    localPath: "/assets/originals/asset-bg-04.jpg",
    altValue:
      "Photograph as published on the current website on the 4PL Logistics page (source §6); subject not identified in source.",
    width: 1600,
    height: 900,
    checksum: "a276904256d0b2ede4392f2d9a031b58ded5977439a65cf8bd3aa41271893568",
    sourceRefs: [
      ref("§6 4PL Logistics (after Services list, before Infrastructure)", `${IMG}bg_4.jpg`),
    ],
  }),

  // -------------------------------------------------------------- portraits
  original({
    id: "asset-founder-portrait-01",
    kind: "image",
    localPath: "/assets/originals/asset-founder-portrait-01.jpg",
    altValue:
      "Portrait photograph as published on the current website on the Founder page (source §3); person identity not confirmed in source.",
    width: 282,
    height: 281,
    checksum: "74c73e70600bebda7e47ae46c880d68067d5c18a6db0f0a951716e45b900cc6b",
    sourceRefs: [ref("§3 Founder (portrait image; person identity not confirmed in source)", `${IMG}founder.jpg`)],
  }),

  // ----------------------------------------------------------------- awards
  original({
    id: "asset-award-01",
    kind: "image",
    localPath: "/assets/originals/asset-award-01.png",
    altValue:
      "Award photograph as published on the current website (source §5) with the published caption “Corporate Social Responsibility Award of the year 2012 - SATTVA GROUP”.",
    width: 251,
    height: 178,
    checksum: "74367a25da12fe97f4c8fd77b50aab9887587204e4835e4b4ef53a3db787e9c1",
    sourceRefs: [ref("§5 Awards — awards4.png (caption captured after image: “Corporate Social Responsibility Award of the year 2012 - SATTVA GROUP”)", `${IMG}awards4.png`)],
  }),
  original({
    id: "asset-award-02",
    kind: "image",
    localPath: "/assets/originals/asset-award-02.png",
    altValue:
      "Award photograph as published on the current website (source §5) with the published caption “Best Inland Container Depot of the year 2012 - SATTVA LOGISTICS GROUP”.",
    width: 251,
    height: 178,
    checksum: "7b1fdff8298940b0c674a476a4127e3d9cc60546093ff6e3c29ad060358a9db1",
    sourceRefs: [ref("§5 Awards — awards5.png (caption captured after image: “Best Inland Container Depot of the year 2012 - SATTVA LOGISTICS GROUP”)", `${IMG}awards5.png`)],
  }),
  original({
    id: "asset-award-03",
    kind: "image",
    localPath: "/assets/originals/asset-award-03.png",
    altValue:
      "Award photograph as published on the current website (source §5); no caption published between this image and the next in source.",
    width: 251,
    height: 178,
    checksum: "915364763ffa497cc5d647678f7a7ab7c8a043ba51aa9a904344dd6fd79b35e8",
    sourceRefs: [ref("§5 Awards — awards6.png (no caption between this image and the next in source; caption unidentified)", `${IMG}awards6.png`)],
  }),
  original({
    id: "asset-award-04",
    kind: "image",
    localPath: "/assets/originals/asset-award-04.png",
    altValue:
      "Award photograph as published on the current website (source §5), followed in source by the text “2015 Exim awared” (association ambiguous in source).",
    width: 251,
    height: 178,
    checksum: "84299813d56b02f46788df0298b026c54561a5c8ab1f187528ce8b9d6d0afb61",
    sourceRefs: [ref("§5 Awards — awards7.png (caption text “2015 Exim awared” follows this image; association ambiguous in source)", `${IMG}awards7.png`)],
  }),
  original({
    id: "asset-award-05",
    kind: "image",
    localPath: "/assets/originals/asset-award-05.png",
    altValue:
      "Award photograph as published on the current website (source §5) with the published caption “Award shield 1”.",
    width: 251,
    height: 178,
    checksum: "e5bc34b175fcaec947cd28de6742c93f531d0ef16ac2b19148f2f48af757b081",
    sourceRefs: [ref("§5 Awards — awards9.png (caption captured after image: “Award shield 1”)", `${IMG}awards9.png`)],
  }),
  original({
    id: "asset-award-06",
    kind: "image",
    localPath: "/assets/originals/asset-award-06.png",
    altValue:
      "Award photograph as published on the current website (source §5) with the published caption “Chairman Award recd from Nirmala Sitharaman-ministry of shipping -2-2016”.",
    width: 251,
    height: 178,
    checksum: "a93a2b741dabce426cd9d26e7f6cb13d8c2832401bc477f7dcf3db9cf8233d59",
    sourceRefs: [ref("§5 Awards — awards10.png (caption captured after image: “Chairman Award recd from Nirmala Sitharaman-ministry of shipping -2-2016”)", `${IMG}awards10.png`)],
  }),
  original({
    id: "asset-award-07",
    kind: "image",
    localPath: "/assets/originals/asset-award-07.png",
    altValue:
      "Award photograph as published on the current website (source §5) with the published caption “Sattva-CFS Specific Award 2015”.",
    width: 251,
    height: 178,
    checksum: "270705da710b0ca4edaea7ac46b86ed4f92bacd6a3333407a2e78de102f012ba",
    sourceRefs: [ref("§5 Awards — awards11.png (caption captured after image: “Sattva-CFS Specific Award 2015”)", `${IMG}awards11.png`)],
  }),
  original({
    id: "asset-award-08",
    kind: "image",
    localPath: "/assets/originals/asset-award-08.png",
    altValue:
      "Award photograph as published on the current website (source §5) with the published caption “Sattva-CFS Specific Award 2014”.",
    width: 251,
    height: 178,
    checksum: "db14707744c096420c067f50ff570823a246f6e4ccf56986830be262d0732415",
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
  {
    id: "asset-hero-02",
    kind: "image",
    status: "available",
    localPath: "/assets/stock/hero-container-terminal.jpg",
    alt: {
      status: "sourced",
      value: "Aerial view of a container terminal with gantry cranes and stacked shipping containers. Illustrative stock photograph — not a Sattva facility.",
      publication: "snapshot-preview",
      sourceRefs: [ref("§1 Home — Hero sliders, slide 2: “Logistics For The Present And The Future”", `${IMG}slider3.jpg`), { document: "Wikimedia Commons", section: "File:Aerial image of the Bremerhaven container terminal (view from the southeast).jpg — Carsten Steger, CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Bremerhaven_container_terminal_(view_from_the_southeast).jpg" }],
    },
    width: 1920,
    height: 1173,
    checksum: "6271b1acb01540a3c66f19f8c4f761db25f47b38b710ec5d52006f506fbef68d",
    sourceRefs: [ref("§1 Home — Hero sliders, slide 2: “Logistics For The Present And The Future”", `${IMG}slider3.jpg`), { document: "Wikimedia Commons", section: "File:Aerial image of the Bremerhaven container terminal (view from the southeast).jpg — Carsten Steger, CC BY-SA 4.0 (illustrative stock, not a Sattva facility)", sourceUrl: "https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Bremerhaven_container_terminal_(view_from_the_southeast).jpg" }, { document: "site/public/assets/stock/renditions/", section: "Responsive 480/768/1024/1280/1600 px resized derivatives generated 2026-12-06 from hero-container-terminal.jpg (aspect ratio preserved, JPEG quality 78; no other changes)", capturedAt: "2026-12-06" }],
  },
  unresolved({
    id: "asset-hero-03",
    kind: "image",
    issueId: "DATA-ASSETS-PERMISSION-GENERAL-IMAGES",
    sourceRefs: [ref("§1 Home — Hero sliders, slide 3: “Innovation. Excellence. Accountable.”", `${IMG}slider4.jpg`)],
  }),
  {
    id: "asset-service-cfs-01",
    kind: "image",
    status: "available",
    localPath: "/assets/stock/cfs-container-ship.jpg",
    alt: {
      status: "sourced",
      value: "Container ship berthed at a port with gantry cranes. Illustrative stock photograph — not a Sattva facility.",
      publication: "snapshot-preview",
      sourceRefs: [ref("§1 Home — Logistics Services: CFS card", `${IMG}s2.jpg`), { document: "Wikimedia Commons", section: "File:Container ship NYK Themis at the Port of Los Angeles.jpg — Downtowngal, CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Container_ship_NYK_Themis_at_the_Port_of_Los_Angeles.jpg" }],
    },
    width: 1600,
    height: 903,
    checksum: "dd998e6de4fb2383aed52a60741d38e6cf483ac88d3e2acc965ef7a6fc51a727",
    sourceRefs: [ref("§1 Home — Logistics Services: CFS card", `${IMG}s2.jpg`), { document: "Wikimedia Commons", section: "File:Container ship NYK Themis at the Port of Los Angeles.jpg — Downtowngal, CC BY-SA 4.0 (illustrative stock, not a Sattva facility)", sourceUrl: "https://commons.wikimedia.org/wiki/File:Container_ship_NYK_Themis_at_the_Port_of_Los_Angeles.jpg" }],
  },
  {
    id: "asset-service-icd-01",
    kind: "image",
    status: "available",
    localPath: "/assets/stock/icd-container-terminal.jpg",
    alt: {
      status: "sourced",
      value: "Container terminal with gantry cranes and stacked containers. Illustrative stock photograph — not a Sattva facility.",
      publication: "snapshot-preview",
      sourceRefs: [ref("§1 Home — Logistics Services: ICD card", `${IMG}s3.jpg`), { document: "Wikimedia Commons", section: "File:Container-Terminal Bremehaven (2019).jpg — Olga Ernst, CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Container-Terminal_Bremehaven_(2019).jpg" }],
    },
    width: 1600,
    height: 1022,
    checksum: "ffaead52db587b353d425486e42500404171a717f2a69d02947a9c26a373a761",
    sourceRefs: [ref("§1 Home — Logistics Services: ICD card", `${IMG}s3.jpg`), { document: "Wikimedia Commons", section: "File:Container-Terminal Bremehaven (2019).jpg — Olga Ernst, CC BY-SA 4.0 (illustrative stock, not a Sattva facility)", sourceUrl: "https://commons.wikimedia.org/wiki/File:Container-Terminal_Bremehaven_(2019).jpg" }],
  },
  {
    id: "asset-service-4pl-01",
    kind: "image",
    status: "available",
    localPath: "/assets/stock/transport-cargo-trucks.jpg",
    alt: {
      status: "sourced",
      value: "Cargo trucks on a mountain highway. Illustrative stock photograph — not a Sattva fleet or facility.",
      publication: "snapshot-preview",
      sourceRefs: [ref("§1 Home — Logistics Services: 4PL Logistics card", `${IMG}s9.jpg`), { document: "Wikimedia Commons", section: "File:Sost Pakistan Customs and Chinese Trucks IMG 7494 China Pakistan Karakoram Highway KKH.jpg — Anthony Maw, CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sost_Pakistan_Customs_and_Chinese_Trucks_IMG_7494_China_Pakistan_Karakoram_Highway_KKH.jpg" }],
    },
    width: 1600,
    height: 1067,
    checksum: "f27d809b8a73133fe3b91eca57eecd75cb82129a7e95942a65a37f72df511c4f",
    sourceRefs: [ref("§1 Home — Logistics Services: 4PL Logistics card", `${IMG}s9.jpg`), { document: "Wikimedia Commons", section: "File:Sost Pakistan Customs and Chinese Trucks IMG 7494 China Pakistan Karakoram Highway KKH.jpg — Anthony Maw, CC BY-SA 3.0 (illustrative stock, not a Sattva facility)", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sost_Pakistan_Customs_and_Chinese_Trucks_IMG_7494_China_Pakistan_Karakoram_Highway_KKH.jpg" }],
  },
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
  {
    id: "asset-service-logistics-parks-01",
    kind: "image",
    status: "available",
    localPath: "/assets/stock/parks-warehouse-forklift.jpg",
    alt: {
      status: "sourced",
      value: "Forklift loading a shipping container at a warehouse. Illustrative stock photograph — not a Sattva facility.",
      publication: "snapshot-preview",
      sourceRefs: [ref("§1 Home — Logistics Services: Logistics Parks card", `${IMG}s7.jpg`), { document: "Wikimedia Commons", section: "File:Container loading with forklift at warehouse in Thailand.jpg — Goterrestrial, CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Container_loading_with_forklift_at_warehouse_in_Thailand.jpg" }],
    },
    width: 1600,
    height: 2133,
    checksum: "7acec092fd96e5b49b574ba323eeb730a8fea7caa01bd03f04a80a9bfe215846",
    sourceRefs: [ref("§1 Home — Logistics Services: Logistics Parks card", `${IMG}s7.jpg`), { document: "Wikimedia Commons", section: "File:Container loading with forklift at warehouse in Thailand.jpg — Goterrestrial, CC BY 4.0 (illustrative stock, not a Sattva facility)", sourceUrl: "https://commons.wikimedia.org/wiki/File:Container_loading_with_forklift_at_warehouse_in_Thailand.jpg" }],
  },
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
  original({
    id: "asset-philosophy-01",
    kind: "image",
    localPath: "/assets/originals/asset-philosophy-01.jpg",
    altValue:
      "Photograph as published on the current website on the Philosophy page (source §2); subject not identified in source.",
    width: 972,
    height: 538,
    checksum: "3a77ea73b48c57410be2b8dc2eeb5431f682a8db77b7a641a9e1068e9a9f3bcf",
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
