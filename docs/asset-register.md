# Sattva Website Preview — Asset Register (ST-010, Agent M)

Human-readable register for the media inventory in
`site/src/content/assets/assets.ts` (+ `issues.ts`). Contract v1.

- **Source captured:** `sattva-website-content.md` (retrieved 2026-12-05
  per its header). Every `sourceUrl` below is **as captured there**
  (absolute `https://sattva.in/images/...` forms), kept as provenance
  only — never as a build/runtime dependency.
- **Downloads made: NONE.** No explicit authorisation and no local
  copies were supplied in this project, so nothing was fetched from
  sattva.in or anywhere else, and nothing bypassed. Every record
  below is therefore `permission = BLOCKED/missing`,
  `local file = NONE`, `status = missing` with a DataIssue ID.
- **No guessed identities.** Filenames and page contexts are
  provenance, not confirmed depictions (ACT-021/028). Where the
  source does not identify a subject/caption/client/person, this
  register says **unidentified in source**. Alt text stays an
  unresolved field for every record; `decorative` is never asserted
  without a decision.
- **No stock/generated substitutes, no client-logo wall.** Unresolved
  slots render bold-red markers via Agent U's media renderer.
- Counts (from the capture, distinct sources deduped by URL):
  **59 distinct image files + 1 video-poster slot (no file captured)
  = 60 AssetRecords**; 61 image occurrences in the document body
  (two files reused) + the global logo on all 15 captured pages =
  **76 usages**; 1 commented-only image **excluded** (see §7).
  (ACT-021's live-HTML audit counted 74 elements / 57 distinct
  sources; the small difference is capture basis — this register
  counts only what `sattva-website-content.md` actually captures,
  e.g. header/footer social icons have no file URLs there.)

## 1. Global brand — issue `DATA-GLOBAL-BRAND`

| Asset ID | Context (page/section) | Source URL (as captured) | Distinct / repeat | Permission | Local file |
| --- | --- | --- | --- | --- | --- |
| `asset-logo-01` | Global header top bar, links to home; repeated on every page | `https://sattva.in/images/logo_footer.png` | Distinct file; 15 page usages | BLOCKED/missing | NONE |

Header/footer **social icons** (YouTube/Instagram/X in the header;
Facebook/Twitter/Tumblr in the footer): the capture lists link
destinations only — **no image file URLs captured**, so no asset
records exist for them. The footer three are `#` placeholders and
must not be recreated (`DATA-GLOBAL-SOCIALS`, Agent G). Any future
icon artwork needs authorised supply (request via
`DATA-GLOBAL-BRAND` / global domain).

## 2. Facility images — issue `DATA-ASSETS-PERMISSION-FACILITY-IMAGES`

| Asset ID | Context | Source URL | Distinct / repeat | Permission | Local file |
| --- | --- | --- | --- | --- | --- |
| `asset-new-icd-01` | §1 Home — “New ICD and Warehouse at Bengaluru” announcement | `https://sattva.in/images/New-ICD.jpg` | Distinct | BLOCKED/missing | NONE |
| `asset-bg-01` | §7 CFS Manali (after Infrastructure) **and** §9 Logistics Park Bengaluru (after Infrastructure) | `https://sattva.in/images/bg_1.jpg` | **Repeat: 1 file, 2 usages, 2 different facility contexts — subject unidentified in source; do not label as either site** | BLOCKED/missing | NONE |
| `asset-vichoor-01` | §7 CFS — Vichoor | `https://sattva.in/images/vichoor.jpg` | Distinct; depiction unconfirmed | BLOCKED/missing | NONE |
| `asset-ambur-01` | §7 CFS — Ambur | `https://sattva.in/images/ambur.jpg` | Distinct; depiction unconfirmed | BLOCKED/missing | NONE |
| `asset-visakhapatnam-01` | §7 CFS — Visakhapatnam | `https://sattva.in/images/visakha.jpg` | Distinct; depiction unconfirmed | BLOCKED/missing | NONE |
| `asset-arakkonam-01` | §8 ICD — SICAL SATTVA ICD (Arakkonam) | `https://sattva.in/images/arakkonam.jpg` | Distinct; depiction unconfirmed | BLOCKED/missing | NONE |
| `asset-pondicherry-01` | §8 ICD Pondicherry **and** §9 Logistics Park Pondicherry | `https://sattva.in/images/pondicherry.jpg` | **Repeat: 1 file, 2 usages**; depiction unconfirmed | BLOCKED/missing | NONE |
| `asset-bengaluru-01` | §8 ICD — Bengaluru | `https://sattva.in/images/bengaluru.jpg` | Distinct; depiction unconfirmed | BLOCKED/missing | NONE |
| `asset-gummidipoondi-01` | §9 Logistics Park — Gummidipoondi | `https://sattva.in/images/gummidipoondi.jpg` | Distinct; depiction unconfirmed | BLOCKED/missing | NONE |
| `asset-bg-04` | §6 4PL Logistics (after Services) | `https://sattva.in/images/bg_4.jpg` | Distinct; subject unidentified in source | BLOCKED/missing | NONE |

