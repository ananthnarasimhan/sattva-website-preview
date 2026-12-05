/**
 * Contract v1 lib barrel (Agent F owned; ST-021 additions noted).
 * - base-path: sitePath / assetPath / isExternalUrl / normalizeBase / getConfiguredBase
 *   / getAllowedHttpUrl (ST-021 frozen EvidenceLink URL rule)
 * - validation: validateEvidenceField(s), validateDataIssue, validateIssueRegistry,
 *   validateFieldIssueReferences, validateIssueCoverage, validateRouteManifest,
 *   validateAssetRecord, validateTariffRecord, validateFacilityCandidate,
 *   assertNoValidationErrors, isPlaceholderValue
 * - registry: ALL_ISSUES, ISSUE_REGISTRY, getIssueById, DOMAIN_ISSUE_MODULES,
 *   loadIssuesFromModules, collectFromModules, createIssueRegistry, validateIssues;
 *   ALL_ASSETS, ASSET_REGISTRY, getAssetById, DOMAIN_ASSET_MODULES,
 *   loadAssetsFromModules, extractAssetsFromModule, createAssetRegistry (ST-021)
 * - metadata (ST-021): PREVIEW_ROBOTS_CONTENT, PREVIEW_BANNER_TEXT,
 *   PREVIEW_TITLE_SUFFIX, PageMetadataInput, PageMetadata,
 *   getPreviewTitle, validatePageMetadata, buildPageMetadata
 */
export * from "./base-path";
export * from "./validation";
export * from "./registry";
export * from "./metadata";
