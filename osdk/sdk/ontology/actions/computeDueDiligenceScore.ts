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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    financialTransparencyScore: {
      displayName: 'FinancialTransparencyScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceScore: {
      displayName: 'GovernanceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    impactEvidenceScore: {
      displayName: 'ImpactEvidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isCharterEligible: {
      displayName: 'IsCharterEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskFlagCount: {
      displayName: 'RiskFlagCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Calculates weighted rubric scores across governance, financial transparency, and impact dimensions for a grantee organization.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compositeScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly financialTransparencyScore: ActionParam.PrimitiveType<'double'>;

    readonly governanceScore: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impactEvidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly isCharterEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskFlagCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calculates weighted rubric scores across governance, financial transparency, and impact dimensions for a grantee organization.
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
 * Calculates weighted rubric scores across governance, financial transparency, and impact dimensions for a grantee organization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} compositeScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} financialTransparencyScore
 * @param {ActionParam.PrimitiveType<"double">} governanceScore
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [impactEvidenceScore]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCharterEligible]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [riskFlagCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeDueDiligenceScore extends ActionDefinition<computeDueDiligenceScore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeDueDiligenceScore';
    description: 'Calculates weighted rubric scores across governance, financial transparency, and impact dimensions for a grantee organization.';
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
