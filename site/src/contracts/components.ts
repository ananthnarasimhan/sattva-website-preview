/**
 * Contract v1 — shared component prop signatures (stories.md §3).
 *
 * DECLARATIONS ONLY in contract v1. Agent U implements these components
 * in ST-003 (site/src/layouts/, site/src/components/foundation/,
 * site/src/components/media/); Agent F does not create them here.
 * An incompatible change requires F to update contracts, consumers, and
 * (typecheck/build) verification together.
 */
import type { EvidenceField } from "./evidence-field";
import type { DeploymentStage } from "./route";

/** MissingData({ issueId }) — resolves label/status from the issue registry; never free-form duplicated strings. */
export interface MissingDataProps {
  issueId: string;
}

/** EvidenceText({ field }) — renders a sourced value as text (no HTML injection) or delegates to MissingData. */
export interface EvidenceTextProps<T> {
  field: EvidenceField<T>;
}

/**
 * EvidenceLink({ field, label }) — creates a link ONLY for an allowed
 * valid URL in a sourced field; unresolved fields render a marker,
 * never href="#".
 */
export interface EvidenceLinkProps {
  field: EvidenceField<string>;
  label: string;
}

/**
 * PreviewLayout({ routeId, title, description? }) — owns the preview
 * banner, skip link, noindex metadata, header, footer, breadcrumbs,
 * and the main landmark. `routeId` must be a manifest routeId.
 */
export interface PreviewLayoutProps {
  routeId: string;
  title: string;
  description?: string;
}

/** Deployment stage at which a route becomes eligible (PreviewLayout/U may consume for nav allowlisting). */
export type { DeploymentStage };

/**
 * ResponsiveAsset({ assetId, decorative? }) — uses approved local assets
 * only (AssetRecord registry); absent/unsuitable assets render a data
 * marker or an intentional decorative omission.
 */
export interface ResponsiveAssetProps {
  assetId: string;
  decorative?: boolean;
}
