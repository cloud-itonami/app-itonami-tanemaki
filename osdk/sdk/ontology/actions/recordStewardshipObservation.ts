import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordStewardshipObservation {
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
    evidenceUrl: {
      displayName: 'EvidenceUrl';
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
    isPublic: {
      displayName: 'IsPublic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationType: {
      displayName: 'ObservationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    observedOrgId: {
      displayName: 'ObservedOrgId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceLineage: {
      displayName: 'SourceLineage';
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
   * Ingests a new public-evidence observation from the observatory lineage and links it to a grantee organization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationType: ActionParam.PrimitiveType<'string'>;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly observedOrgId: ActionParam.PrimitiveType<'string'>;

    readonly sourceLineage: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new public-evidence observation from the observatory lineage and links it to a grantee organization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordStewardshipObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordStewardshipObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new public-evidence observation from the observatory lineage and links it to a grantee organization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [evidenceUrl]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublic]
 * @param {ActionParam.PrimitiveType<"string">} observationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} observedOrgId
 * @param {ActionParam.PrimitiveType<"string">} sourceLineage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordStewardshipObservation extends ActionDefinition<recordStewardshipObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordStewardshipObservation';
    description: 'Ingests a new public-evidence observation from the observatory lineage and links it to a grantee organization.';
    displayName: 'Record Stewardship Observation';
    modifiedEntities: {
      StewardshipObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordStewardshipObservation.ParamsDefinition;
    rid: 'ri.action.record-stewardship-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-stewardship-observation';

    signatures: recordStewardshipObservation.Signatures;
  };
  apiName: 'recordStewardshipObservation';
  type: 'action';
  unsanitizedApiName: 'record-stewardship-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordStewardshipObservation: recordStewardshipObservation = {
  apiName: 'recordStewardshipObservation',
  type: 'action',
  unsanitizedApiName: 'record-stewardship-observation',
  osdkMetadata: $osdkMetadata,
};