## 3. Portraits — issue `DATA-ASSETS-PERMISSION-PORTRAITS`

| Asset ID | Context | Source URL | Distinct / repeat | Permission | Local file |
| --- | --- | --- | --- | --- | --- |
| `asset-founder-portrait-01` | §3 Founder page portrait (person identity **unidentified in source** — not asserted from filename/context) | `https://sattva.in/images/founder.jpg` | Distinct | BLOCKED/missing | NONE |

§4 Management contains **no image elements** in the source capture:
no management portraits exist to record. Supplying any requires
authorised files + confirmed identities/consent (see issue text);
none are inferred here. (§10 Corporate Office likewise has no
images; §12 Agro and §13 IT pages have no images of their own —
their Home cards are rows in §6 below.)

## 4. Awards — issue `DATA-ASSETS-PERMISSION-AWARDS`

Captions are as captured in §5 (spelling preserved). **`awards8.png`
(and awards1–3) do not appear in the capture** — numbering gaps are
noted, never filled by invention.

| Asset ID | Context / caption as captured | Source URL | Distinct / repeat | Permission | Local file |
| --- | --- | --- | --- | --- | --- |
| `asset-award-01` | §5 Awards — caption after image: “Corporate Social Responsibility Award of the year 2012 - SATTVA GROUP” | `https://sattva.in/images/awards4.png` | Distinct | BLOCKED/missing | NONE |
| `asset-award-02` | §5 Awards — caption after image: “Best Inland Container Depot of the year 2012 - SATTVA LOGISTICS GROUP” | `https://sattva.in/images/awards5.png` | Distinct | BLOCKED/missing | NONE |
| `asset-award-03` | §5 Awards — **no caption between this image and the next; caption unidentified in source** | `https://sattva.in/images/awards6.png` | Distinct | BLOCKED/missing | NONE |
| `asset-award-04` | §5 Awards — text “2015 Exim awared” follows this image; **association ambiguous in source** (it follows two consecutive photos) | `https://sattva.in/images/awards7.png` | Distinct | BLOCKED/missing | NONE |
| `asset-award-05` | §5 Awards — caption after image: “Award shield 1” | `https://sattva.in/images/awards9.png` | Distinct | BLOCKED/missing | NONE |
| `asset-award-06` | §5 Awards — caption after image: “Chairman Award recd from Nirmala Sitharaman-ministry of shipping -2-2016” | `https://sattva.in/images/awards10.png` | Distinct | BLOCKED/missing | NONE |
| `asset-award-07` | §5 Awards — caption after image: “Sattva-CFS Specific Award 2015” | `https://sattva.in/images/awards11.png` | Distinct | BLOCKED/missing | NONE |
| `asset-award-08` | §5 Awards — caption after image: “Sattva-CFS Specific Award 2014” | `https://sattva.in/images/awards12.png` | Distinct | BLOCKED/missing | NONE |

## 5. Client logos — issue `DATA-ASSETS-PERMISSION-CLIENT-LOGOS`

§1 Home “Clients” strip. **The source names no client for any file**
(all unidentified in source); no logo wall may be published without
permission + confirmed identities (ACT-028).

| Asset ID | Context | Source URL | Distinct / repeat | Permission | Local file |
| --- | --- | --- | --- | --- | --- |
| `asset-client-logo-01` … `asset-client-logo-16` | §1 Home — Clients, logos 1–16 respectively (identities unidentified in source) | `https://sattva.in/images/clients/1.jpg` … `…/16.jpg` (file number = logo position; see `assets.ts` for each exact URL) | 16 distinct files, 1 usage each | BLOCKED/missing | NONE |

