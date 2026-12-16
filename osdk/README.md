<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-animator — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-animator-v1`
- **Display Name**: Kami Animator Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiAnimatorOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiAnimatorOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AnimationProject` (PK: `entityId`) — Top-level authoring container that owns keyframe definitions and timeline sequences for a single animation work.
- `KeyframeDefinition` (PK: `entityId`) — Individual keyframe entry within a timeline sequence, defining interpolation targets and timing.
- `TimelineSequence` (PK: `entityId`) — Ordered sequence of keyframes that defines the playback timeline for an animation project.
- `DocumentBundle` (PK: `entityId`) — Self-contained document artifact produced by the kotoba-lang document generator, identified by a content CID.
- `BuildPipeline` (PK: `entityId`) — Deterministic build pipeline configuration that produces document bundles from source inputs.
- `ArchiveRecord` (PK: `entityId`) — Immutable archive entry for a document bundle, tracking publication status and IPFS origin.
