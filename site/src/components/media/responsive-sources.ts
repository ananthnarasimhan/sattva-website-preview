/**
 * Responsive renditions for registered local assets.
 *
 * The shared ResponsiveAsset({ assetId, decorative? }) interface stays
 * unchanged. Extra renditions are looked up by the stable asset ID here,
 * so callers keep using the registry contract and the renderer can emit
 * `srcset`/`sizes` (and an eager hero fetch) without new props.
 *
 * Paths are base-relative and resolved through assetPath() by the
 * renderer. Every rendition below is a resized derivative of the
 * corresponding authorised local file; provenance and derivative
 * notices live with the asset record and in docs/asset-register.md.
 * Never add a remote or unregistered image here.
 */
export interface ResponsiveSource {
  /** Base-relative path used as the <img src> fallback. */
  path: string;
  /** Intrinsic width/height of the fallback for layout reservation. */
  width: number;
  height: number;
  /** Base-relative rendition paths with their intrinsic widths. */
  srcset?: readonly { path: string; width: number }[];
  /** CSS `sizes` describing the rendered width at each breakpoint. */
  sizes?: string;
  /** Load eagerly for above-the-fold media; below-the-fold stays lazy. */
  eager?: boolean;
}

const RESPONSIVE_SOURCES: Readonly<Record<string, ResponsiveSource>> = {
  // Home hero (Option C lead media module). Rendered in the ~37vw
  // media column at >=48rem and full width on narrow screens.
  "asset-hero-02": {
    path: "/assets/stock/renditions/hero-container-terminal-1600.jpg",
    width: 1600,
    height: 978,
    srcset: [
      { path: "/assets/stock/renditions/hero-container-terminal-480.jpg", width: 480 },
      { path: "/assets/stock/renditions/hero-container-terminal-768.jpg", width: 768 },
      { path: "/assets/stock/renditions/hero-container-terminal-1024.jpg", width: 1024 },
      { path: "/assets/stock/renditions/hero-container-terminal-1280.jpg", width: 1280 },
      { path: "/assets/stock/renditions/hero-container-terminal-1600.jpg", width: 1600 },
    ],
    sizes: "(min-width: 90rem) 33rem, (min-width: 48rem) 37vw, 100vw",
    eager: true,
  },
  // Route B service card headers (ServiceGrid photo headers, §4/§6 row 2).
  // Resized derivatives (sips, widths 480/768/1024 <= intrinsic) of the
  // CC stock originals in assets.ts; illustrative stock only — never a
  // Sattva facility. Rendered ~42vw in a 2-col cell at >=48rem, 100vw
  // stacked below; fallback is the largest (1024w) rendition.
  "asset-service-cfs-01": {
    path: "/assets/stock/renditions/service-cfs-1024.jpg",
    width: 1024,
    height: 577,
    srcset: [
      { path: "/assets/stock/renditions/service-cfs-480.jpg", width: 480 },
      { path: "/assets/stock/renditions/service-cfs-768.jpg", width: 768 },
      { path: "/assets/stock/renditions/service-cfs-1024.jpg", width: 1024 },
    ],
    sizes: "(min-width: 48rem) 42vw, 100vw",
  },
  "asset-service-icd-01": {
    path: "/assets/stock/renditions/service-icd-1024.jpg",
    width: 1024,
    height: 654,
    srcset: [
      { path: "/assets/stock/renditions/service-icd-480.jpg", width: 480 },
      { path: "/assets/stock/renditions/service-icd-768.jpg", width: 768 },
      { path: "/assets/stock/renditions/service-icd-1024.jpg", width: 1024 },
    ],
    sizes: "(min-width: 48rem) 42vw, 100vw",
  },
  "asset-service-4pl-01": {
    path: "/assets/stock/renditions/service-4pl-1024.jpg",
    width: 1024,
    height: 683,
    srcset: [
      { path: "/assets/stock/renditions/service-4pl-480.jpg", width: 480 },
      { path: "/assets/stock/renditions/service-4pl-768.jpg", width: 768 },
      { path: "/assets/stock/renditions/service-4pl-1024.jpg", width: 1024 },
    ],
    sizes: "(min-width: 48rem) 42vw, 100vw",
  },
  "asset-service-logistics-parks-01": {
    path: "/assets/stock/renditions/service-parks-1024.jpg",
    width: 1024,
    height: 1365,
    srcset: [
      { path: "/assets/stock/renditions/service-parks-480.jpg", width: 480 },
      { path: "/assets/stock/renditions/service-parks-768.jpg", width: 768 },
      { path: "/assets/stock/renditions/service-parks-1024.jpg", width: 1024 },
    ],
    sizes: "(min-width: 48rem) 42vw, 100vw",
  },
};

export function getResponsiveSource(assetId: string): ResponsiveSource | undefined {
  return RESPONSIVE_SOURCES[assetId];
}
