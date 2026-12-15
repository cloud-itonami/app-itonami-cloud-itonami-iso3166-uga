export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-uga" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketentrycomplianceuga" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Uga" as const;
export const ONTOLOGY_DISPLAY_NAME = "Uganda Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Uganda's public-procurement market-entry compliance domain, covering entity registration, spec-basis verification, governor checks, and culture-catalog provenance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/market-entry-compliance-uga-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryEntity": "entityId",
  "SpecBasisCatalogEntry": "entryId",
  "GovernorCheckResult": "checkResultId",
  "CultureCatalogItem": "cultureItemId",
  "ProcurementPhase": "phaseId",
  "ComplianceRegistryRecord": "registryRecordId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "evaluate-governor-check": {
    "objectType": "GovernorCheckResult",
    "primaryKey": "checkResultId"
  },
  "update-compliance-status": {
    "objectType": "ComplianceRegistryRecord",
    "primaryKey": "registryRecordId"
  },
  "ingest-culture-catalog-item": {
    "objectType": "CultureCatalogItem",
    "primaryKey": "cultureItemId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
