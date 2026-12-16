import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGranteeOrganization = defineObject({
  apiName: "GranteeOrganization",
  displayName: "Grantee Organization",
  pluralDisplayName: "Grantee Organizations",
  description: "A candidate non-profit or public-benefit organization under evaluation for grant eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orgName: str(),
    jurisdiction: str(),
    missionCategory: str(),
    foundingYear: int(),
    annualBudgetUsd: dbl(),
    isTaxExempt: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDueDiligenceScorecard = defineObject({
  apiName: "DueDiligenceScorecard",
  displayName: "Due-Diligence Scorecard",
  pluralDisplayName: "Due-Diligence Scorecards",
  description: "Weighted rubric scorecard computed from public evidence for a candidate grantee organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    compositeScore: dbl(),
    governanceScore: dbl(),
    financialTransparencyScore: dbl(),
    impactEvidenceScore: dbl(),
    riskFlagCount: int(),
    isCharterEligible: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrantProposal = defineObject({
  apiName: "GrantProposal",
  displayName: "Grant Proposal",
  pluralDisplayName: "Grant Proposals",
  description: "An unsent, structurally-advisory grant proposal draft for a candidate organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalTitle: str(),
    requestedAmountUsd: dbl(),
    proposedDurationMonths: int(),
    narrativeSummary: str(),
    isDraft: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialSignal = defineObject({
  apiName: "SocialSignal",
  displayName: "Social Signal",
  pluralDisplayName: "Social Signals",
  description: "A captured public social or community signal used as evidence in due-diligence evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourcePlatform: str(),
    signalType: str(),
    engagementCount: int(),
    sentimentScore: dbl(),
    capturedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStewardshipObservation = defineObject({
  apiName: "StewardshipObservation",
  displayName: "Stewardship Observation",
  pluralDisplayName: "Stewardship Observations",
  description: "A recorded observation by the stewardship organ about a grantee organization's conduct or status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationType: str(),
    severity: str(),
    narrative: str(),
    isResolved: bool(),
    observedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Gate",
  pluralDisplayName: "Charter Gates",
  description: "A hard eligibility screen derived from the fund charter that a grantee organization must pass.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    gateCategory: str(),
    isRequired: bool(),
    evaluationCriteria: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScoredForOrganization = defineLink({
  apiName: "scoredForOrganization",
  one: {
    object: objDueDiligenceScorecard,
    metadata: {
      apiName: "scorecards",
      displayName: "scorecards",
      pluralDisplayName: "scorecards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGranteeOrganization,
    metadata: {
      apiName: "scoredOrganization",
      displayName: "scoredOrganization",
      pluralDisplayName: "scoredOrganization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposedForOrganization = defineLink({
  apiName: "proposedForOrganization",
  one: {
    object: objGrantProposal,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGranteeOrganization,
    metadata: {
      apiName: "proposedOrganization",
      displayName: "proposedOrganization",
      pluralDisplayName: "proposedOrganization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceFromSignal = defineLink({
  apiName: "evidenceFromSignal",
  one: {
    object: objDueDiligenceScorecard,
    metadata: {
      apiName: "evidenceSignals",
      displayName: "evidenceSignals",
      pluralDisplayName: "evidenceSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialSignal,
    metadata: {
      apiName: "evidenceSource",
      displayName: "evidenceSource",
      pluralDisplayName: "evidenceSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservedForOrganization = defineLink({
  apiName: "observedForOrganization",
  one: {
    object: objStewardshipObservation,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGranteeOrganization,
    metadata: {
      apiName: "observedOrganization",
      displayName: "observedOrganization",
      pluralDisplayName: "observedOrganization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGatedByCharter = defineLink({
  apiName: "gatedByCharter",
  one: {
    object: objGranteeOrganization,
    metadata: {
      apiName: "charterGates",
      displayName: "charterGates",
      pluralDisplayName: "charterGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharterGate,
    metadata: {
      apiName: "gatingCharter",
      displayName: "gatingCharter",
      pluralDisplayName: "gatingCharter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tanemakiGrantStewardshipToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tanemakiGrantStewardshipGovernedRecords",
      displayName: "tanemakiGrantStewardshipGovernedRecords",
      pluralDisplayName: "tanemakiGrantStewardshipGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGranteeOrganization,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tanemakiGrantStewardshipToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tanemakiGrantStewardshipDomainItems",
      displayName: "tanemakiGrantStewardshipDomainItems",
      pluralDisplayName: "tanemakiGrantStewardshipDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGranteeOrganization,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionScreenGranteeEligibility = defineCreateObjectAction({
  objectType: objGranteeOrganization,
  apiName: "screen-grantee-eligibility",
  displayName: "Screen Grantee Eligibility",
  description: "Evaluates a grantee organization against all mandatory charter gates and sets the isCharterEligible flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orgName: reqStr(),
    jurisdiction: reqStr(),
    missionCategory: reqStr(),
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
  description: "Calculates weighted rubric scores across governance, financial transparency, and impact dimensions for a grantee organization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    compositeScore: reqDbl(),
    governanceScore: reqDbl(),
    financialTransparencyScore: reqDbl(),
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
  description: "Creates a new structurally-advisory grant proposal draft linked to a grantee organization and its scorecard.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalTitle: reqStr(),
    requestedAmountUsd: reqDbl(),
    proposedDurationMonths: reqInt(),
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
  description: "Logs a new stewardship observation about a grantee organization's conduct or compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationType: reqStr(),
    severity: reqStr(),
    narrative: reqStr(),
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
  description: "Ingests a new public social or community signal as evidence for due-diligence evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourcePlatform: reqStr(),
    signalType: reqStr(),
    engagementCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
