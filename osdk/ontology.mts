import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tanemaki under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGranteeOrganization = defineObject({
  apiName: "GranteeOrganization",
  displayName: "Candidate Grantee Organization",
  pluralDisplayName: "Candidate Grantee Organizations",
  description: "A real-world nonprofit or public-benefit organization under evaluation for grant eligibility by the Tanemaki steward.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orgName: str(),
    jurisdiction: str(),
    isNonprofitAligned: bool(),
    riderNonContradiction: bool(),
    openByDefault: bool(),
    receiptLegality: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDueDiligenceScorecard = defineObject({
  apiName: "DueDiligenceScorecard",
  displayName: "Due-Diligence Scorecard",
  pluralDisplayName: "Due-Diligence Scorecards",
  description: "A weighted public scorecard produced by Tanemaki over a candidate grantee organization, combining hard charter screens with a weighted rubric.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    granteeOrgId: str(),
    compositeScore: dbl(),
    charterPassCount: int(),
    charterFailCount: int(),
    rubricBreakdown: str(),
    scoredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrantProposal = defineObject({
  apiName: "GrantProposal",
  displayName: "Grant Proposal Draft",
  pluralDisplayName: "Grant Proposal Drafts",
  description: "An unsent, structurally-advisory grant proposal draft produced by Tanemaki for a candidate grantee organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    granteeOrgId: str(),
    scorecardId: str(),
    proposedAmount: dbl(),
    proposalStatus: str(),
    isUnsent: bool(),
    draftedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Eligibility Gate",
  pluralDisplayName: "Charter Eligibility Gates",
  description: "A single hard eligibility gate (S1–S6) defined in the Tanemaki charter, used to screen grantee organizations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateCode: str(),
    gateLabel: str(),
    isHardGate: bool(),
    charterAnchor: str(),
    description: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStewardshipObservation = defineObject({
  apiName: "StewardshipObservation",
  displayName: "Stewardship Observation",
  pluralDisplayName: "Stewardship Observations",
  description: "A disclosed public-evidence observation from the observatory lineage used as input to due-diligence scoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceLineage: str(),
    observedOrgId: str(),
    observationType: str(),
    evidenceUrl: str(),
    observedAt: ts(),
    isPublic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialSignal = defineObject({
  apiName: "SocialSignal",
  displayName: "Social Signal",
  pluralDisplayName: "Social Signals",
  description: "A social-media or community signal captured by Tanemaki's social_post state machine for contextual awareness during grant evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    signalText: str(),
    relatedOrgId: str(),
    sentimentScore: dbl(),
    capturedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGranteeHasScorecard = defineLink({
  apiName: "granteeHasScorecard",
  one: {
    object: objGranteeOrganization,
    metadata: {
      apiName: "scorecards",
      displayName: "scorecards",
      pluralDisplayName: "scorecards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDueDiligenceScorecard,
    metadata: {
      apiName: "granteeOrg",
      displayName: "granteeOrg",
      pluralDisplayName: "granteeOrg",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScorecardSupportsProposal = defineLink({
  apiName: "scorecardSupportsProposal",
  one: {
    object: objDueDiligenceScorecard,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrantProposal,
    metadata: {
      apiName: "scorecard",
      displayName: "scorecard",
      pluralDisplayName: "scorecard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGranteeHasObservation = defineLink({
  apiName: "granteeHasObservation",
  one: {
    object: objGranteeOrganization,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStewardshipObservation,
    metadata: {
      apiName: "granteeOrg",
      displayName: "granteeOrg",
      pluralDisplayName: "granteeOrg",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharterGateAppliesToGrantee = defineLink({
  apiName: "charterGateAppliesToGrantee",
  one: {
    object: objCharterGate,
    metadata: {
      apiName: "screenedGrantees",
      displayName: "screenedGrantees",
      pluralDisplayName: "screenedGrantees",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGranteeOrganization,
    metadata: {
      apiName: "charterGate",
      displayName: "charterGate",
      pluralDisplayName: "charterGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationFeedsScorecard = defineLink({
  apiName: "observationFeedsScorecard",
  one: {
    object: objStewardshipObservation,
    metadata: {
      apiName: "contributingScorecards",
      displayName: "contributingScorecards",
      pluralDisplayName: "contributingScorecards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDueDiligenceScorecard,
    metadata: {
      apiName: "observation",
      displayName: "observation",
      pluralDisplayName: "observation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionScreenGranteeEligibility = defineCreateObjectAction({
  objectType: objGranteeOrganization,
  apiName: "screen-grantee-eligibility",
  displayName: "Screen Grantee Eligibility",
  description: "Runs all six hard charter gates (S1–S6) against a candidate grantee organization and updates the boolean gate-pass properties.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orgName: reqStr(),
    jurisdiction: reqStr(),
    isNonprofitAligned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeDueDiligenceScore = defineCreateObjectAction({
  objectType: objDueDiligenceScorecard,
  apiName: "compute-due-diligence-score",
  displayName: "Compute Due-Diligence Score",
  description: "Aggregates observations and charter gate results into a weighted composite scorecard for a grantee organization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    granteeOrgId: reqStr(),
    compositeScore: reqDbl(),
    charterPassCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftGrantProposal = defineCreateObjectAction({
  objectType: objGrantProposal,
  apiName: "draft-grant-proposal",
  displayName: "Draft Grant Proposal",
  description: "Generates an unsent, structurally-advisory grant proposal draft based on a due-diligence scorecard and grantee organization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    granteeOrgId: reqStr(),
    scorecardId: reqStr(),
    proposedAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordStewardshipObservation = defineCreateObjectAction({
  objectType: objStewardshipObservation,
  apiName: "record-stewardship-observation",
  displayName: "Record Stewardship Observation",
  description: "Ingests a new public-evidence observation from the observatory lineage and links it to a grantee organization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceLineage: reqStr(),
    observedOrgId: reqStr(),
    observationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureSocialSignal = defineCreateObjectAction({
  objectType: objSocialSignal,
  apiName: "capture-social-signal",
  displayName: "Capture Social Signal",
  description: "Captures a social-media or community signal via the social_post state machine and associates it with a grantee organization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    signalText: reqStr(),
    relatedOrgId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
