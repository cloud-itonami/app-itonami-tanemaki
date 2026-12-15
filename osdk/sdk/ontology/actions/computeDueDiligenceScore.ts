import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeDueDiligenceScore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    charterFailCount: {
      displayName: 'CharterFailCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    charterPassCount: {
      displayName: 'CharterPassCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    compositeScore: {
      displayName: 'CompositeScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
      nullable: false;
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
    granteeOrgId: {
      displayName: 'GranteeOrgId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rubricBreakdown: {
      displayName: 'RubricBreakdown';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scoredAt: {
      displayName: 'ScoredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Aggregates observations and charter gate results into a weighted composite scorecard for a grantee organization.
   */
  export interface Params {
    readonly charterFailCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly charterPassCount: ActionParam.PrimitiveType<'integer'>;

    readonly compositeScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly granteeOrgId: ActionParam.PrimitiveType<'string'>;

    readonly rubricBreakdown?: ActionParam.PrimitiveType<'string'> | null;

    readonly scoredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates observations and charter gate results into a weighted composite scorecard for a grantee organization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeDueDiligenceScore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeDueDiligenceScore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates observations and charter gate results into a weighted composite scorecard for a grantee organization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [charterFailCount]
 * @param {ActionParam.PrimitiveType<"integer">} charterPassCount
 * @param {ActionParam.PrimitiveType<"double">} compositeScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} granteeOrgId
 * @param {ActionParam.PrimitiveType<"string">} [rubricBreakdown]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scoredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeDueDiligenceScore extends ActionDefinition<computeDueDiligenceScore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeDueDiligenceScore';
    description: 'Aggregates observations and charter gate results into a weighted composite scorecard for a grantee organization.';
    displayName: 'Compute Due-Diligence Score';
    modifiedEntities: {
      DueDiligenceScorecard: {
        created: true;
        modified: false;
      };
    };
    parameters: computeDueDiligenceScore.ParamsDefinition;
    rid: 'ri.action.compute-due-diligence-score';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-due-diligence-score';

    signatures: computeDueDiligenceScore.Signatures;
  };
  apiName: 'computeDueDiligenceScore';
  type: 'action';
  unsanitizedApiName: 'compute-due-diligence-score';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeDueDiligenceScore: computeDueDiligenceScore = {
  apiName: 'computeDueDiligenceScore',
  type: 'action',
  unsanitizedApiName: 'compute-due-diligence-score',
  osdkMetadata: $osdkMetadata,
};
