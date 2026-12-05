// Fully static Astro config. No server adapter, no PHP, no database, no API keys.
// Base is configurable so the same build works at "/" (default) and at a
// non-root test base, e.g. ASTRO_BASE=/preview-fixture/ npm run build.
// The deployed base must come from the actual approved Pages configuration
// (CFG-03) — /preview-fixture/ is a test-only value, never a guessed deployment.
import { defineConfig } from "astro/config";

const rawBase = typeof process.env.ASTRO_BASE === "string" ? process.env.ASTRO_BASE.trim() : "";
const base = rawBase ? (rawBase.startsWith("/") ? rawBase : `/${rawBase}`) : undefined;

export default defineConfig({
  output: "static",
  base,
  trailingSlash: "always",
  build: {
    format: "directory",
  },
});
