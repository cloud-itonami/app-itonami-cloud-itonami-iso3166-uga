import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-uga under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryEntity = defineObject({
  apiName: "MarketEntryEntity",
  displayName: "Market-Entry Entity",
  pluralDisplayName: "Market-Entry Entitys",
  description: "A registered entity (company, cooperative, or individual) seeking market-entry approval under Uganda's public-procurement framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationDate: ts(),
    hasUgEntity: bool(),
    requiresUgEntity: bool(),
    engagementFeeAmount: dbl(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpecBasisCatalogEntry = defineObject({
  apiName: "SpecBasisCatalogEntry",
  displayName: "Spec-Basis Catalog Entry",
  pluralDisplayName: "Spec-Basis Catalog Entrys",
  description: "A single catalog entry representing a verified specification or regulatory requirement, sourced from an officially fetched document.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    iso3166Code: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    verified: bool(),
    cultureItemId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheckResult = defineObject({
  apiName: "GovernorCheckResult",
  displayName: "Governor Check Result",
  pluralDisplayName: "Governor Check Results",
  description: "The outcome of a single governor check (spec-basis, evidence-incomplete, or local-entity) applied to a market-entry entity.",
  primaryKeyPropertyApiName: "checkResultId",
  titlePropertyApiName: "checkResultId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkResultId: str(),
    checkType: str(),
    severity: str(),
    passed: bool(),
    evaluatedAt: ts(),
    detailMessage: str(),
    entityId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogItem = defineObject({
  apiName: "CultureCatalogItem",
  displayName: "Culture Catalog Item",
  pluralDisplayName: "Culture Catalog Items",
  description: "A single item in Uganda's country-level regional-culture catalog (national dish, protected product, craft, festival, or heritage site).",
  primaryKeyPropertyApiName: "cultureItemId",
  titlePropertyApiName: "cultureItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cultureItemId: str(),
    category: str(),
    nameLocal: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    hasSpecBasis: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A phase in the market-entry / procurement lifecycle (registration, qualification, evaluation, award, contract-management).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isActive: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRegistryRecord = defineObject({
  apiName: "ComplianceRegistryRecord",
  displayName: "Compliance Registry Record",
  pluralDisplayName: "Compliance Registry Records",
  description: "An immutable record in the compliance registry tracking the state and audit trail of a market-entry entity's compliance status.",
  primaryKeyPropertyApiName: "registryRecordId",
  titlePropertyApiName: "registryRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryRecordId: str(),
    status: str(),
    lastUpdated: ts(),
    auditTrailCount: int(),
    isLocked: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasGovernorCheck = defineLink({
  apiName: "entityHasGovernorCheck",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "subjectEntity",
      displayName: "subjectEntity",
      pluralDisplayName: "subjectEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityRegisteredIn = defineLink({
  apiName: "entityRegisteredIn",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "registryRecords",
      displayName: "registryRecords",
      pluralDisplayName: "registryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRegistryRecord,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryVerifiedBy = defineLink({
  apiName: "catalogEntryVerifiedBy",
  one: {
    object: objSpecBasisCatalogEntry,
    metadata: {
      apiName: "verificationResults",
      displayName: "verificationResults",
      pluralDisplayName: "verificationResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "verifiedEntry",
      displayName: "verifiedEntry",
      pluralDisplayName: "verifiedEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkProcurementPhaseContainsEntity = defineLink({
  apiName: "procurementPhaseContainsEntity",
  one: {
    object: objProcurementPhase,
    metadata: {
      apiName: "participatingEntities",
      displayName: "participatingEntities",
      pluralDisplayName: "participatingEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "currentPhase",
      displayName: "currentPhase",
      pluralDisplayName: "currentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkCultureItemSourcedFrom = defineLink({
  apiName: "cultureItemSourcedFrom",
  one: {
    object: objCultureCatalogItem,
    metadata: {
      apiName: "sourceEntries",
      displayName: "sourceEntries",
      pluralDisplayName: "sourceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpecBasisCatalogEntry,
    metadata: {
      apiName: "citedItem",
      displayName: "citedItem",
      pluralDisplayName: "citedItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cultureItemId",
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Create a new market-entry entity record with initial registration data and local-entity flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationDate: reqTs(),
    hasUgEntity: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheckResult,
  apiName: "evaluate-governor-check",
  displayName: "Evaluate Governor Check",
  description: "Run a governor check (spec-basis, evidence-incomplete, or ug-entity-missing) against an entity and record the result.",
  status: "active",
  parameterConfiguration: {
    checkResultId: reqStr(),
    checkType: reqStr(),
    severity: reqStr(),
    passed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateComplianceStatus = defineCreateObjectAction({
  objectType: objComplianceRegistryRecord,
  apiName: "update-compliance-status",
  displayName: "Update Compliance Status",
  description: "Transition the compliance status of a registry record (approve, reject, suspend, or unlock).",
  status: "active",
  parameterConfiguration: {
    registryRecordId: reqStr(),
    status: reqStr(),
    lastUpdated: reqTs(),
    auditTrailCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCultureCatalogItem = defineCreateObjectAction({
  objectType: objCultureCatalogItem,
  apiName: "ingest-culture-catalog-item",
  displayName: "Ingest Culture Catalog Item",
  description: "Add a new culture catalog item with mandatory source-URL provenance and retrieval timestamp.",
  status: "active",
  parameterConfiguration: {
    cultureItemId: reqStr(),
    category: reqStr(),
    nameLocal: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Mark the current phase as inactive and activate the next phase in the procurement lifecycle.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
