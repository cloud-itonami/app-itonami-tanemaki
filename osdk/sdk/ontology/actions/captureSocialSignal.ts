import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureSocialSignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    engagementCount: {
      displayName: 'EngagementCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    sentimentScore: {
      displayName: 'SentimentScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    signalType: {
      displayName: 'SignalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcePlatform: {
      displayName: 'SourcePlatform';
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
   * Ingests a new public social or community signal as evidence for due-diligence evaluation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementCount: ActionParam.PrimitiveType<'integer'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sentimentScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly signalType: ActionParam.PrimitiveType<'string'>;

    readonly sourcePlatform: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new public social or community signal as evidence for due-diligence evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureSocialSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureSocialSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new public social or community signal as evidence for due-diligence evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} engagementCount
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [sentimentScore]
 * @param {ActionParam.PrimitiveType<"string">} signalType
 * @param {ActionParam.PrimitiveType<"string">} sourcePlatform
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureSocialSignal extends ActionDefinition<captureSocialSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureSocialSignal';
    description: 'Ingests a new public social or community signal as evidence for due-diligence evaluation.';
    displayName: 'Capture Social Signal';
    modifiedEntities: {
      SocialSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: captureSocialSignal.ParamsDefinition;
    rid: 'ri.action.capture-social-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-social-signal';

    signatures: captureSocialSignal.Signatures;
  };
  apiName: 'captureSocialSignal';
  type: 'action';
  unsanitizedApiName: 'capture-social-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureSocialSignal: captureSocialSignal = {
  apiName: 'captureSocialSignal',
  type: 'action',
  unsanitizedApiName: 'capture-social-signal',
  osdkMetadata: $osdkMetadata,
};
