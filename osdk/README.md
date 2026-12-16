<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tanemaki — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tanemaki-v1`
- **Display Name**: Tanemaki Public Fund Grant Stewardship
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tanemakiGrantStewardshipToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tanemakiGrantStewardshipToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GranteeOrganization` (PK: `entityId`) — A candidate non-profit or public-benefit organization under evaluation for grant eligibility.
- `DueDiligenceScorecard` (PK: `entityId`) — Weighted rubric scorecard computed from public evidence for a candidate grantee organization.
- `GrantProposal` (PK: `entityId`) — An unsent, structurally-advisory grant proposal draft for a candidate organization.
- `SocialSignal` (PK: `entityId`) — A captured public social or community signal used as evidence in due-diligence evaluation.
- `StewardshipObservation` (PK: `entityId`) — A recorded observation by the stewardship organ about a grantee organization's conduct or status.
- `CharterGate` (PK: `entityId`) — A hard eligibility screen derived from the fund charter that a grantee organization must pass.
