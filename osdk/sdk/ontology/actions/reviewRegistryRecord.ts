import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewRegistryRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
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
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastReviewedAt: {
      displayName: 'LastReviewedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    readinessScore: {
      displayName: 'ReadinessScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: false;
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
   * Performs a compliance review of an operator's registry record, updating the readiness score and last-reviewed timestamp.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly readinessScore: ActionParam.PrimitiveType<'double'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs a compliance review of an operator's registry record, updating the readiness score and last-reviewed timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewRegistryRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewRegistryRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs a compliance review of an operator's registry record, updating the readiness score and last-reviewed timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastReviewedAt
 * @param {ActionParam.PrimitiveType<"double">} readinessScore
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewRegistryRecord extends ActionDefinition<reviewRegistryRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewRegistryRecord';
    description: "Performs a compliance review of an operator's registry record, updating the readiness score and last-reviewed timestamp.";
    displayName: 'Review Registry Record';
    modifiedEntities: {
      ComplianceRegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewRegistryRecord.ParamsDefinition;
    rid: 'ri.action.review-registry-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-registry-record';

    signatures: reviewRegistryRecord.Signatures;
  };
  apiName: 'reviewRegistryRecord';
  type: 'action';
  unsanitizedApiName: 'review-registry-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewRegistryRecord: reviewRegistryRecord = {
  apiName: 'reviewRegistryRecord',
  type: 'action',
  unsanitizedApiName: 'review-registry-record',
  osdkMetadata: $osdkMetadata,
};
