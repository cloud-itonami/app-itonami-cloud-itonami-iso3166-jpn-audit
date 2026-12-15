import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOperatorForAuditReadiness {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fundAmount: {
      displayName: 'FundAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incorporationDate: {
      displayName: 'IncorporationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicContractor: {
      displayName: 'PublicContractor';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    regulationId: {
      displayName: 'RegulationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new operator entity in the audit-readiness compliance system and creates an associated registry record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fundAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly publicContractor?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly regulationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new operator entity in the audit-readiness compliance system and creates an associated registry record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOperatorForAuditReadiness.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOperatorForAuditReadiness.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new operator entity in the audit-readiness compliance system and creates an associated registry record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fundAmount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incorporationDate
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"boolean">} [publicContractor]
 * @param {ActionParam.PrimitiveType<"string">} [regulationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOperatorForAuditReadiness extends ActionDefinition<registerOperatorForAuditReadiness.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOperatorForAuditReadiness';
    description: 'Registers a new operator entity in the audit-readiness compliance system and creates an associated registry record.';
    displayName: 'Register Operator for Audit Readiness';
    modifiedEntities: {
      AuditReadinessOperator: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOperatorForAuditReadiness.ParamsDefinition;
    rid: 'ri.action.register-operator-for-audit-readiness';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-operator-for-audit-readiness';

    signatures: registerOperatorForAuditReadiness.Signatures;
  };
  apiName: 'registerOperatorForAuditReadiness';
  type: 'action';
  unsanitizedApiName: 'register-operator-for-audit-readiness';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOperatorForAuditReadiness: registerOperatorForAuditReadiness = {
  apiName: 'registerOperatorForAuditReadiness',
  type: 'action',
  unsanitizedApiName: 'register-operator-for-audit-readiness',
  osdkMetadata: $osdkMetadata,
};
