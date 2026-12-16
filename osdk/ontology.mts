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

export const objAnimationProject = defineObject({
  apiName: "AnimationProject",
  displayName: "Animation Project",
  pluralDisplayName: "Animation Projects",
  description: "Top-level authoring container that owns keyframe definitions and timeline sequences for a single animation work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    isActive: bool(),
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

export const objKeyframeDefinition = defineObject({
  apiName: "KeyframeDefinition",
  displayName: "Keyframe Definition",
  pluralDisplayName: "Keyframe Definitions",
  description: "Individual keyframe entry within a timeline sequence, defining interpolation targets and timing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameIndex: int(),
    durationMs: dbl(),
    easingFunction: str(),
    isLocked: bool(),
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

export const objTimelineSequence = defineObject({
  apiName: "TimelineSequence",
  displayName: "Timeline Sequence",
  pluralDisplayName: "Timeline Sequences",
  description: "Ordered sequence of keyframes that defines the playback timeline for an animation project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalDurationMs: dbl(),
    frameCount: int(),
    playbackRate: dbl(),
    lastModifiedAt: ts(),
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

export const objDocumentBundle = defineObject({
  apiName: "DocumentBundle",
  displayName: "Document Bundle",
  pluralDisplayName: "Document Bundles",
  description: "Self-contained document artifact produced by the kotoba-lang document generator, identified by a content CID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleCid: str(),
    embedUrl: str(),
    entryUrl: str(),
    sizeBytes: int(),
    webStatus: int(),
    publishedAt: ts(),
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

export const objBuildPipeline = defineObject({
  apiName: "BuildPipeline",
  displayName: "Build Pipeline",
  pluralDisplayName: "Build Pipelines",
  description: "Deterministic build pipeline configuration that produces document bundles from source inputs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    generatorCommand: str(),
    verifierCommand: str(),
    bundleBuildCommand: str(),
    isDeterministic: bool(),
    lastRunAt: ts(),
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

export const objArchiveRecord = defineObject({
  apiName: "ArchiveRecord",
  displayName: "Archive Record",
  pluralDisplayName: "Archive Records",
  description: "Immutable archive entry for a document bundle, tracking publication status and IPFS origin.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originOrigin: str(),
    archiveStatus: str(),
    archiveBlockedOn: str(),
    archivedAt: ts(),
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

export const linkProjectContainsKeyframe = defineLink({
  apiName: "projectContainsKeyframe",
  one: {
    object: objAnimationProject,
    metadata: {
      apiName: "keyframeDefinitions",
      displayName: "keyframeDefinitions",
      pluralDisplayName: "keyframeDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeyframeDefinition,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectOwnsTimeline = defineLink({
  apiName: "projectOwnsTimeline",
  one: {
    object: objAnimationProject,
    metadata: {
      apiName: "timelineSequences",
      displayName: "timelineSequences",
      pluralDisplayName: "timelineSequences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTimelineSequence,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTimelineContainsKeyframe = defineLink({
  apiName: "timelineContainsKeyframe",
  one: {
    object: objTimelineSequence,
    metadata: {
      apiName: "keyframeDefinitions",
      displayName: "keyframeDefinitions",
      pluralDisplayName: "keyframeDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeyframeDefinition,
    metadata: {
      apiName: "parentTimeline",
      displayName: "parentTimeline",
      pluralDisplayName: "parentTimeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineProducesBundle = defineLink({
  apiName: "pipelineProducesBundle",
  one: {
    object: objBuildPipeline,
    metadata: {
      apiName: "producedBundles",
      displayName: "producedBundles",
      pluralDisplayName: "producedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentBundle,
    metadata: {
      apiName: "producingPipeline",
      displayName: "producingPipeline",
      pluralDisplayName: "producingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBundleHasArchiveRecord = defineLink({
  apiName: "bundleHasArchiveRecord",
  one: {
    object: objDocumentBundle,
    metadata: {
      apiName: "archiveRecords",
      displayName: "archiveRecords",
      pluralDisplayName: "archiveRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArchiveRecord,
    metadata: {
      apiName: "parentBundle",
      displayName: "parentBundle",
      pluralDisplayName: "parentBundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiAnimatorOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiAnimatorOntologyGovernedRecords",
      displayName: "kamiAnimatorOntologyGovernedRecords",
      pluralDisplayName: "kamiAnimatorOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimationProject,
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
  apiName: "kamiAnimatorOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiAnimatorOntologyDomainItems",
      displayName: "kamiAnimatorOntologyDomainItems",
      pluralDisplayName: "kamiAnimatorOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimationProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateAnimationProject = defineCreateObjectAction({
  objectType: objAnimationProject,
  apiName: "create-animation-project",
  displayName: "Create Animation Project",
  description: "Creates a new animation project with a given name and ISIC classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddKeyframeToTimeline = defineCreateObjectAction({
  objectType: objKeyframeDefinition,
  apiName: "add-keyframe-to-timeline",
  displayName: "Add Keyframe to Timeline",
  description: "Appends a new keyframe definition to an existing timeline sequence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameIndex: reqInt(),
    durationMs: reqDbl(),
    easingFunction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerDocumentBundleBuild = defineCreateObjectAction({
  objectType: objBuildPipeline,
  apiName: "trigger-document-bundle-build",
  displayName: "Trigger Document Bundle Build",
  description: "Initiates a deterministic build of a document bundle from source inputs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    generatorCommand: reqStr(),
    verifierCommand: reqStr(),
    bundleBuildCommand: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishDocumentBundle = defineCreateObjectAction({
  objectType: objDocumentBundle,
  apiName: "publish-document-bundle",
  displayName: "Publish Document Bundle",
  description: "Marks a document bundle as published and records its entry URL and web status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleCid: reqStr(),
    embedUrl: reqStr(),
    entryUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveDocumentBundle = defineCreateObjectAction({
  objectType: objArchiveRecord,
  apiName: "archive-document-bundle",
  displayName: "Archive Document Bundle",
  description: "Creates an immutable archive record for a document bundle with origin tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originOrigin: reqStr(),
    archiveStatus: reqStr(),
    archiveBlockedOn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
