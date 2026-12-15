import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryEntity } from './MarketEntryEntity.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ComplianceRegistryRecord {
  export type PropertyKeys =
    | 'auditTrailCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isLocked'
    | 'lastUpdated'
    | 'registryRecordId'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly registeredEntity: $SingleLinkAccessor<MarketEntryEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditTrailCount'
     */
    readonly auditTrailCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsLocked'
     */
    readonly isLocked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryRecordId'
     */
    readonly registryRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ComplianceRegistryRecord, ComplianceRegistryRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceRegistryRecord.Props = keyof ComplianceRegistryRecord.Props,
  > = $Osdk.Instance<ComplianceRegistryRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceRegistryRecord.Props = keyof ComplianceRegistryRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceRegistryRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceRegistryRecord';
  primaryKeyApiName: 'registryRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceRegistryRecord.ObjectSet;
    props: ComplianceRegistryRecord.Props;
    linksType: ComplianceRegistryRecord.Links;
    strictProps: ComplianceRegistryRecord.StrictProps;
    requiredProps: 'registryRecordId';
    apiName: 'ComplianceRegistryRecord';
    description: "An immutable record in the compliance registry tracking the state and audit trail of a market-entry entity's compliance status.";
    displayName: 'Compliance Registry Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      registeredEntity: $ObjectMetadata.Link<MarketEntryEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registryRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditTrailCount'
       */
      auditTrailCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsLocked'
       */
      isLocked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryRecordId'
       */
      registryRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ComplianceRegistryRecord';
    status: 'ACTIVE';
    titleProperty: 'registryRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceRegistryRecord = {
  type: 'object',
  apiName: 'ComplianceRegistryRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registryRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceRegistryRecord',
  },
} satisfies ComplianceRegistryRecord & { internalDoNotUseMetadata: { rid: string } } as ComplianceRegistryRecord;