## 6. Video artwork + general/editorial images — issues `DATA-ASSETS-PERMISSION-VIDEO-ARTWORK`, `DATA-ASSETS-PERMISSION-GENERAL-IMAGES`

| Asset ID | Context | Source URL | Distinct / repeat | Permission | Local file |
| --- | --- | --- | --- | --- | --- |
| `asset-video-poster-01` | §1 Home — Corporate presentation (Vimeo embed `505989028`) | Video page `https://vimeo.com/505989028` (provenance only); **no poster/artwork file captured** | Poster slot only — no file exists to dedupe | BLOCKED/missing | NONE |
| `asset-hero-01` | §1 Home hero slide 1 — “Entering The Era of Ecologistics” | `https://sattva.in/images/slider2.jpg` | Distinct | BLOCKED/missing | NONE |
| `asset-hero-02` | §1 Home hero slide 2 — “Logistics For The Present And The Future” | `https://sattva.in/images/slider3.jpg` | Distinct | BLOCKED/missing | NONE |
| `asset-hero-03` | §1 Home hero slide 3 — “Innovation. Excellence. Accountable.” | `https://sattva.in/images/slider4.jpg` | Distinct | BLOCKED/missing | NONE |
| `asset-service-cfs-01` | §1 Home Logistics Services — CFS card | `https://sattva.in/images/s2.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-service-icd-01` | §1 Home Logistics Services — ICD card | `https://sattva.in/images/s3.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-service-4pl-01` | §1 Home Logistics Services — 4PL Logistics card | `https://sattva.in/images/s9.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-service-rail-terminal-01` | §1 Home Logistics Services — Container Rail Terminal card | `https://sattva.in/images/s6.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-service-export-warehousing-01` | §1 Home Logistics Services — Export Warehousing card | `https://sattva.in/images/s4.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-service-bonded-warehousing-01` | §1 Home Logistics Services — Public Bonded Warehousing card | `https://sattva.in/images/s8.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-service-logistics-parks-01` | §1 Home Logistics Services — Logistics Parks card | `https://sattva.in/images/s7.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-service-transportation-01` | §1 Home Logistics Services — Transportation card | `https://sattva.in/images/s5.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-multimodal-01` | §1 Home — Multi-modal Logistics section | `https://sattva.in/images/sattva-m.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-sustainability-01` | §1 Home — Sustainability section | `https://sattva.in/images/sustainability.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-focus-background-01` | §1 Home — Our Focus background | `https://sattva.in/images/popup_bg.jpg` | Distinct; subject unidentified; decorative decision unresolved | BLOCKED/missing | NONE |
| `asset-industry-01` | §1 Home Industries We Serve — Industrial | `https://sattva.in/images/icon-box-img-1.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-industry-02` | §1 Home Industries We Serve — Automotive | `https://sattva.in/images/icon-box-img-2.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-industry-03` | §1 Home Industries We Serve — Consumer and Retail | `https://sattva.in/images/icon-box-img-3.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-industry-04` | §1 Home Industries We Serve — Technology | `https://sattva.in/images/icon-box-img-4.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-footprint-map-01` | §1 Home — Our Footprint map graphic (locations depicted unidentified; an HTML text list must sit beside it per ACT-021) | `https://sattva.in/images/map.jpg` | Distinct | BLOCKED/missing | NONE |
| `asset-allied-agro-card-01` | §1 Home Allied Services — Agro Processing card | `https://sattva.in/images/blog_img_2.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-allied-it-card-01` | §1 Home Allied Services — IT Services card | `https://sattva.in/images/blog_img_3.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-philosophy-01` | §2 Philosophy (after body text) | `https://sattva.in/images/sattva-abt.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |
| `asset-engineering-01` | §11 Engineering & Construction — Infrastructure section | `https://sattva.in/images/ec_4.jpg` | Distinct; subject unidentified | BLOCKED/missing | NONE |

## 7. Excluded — deliberately NOT asset records (no rendering)

