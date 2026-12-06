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
};

export function getResponsiveSource(assetId: string): ResponsiveSource | undefined {
  return RESPONSIVE_SOURCES[assetId];
}
