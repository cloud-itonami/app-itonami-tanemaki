export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tanemaki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tanemaki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tanemakigrantstewardship" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTanemaki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tanemaki Grant Stewardship Ontology" as const;
export const ONTOLOGY_SUMMARY = "Public fund grant-evaluation and proposal-drafting ontology that screens candidate grantee organizations against charter eligibility gates, produces due-diligence scorecards, and drafts structurally-a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tanemaki-grant-stewardship-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GranteeOrganization": "entityId",
  "DueDiligenceScorecard": "entityId",
  "GrantProposal": "entityId",
  "CharterGate": "entityId",
  "StewardshipObservation": "entityId",
  "SocialSignal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "screen-grantee-eligibility": {
    "objectType": "GranteeOrganization",
    "primaryKey": "entityId"
  },
  "compute-due-diligence-score": {
    "objectType": "DueDiligenceScorecard",
    "primaryKey": "entityId"
  },
  "draft-grant-proposal": {
    "objectType": "GrantProposal",
    "primaryKey": "entityId"
  },
  "record-stewardship-observation": {
    "objectType": "StewardshipObservation",
    "primaryKey": "entityId"
  },
  "capture-social-signal": {
    "objectType": "SocialSignal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