| Reference | Why excluded | Owner / issue |
| --- | --- | --- |
| `https://sattva.in/images/blog_img_1.jpg` — Home “Engineering and Construction” Allied card inside HTML comment / `display:none` (Appendix C #2) | **Commented-only asset: excluded** unless deliberately approved. No `AssetRecord` minted, so the renderer cannot pick it up accidentally. | Allied domain (A) if ever approved; `DATA-ALLIED-ENGINEERING` |
| `http://218.248.16.253/default.aspx` — §14 Tracking `<img src>` | Not an image file: a portal URL placed in an `img` element. No media asset; preview must not load it automatically. | Journeys (J); `DATA-TRACKING-PORTAL` |
| §15 Contact Google Maps embed URL | Not an image file (JS map embed); no auto-load in preview. | Journeys (J); `DATA-FACILITIES-DIRECTIONS` / contact inputs |
| 13 visible tariff PDFs under `…/images/pdf/…` + 3 commented-only tariff PDFs (Appendix A/C) | Documents, not images. Inventoried by Agent T (ST-009), not duplicated as M asset records. | Tariffs (T); ST-009 |
| Header/footer social-icon artwork | No image file URLs captured in the source document (link destinations only); footer `#` placeholders must not be recreated. | Global (G); `DATA-GLOBAL-SOCIALS` |
| Vimeo video stream itself (`505989028`) | Remote embed only; only its poster slot is recorded above. No auto-embed in preview (ACT-022 facade/marker). | M record + H page; `DATA-ASSETS-PERMISSION-VIDEO-ARTWORK` |

## 8. What unblocks this register

For each row above: (1) an **authorised local copy** of the actual
file supplied through ordinary permitted access, (2) **confirmed
identity** (subject/person/client/award-caption association) where
marked unidentified, and (3) **reuse rights**. Only then does the
record become `available` with a local path, real dimensions/
checksum, and a sourced alt (or an explicit decorative decision).
Until then: markers only — no remote loads, no stock, no generated
substitutes, no logo wall. See `work-status/ST-010.md`.

## 9. `site/public/assets/` — intentionally empty (ST-010 follow-up)

> Superseded in part by §11 (2026-12-05): originals are now present
> under `originals/` and `brand/`; this section's history stands.

`site/public/assets/` contained **no files and no placeholder
README** (see §10 for the five illustrative stock files added
2026-12-05 under `stock/`): anything placed under `site/public/` is copied verbatim
into the deployable `site/dist/` artifact (this was flagged by F in
ST-021/ST-004 when a placeholder README shipped as
`dist/assets/README.md`; it has been removed). This register lives
in repo-root `docs/` — it is **not** inside `site/public/` and is
never deployed as a site asset; this section carries the former
placeholder's purpose so nothing needs to live in the public dir.
When authorised files are supplied later, Agent M places the real
files in `site/public/assets/` and records them in `assets.ts`.
Note: git does not track empty directories, so the empty folder
itself may not persist in a fresh checkout — that is expected and
harmless; recreate `site/public/assets/` when the first authorised
file arrives. ResponsiveAsset reads the content registry
(`assets.ts`), not this directory, so gaps are unaffected.

## 10. Illustrative stock photographs (user-requested, 2026-12-05)

Five slots now carry local freely-licensed Wikimedia Commons stock
files under `site/public/assets/stock/`, used ONLY as clearly-labelled
illustrative imagery (captions on Home + logistics service pages say
"not a Sattva facility"). They do **not** satisfy the
`DATA-ASSETS-PERMISSION-*` requirements for approved Sattva
photography — those issues remain open for real authorised assets.
Per-facility, portrait, award, client-logo and video slots remain
unresolved markers (stock people/facilities are never substituted).

| Asset ID | Local file | Subject (actual) | Credit / licence |
|---|---|---|---|
| asset-hero-02 | stock/hero-container-terminal.jpg | Bremerhaven container terminal aerial | Carsten Steger, CC BY-SA 4.0 |
| asset-service-cfs-01 | stock/cfs-container-ship.jpg | NYK Themis, Port of Los Angeles | Downtowngal, CC BY-SA 4.0 |
| asset-service-icd-01 | stock/icd-container-terminal.jpg | Container terminal, Bremerhaven | Olga Ernst, CC BY-SA 4.0 |
| asset-service-4pl-01 | stock/transport-cargo-trucks.jpg | Trucks, Karakoram Highway | Anthony Maw, CC BY-SA 3.0 |
| asset-service-logistics-parks-01 | stock/parks-warehouse-forklift.jpg | Forklift loading, Thailand | Goterrestrial, CC BY 4.0 |

Checksums (SHA-256) are recorded on each AssetRecord in
`site/src/content/assets/assets.ts`.

> **Superseding note (2026-12-05):** the §10 statement that
> per-facility, portrait and award slots remain unresolved markers
> is superseded by §11 below — those slots now carry the company's
> own published images (downloaded locally per the owner's
> "show all existing data as-is" decision). The five stock slots
> above are unchanged. Client logos, the video poster and all
> other non-§11 slots remain unresolved markers.

## 11. Company's own published images downloaded (owner show-as-is decision, 2026-12-05)

> **Supersedes §9/§10 wording conflicts:** `site/public/assets/`
> is no longer empty and per-facility/portrait/award slots are no
> longer all unresolved — the 21 originals below are now present
> locally under `site/public/assets/originals/` (logo under
> `site/public/assets/brand/`), and their AssetRecords are
> `status: "available"` with no `issueId` (the DataIssues remain
> registered in `issues.ts` for the still-unresolved assets).
> Alt text is as-published framing only ("as published on the
> current website for … (source §N)") — it does not assert verified
> depiction beyond the published source context. Full SHA-256
> checksums are on each record in `assets.ts`; prefix = first
> 16 hex characters. Management portraits: **none exist** — §4
> Management captured no images and no management portrait records
> exist in `assets.ts`, so none were downloaded.

| Asset ID | Local file | Dims (px) | SHA-256 prefix | Source URL (as captured) | Status |
| --- | --- | --- | --- | --- | --- |
| `asset-logo-01` | `brand/logo.png` (`/assets/brand/logo.png`) | 893×189 | `a591604a5c09bdab` | `https://sattva.in/images/logo_footer.png` | available |
| `asset-new-icd-01` | `originals/asset-new-icd-01.jpg` | 1000×646 | `84dc65eb3fc4e6b3` | `https://sattva.in/images/New-ICD.jpg` | available |
| `asset-bg-01` | `originals/asset-bg-01.jpg` | 1600×900 | `d9a5a443a8f327db` | `https://sattva.in/images/bg_1.jpg` | available |
| `asset-vichoor-01` | `originals/asset-vichoor-01.jpg` | 800×600 | `171e273d2b3d1ddb` | `https://sattva.in/images/vichoor.jpg` | available |
| `asset-ambur-01` | `originals/asset-ambur-01.jpg` | 800×600 | `69d1e4b102ee4984` | `https://sattva.in/images/ambur.jpg` | available |
| `asset-visakhapatnam-01` | `originals/asset-visakhapatnam-01.jpg` | 800×600 | `a8d06db2a96862ec` | `https://sattva.in/images/visakha.jpg` | available |
| `asset-arakkonam-01` | `originals/asset-arakkonam-01.jpg` | 800×600 | `99f1889ee03ae9b8` | `https://sattva.in/images/arakkonam.jpg` | available |
| `asset-pondicherry-01` | `originals/asset-pondicherry-01.jpg` | 800×600 | `e0b6fd7a42713183` | `https://sattva.in/images/pondicherry.jpg` | available |
| `asset-bengaluru-01` | `originals/asset-bengaluru-01.jpg` | 800×600 | `e19e6e2b055df8d2` | `https://sattva.in/images/bengaluru.jpg` | available |
| `asset-gummidipoondi-01` | `originals/asset-gummidipoondi-01.jpg` | 800×600 | `ecff9685c3a4f14d` | `https://sattva.in/images/gummidipoondi.jpg` | available |
| `asset-bg-04` | `originals/asset-bg-04.jpg` | 1600×900 | `a276904256d0b2ed` | `https://sattva.in/images/bg_4.jpg` | available |
| `asset-philosophy-01` | `originals/asset-philosophy-01.jpg` | 972×538 | `3a77ea73b48c5741` | `https://sattva.in/images/sattva-abt.jpg` | available |
| `asset-founder-portrait-01` | `originals/asset-founder-portrait-01.jpg` | 282×281 | `74c73e70600bebda` | `https://sattva.in/images/founder.jpg` | available |
| `asset-award-01` | `originals/asset-award-01.png` | 251×178 | `74367a25da12fe97` | `https://sattva.in/images/awards4.png` | available |
| `asset-award-02` | `originals/asset-award-02.png` | 251×178 | `7b1fdff8298940b0` | `https://sattva.in/images/awards5.png` | available |
| `asset-award-03` | `originals/asset-award-03.png` | 251×178 | `915364763ffa497c` | `https://sattva.in/images/awards6.png` | available |
| `asset-award-04` | `originals/asset-award-04.png` | 251×178 | `84299813d56b02f4` | `https://sattva.in/images/awards7.png` | available |
| `asset-award-05` | `originals/asset-award-05.png` | 251×178 | `e5bc34b175fcaec9` | `https://sattva.in/images/awards9.png` | available |
| `asset-award-06` | `originals/asset-award-06.png` | 251×178 | `a93a2b741dabce42` | `https://sattva.in/images/awards10.png` | available |
| `asset-award-07` | `originals/asset-award-07.png` | 251×178 | `270705da710b0ca4` | `https://sattva.in/images/awards11.png` | available |
| `asset-award-08` | `originals/asset-award-08.png` | 251×178 | `db14707744c09642` | `https://sattva.in/images/awards12.png` | available |

All 21 downloads returned HTTP 200 with verified image bytes
(`file`/`sips`: JPEG/PNG, dimensions above); no URL failed, so no
record was left missing for a download error and no substitutes
were used. Excluded as instructed: client logos (16 third-party
trademarks remain markers), the video poster (no file), the
commented-only `blog_img_1.jpg`, and the five §10 stock slots
(untouched).

## 12. Preview media exceptions and responsive derivatives (2026-12-06)

This section records the **specific, narrow preview exceptions** used
by the website improvement work. It does not approve production use,
sub-licensing, or any image as current Sattva proof.

| Exception | What renders | Scope and limits |
| --- | --- | --- |
| Published logo (`asset-logo-01`) | `site/public/assets/brand/logo.png` in the preview shell header/home link, with a real Home link name | Owner-directed show-as-is preview use. `DATA-GLOBAL-BRAND` remains open; production/brand approval is still required. |
| Clearly labelled illustrative stock (5 records, §10) | Local files under `site/public/assets/stock/`, each with a visible “illustrative stock — not a Sattva facility” caption/label | Illustrative only. Not evidence of a Sattva facility, fleet, customer, capacity or current operation. The `DATA-ASSETS-PERMISSION-*` issues remain open. |
| Company's own published originals (21 records, §11) | Local files under `site/public/assets/originals/` (logo under `brand/`) with as-published framing only | Preview display as published; subject/identity and production reuse still require confirmation where noted. |

**Attribution retained.** The five stock records keep their Wikimedia
Commons file page, author and licence in `assets.ts` and their visible
captions. Attribution text is not removed by the responsive renditions.

**Responsive hero derivatives.** The Home hero (`asset-hero-02`,
Bremerhaven aerial, Carsten Steger, CC BY-SA 4.0) now serves local
resized JPEG renditions from
`site/public/assets/stock/renditions/`:

| Rendition | Intrinsic size | File size |
| --- | --- | --- |
| `hero-container-terminal-480.jpg` | 480×293 | 28.5 KB |
| `hero-container-terminal-768.jpg` | 768×469 | 71.4 KB |
| `hero-container-terminal-1024.jpg` | 1024×626 | 130.6 KB |
| `hero-container-terminal-1280.jpg` | 1280×782 | 205.4 KB |
| `hero-container-terminal-1600.jpg` | 1600×978 | 321.9 KB |

The 1600 px rendition is the `<img src>` fallback; `srcset` offers all
five widths and `sizes` describes the rendered column
(`(min-width: 90rem) 33rem, (min-width: 48rem) 37vw, 100vw`). The hero
loads eagerly with high fetch priority and reserves space from
`width`/`height`; below-the-fold images remain lazy. The original
`stock/hero-container-terminal.jpg` stays unchanged for provenance at
1920×1173 (the record's dimensions were corrected to match the real
file). Renditions were generated 2026-12-06 with `sharp` at JPEG
quality 78 (mozjpeg, progressive): **resize only — aspect ratio
preserved, no crop, no content change**. As a derivative of a CC BY-SA
4.0 photograph it is distributed under the same licence; the change is
noted here and in the record's `sourceRefs`.

The file-size table is evidence of transferred bytes only, not a
claim that rendering is faster on every device. Cold-cache and
browser checks remain part of the release verification in
`docs/website-improvement-plan.md`.
