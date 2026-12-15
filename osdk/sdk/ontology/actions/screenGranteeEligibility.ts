import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenGranteeEligibility {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isNonprofitAligned: {
      displayName: 'IsNonprofitAligned';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    openByDefault: {
      displayName: 'OpenByDefault';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orgName: {
      displayName: 'OrgName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiptLegality: {
      displayName: 'ReceiptLegality';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riderNonContradiction: {
      displayName: 'RiderNonContradiction';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Runs all six hard charter gates (S1–S6) against a candidate grantee organization and updates the boolean gate-pass properties.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNonprofitAligned: ActionParam.PrimitiveType<'boolean'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly openByDefault?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orgName: ActionParam.PrimitiveType<'string'>;

    readonly receiptLegality?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riderNonContradiction?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs all six hard charter gates (S1–S6) against a candidate grantee organization and updates the boolean gate-pass properties.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenGranteeEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenGranteeEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs all six hard charter gates (S1–S6) against a candidate grantee organization and updates the boolean gate-pass properties.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isNonprofitAligned
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"boolean">} [openByDefault]
 * @param {ActionParam.PrimitiveType<"string">} orgName
 * @param {ActionParam.PrimitiveType<"boolean">} [receiptLegality]
 * @param {ActionParam.PrimitiveType<"boolean">} [riderNonContradiction]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenGranteeEligibility extends ActionDefinition<screenGranteeEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenGranteeEligibility';
    description: 'Runs all six hard charter gates (S1–S6) against a candidate grantee organization and updates the boolean gate-pass properties.';
    displayName: 'Screen Grantee Eligibility';
    modifiedEntities: {
      GranteeOrganization: {
        created: true;
        modified: false;
      };
    };
    parameters: screenGranteeEligibility.ParamsDefinition;
    rid: 'ri.action.screen-grantee-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-grantee-eligibility';

    signatures: screenGranteeEligibility.Signatures;
  };
  apiName: 'screenGranteeEligibility';
  type: 'action';
  unsanitizedApiName: 'screen-grantee-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenGranteeEligibility: screenGranteeEligibility = {
  apiName: 'screenGranteeEligibility',
  type: 'action',
  unsanitizedApiName: 'screen-grantee-eligibility',
  osdkMetadata: $osdkMetadata,
};
