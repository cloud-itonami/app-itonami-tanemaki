import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftGrantProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftedAt: {
      displayName: 'DraftedAt';
      multiplicity: false;
      nullable: true;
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
    isUnsent: {
      displayName: 'IsUnsent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalStatus: {
      displayName: 'ProposalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposedAmount: {
      displayName: 'ProposedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    scorecardId: {
      displayName: 'ScorecardId';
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
   * Generates an unsent, structurally-advisory grant proposal draft based on a due-diligence scorecard and grantee organization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly granteeOrgId: ActionParam.PrimitiveType<'string'>;

    readonly isUnsent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedAmount: ActionParam.PrimitiveType<'double'>;

    readonly scorecardId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates an unsent, structurally-advisory grant proposal draft based on a due-diligence scorecard and grantee organization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftGrantProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftGrantProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates an unsent, structurally-advisory grant proposal draft based on a due-diligence scorecard and grantee organization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [draftedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} granteeOrgId
 * @param {ActionParam.PrimitiveType<"boolean">} [isUnsent]
 * @param {ActionParam.PrimitiveType<"string">} [proposalStatus]
 * @param {ActionParam.PrimitiveType<"double">} proposedAmount
 * @param {ActionParam.PrimitiveType<"string">} scorecardId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftGrantProposal extends ActionDefinition<draftGrantProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftGrantProposal';
    description: 'Generates an unsent, structurally-advisory grant proposal draft based on a due-diligence scorecard and grantee organization.';
    displayName: 'Draft Grant Proposal';
    modifiedEntities: {
      GrantProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: draftGrantProposal.ParamsDefinition;
    rid: 'ri.action.draft-grant-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-grant-proposal';

    signatures: draftGrantProposal.Signatures;
  };
  apiName: 'draftGrantProposal';
  type: 'action';
  unsanitizedApiName: 'draft-grant-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftGrantProposal: draftGrantProposal = {
  apiName: 'draftGrantProposal',
  type: 'action',
  unsanitizedApiName: 'draft-grant-proposal',
  osdkMetadata: $osdkMetadata,
};
