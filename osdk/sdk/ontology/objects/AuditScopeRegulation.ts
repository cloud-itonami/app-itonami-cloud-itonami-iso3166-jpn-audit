import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AuditReadinessOperator } from './AuditReadinessOperator.js';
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

export namespace AuditScopeRegulation {
  export type PropertyKeys =
    | 'articleNumber'
    | 'clauseText'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'regulationId'
    | 'scopeType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applicableOperators: AuditReadinessOperator.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArticleNumber'
     */
    readonly articleNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClauseText'
     */
    readonly clauseText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'RegulationId'
     */
    readonly regulationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScopeType'
     */
    readonly scopeType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AuditScopeRegulation, AuditScopeRegulation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuditScopeRegulation.Props = keyof AuditScopeRegulation.Props,
  > = $Osdk.Instance<AuditScopeRegulation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuditScopeRegulation.Props = keyof AuditScopeRegulation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AuditScopeRegulation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AuditScopeRegulation';
  primaryKeyApiName: 'regulationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AuditScopeRegulation.ObjectSet;
    props: AuditScopeRegulation.Props;
    linksType: AuditScopeRegulation.Links;
    strictProps: AuditScopeRegulation.StrictProps;
    requiredProps: 'regulationId';
    apiName: 'AuditScopeRegulation';
    description: 'A regulation clause from the Board of Audit Act defining mandatory or discretionary audit scope.';
    displayName: 'Audit Scope Regulation';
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
      applicableOperators: $ObjectMetadata.Link<AuditReadinessOperator, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'regulationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArticleNumber'
       */
      articleNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClauseText'
       */
      clauseText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'RegulationId'
       */
      regulationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeType'
       */
      scopeType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AuditScopeRegulation';
    status: 'ACTIVE';
    titleProperty: 'regulationId';
    type: 'object';
    visibility: undefined;
  };
}

export const AuditScopeRegulation = {
  type: 'object',
  apiName: 'AuditScopeRegulation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'regulationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AuditScopeRegulation',
  },
} satisfies AuditScopeRegulation & { internalDoNotUseMetadata: { rid: string } } as AuditScopeRegulation;
