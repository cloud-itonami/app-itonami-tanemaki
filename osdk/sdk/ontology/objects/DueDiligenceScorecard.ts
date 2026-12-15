import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GranteeOrganization } from './GranteeOrganization.js';
import type { GrantProposal } from './GrantProposal.js';
import type { StewardshipObservation } from './StewardshipObservation.js';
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

export namespace DueDiligenceScorecard {
  export type PropertyKeys =
    | 'charterFailCount'
    | 'charterPassCount'
    | 'compositeScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'granteeOrgId'
    | 'rubricBreakdown'
    | 'scoredAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly granteeOrg: $SingleLinkAccessor<GranteeOrganization>;
    readonly observation: $SingleLinkAccessor<StewardshipObservation>;
    readonly proposals: GrantProposal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CharterFailCount'
     */
    readonly charterFailCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CharterPassCount'
     */
    readonly charterPassCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompositeScore'
     */
    readonly compositeScore: $PropType['double'] | undefined;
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
    readonly entityId: $PropType['string'];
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
     *   display name: 'GranteeOrgId'
     */
    readonly granteeOrgId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RubricBreakdown'
     */
    readonly rubricBreakdown: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScoredAt'
     */
    readonly scoredAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DueDiligenceScorecard, DueDiligenceScorecard.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DueDiligenceScorecard.Props = keyof DueDiligenceScorecard.Props,
  > = $Osdk.Instance<DueDiligenceScorecard, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DueDiligenceScorecard.Props = keyof DueDiligenceScorecard.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DueDiligenceScorecard extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DueDiligenceScorecard';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DueDiligenceScorecard.ObjectSet;
    props: DueDiligenceScorecard.Props;
    linksType: DueDiligenceScorecard.Links;
    strictProps: DueDiligenceScorecard.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DueDiligenceScorecard';
    description: 'A weighted public scorecard produced by Tanemaki over a candidate grantee organization, combining hard charter screens with a weighted rubric.';
    displayName: 'Due-Diligence Scorecard';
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
      granteeOrg: $ObjectMetadata.Link<GranteeOrganization, false>;
      observation: $ObjectMetadata.Link<StewardshipObservation, false>;
      proposals: $ObjectMetadata.Link<GrantProposal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CharterFailCount'
       */
      charterFailCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CharterPassCount'
       */
      charterPassCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompositeScore'
       */
      compositeScore: $PropertyDef<'double', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GranteeOrgId'
       */
      granteeOrgId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RubricBreakdown'
       */
      rubricBreakdown: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScoredAt'
       */
      scoredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.DueDiligenceScorecard';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DueDiligenceScorecard = {
  type: 'object',
  apiName: 'DueDiligenceScorecard',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DueDiligenceScorecard',
  },
} satisfies DueDiligenceScorecard & { internalDoNotUseMetadata: { rid: string } } as DueDiligenceScorecard;
