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
  description: "Common governed interface for cloud-itonami/app-itonami-animator under ADR-2608130100 and ADR-0093.",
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

export const objAnimationProject = defineObject({
  apiName: "AnimationProject",
  displayName: "Animation Project",
  pluralDisplayName: "Animation Projects",
  description: "A top-level authoring project that organizes timelines, keyframes, and animation sequences.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTimelineSequence = defineObject({
  apiName: "TimelineSequence",
  displayName: "Timeline Sequence",
  pluralDisplayName: "Timeline Sequences",
  description: "An ordered sequence of keyframes and animation tracks within a project timeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequenceLabel: str(),
    durationMs: int(),
    frameRate: dbl(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKeyframeDefinition = defineObject({
  apiName: "KeyframeDefinition",
  displayName: "Keyframe Definition",
  pluralDisplayName: "Keyframe Definitions",
  description: "A single keyframe entry within a timeline sequence defining interpolation and easing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameIndex: int(),
    easingFunction: str(),
    interpolationType: str(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentBundle = defineObject({
  apiName: "DocumentBundle",
  displayName: "Document Bundle",
  pluralDisplayName: "Document Bundles",
  description: "A self-contained HTML document bundle produced by the kotoba-lang build pipeline.",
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
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildPipeline = defineObject({
  apiName: "BuildPipeline",
  displayName: "Build Pipeline",
  pluralDisplayName: "Build Pipelines",
  description: "A kotoba-lang build pipeline configuration that generates and verifies self-contained documents.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    generatorRef: str(),
    verifierRef: str(),
    bundleBuildCmd: str(),
    targetPlatform: str(),
    isDeterministic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArchiveRecord = defineObject({
  apiName: "ArchiveRecord",
  displayName: "Archive Record",
  pluralDisplayName: "Archive Records",
  description: "An archival record tracking the publication status and IPFS origin of a document bundle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originRef: str(),
    archiveStatus: str(),
    blockedOn: str(),
    archivedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsTimeline = defineLink({
  apiName: "projectContainsTimeline",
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

export const linkTimelineHoldsKeyframe = defineLink({
  apiName: "timelineHoldsKeyframe",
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

export const linkProjectProducesBundle = defineLink({
  apiName: "projectProducesBundle",
  one: {
    object: objAnimationProject,
    metadata: {
      apiName: "documentBundles",
      displayName: "documentBundles",
      pluralDisplayName: "documentBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentBundle,
    metadata: {
      apiName: "sourceProject",
      displayName: "sourceProject",
      pluralDisplayName: "sourceProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineGeneratesBundle = defineLink({
  apiName: "pipelineGeneratesBundle",
  one: {
    object: objBuildPipeline,
    metadata: {
      apiName: "generatedBundles",
      displayName: "generatedBundles",
      pluralDisplayName: "generatedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentBundle,
    metadata: {
      apiName: "sourcePipeline",
      displayName: "sourcePipeline",
      pluralDisplayName: "sourcePipeline",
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
      apiName: "sourceBundle",
      displayName: "sourceBundle",
      pluralDisplayName: "sourceBundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateAnimationProject = defineCreateObjectAction({
  objectType: objAnimationProject,
  apiName: "create-animation-project",
  displayName: "Create Animation Project",
  description: "Creates a new animation project with ISIC Rev.5 classification and domain slug.",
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
  description: "Appends a new keyframe definition to an existing timeline sequence with easing and interpolation settings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameIndex: reqInt(),
    easingFunction: reqStr(),
    interpolationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerDocumentBundleBuild = defineCreateObjectAction({
  objectType: objDocumentBundle,
  apiName: "trigger-document-bundle-build",
  displayName: "Trigger Document Bundle Build",
  description: "Initiates a kotoba-lang build pipeline to generate a self-contained HTML document bundle.",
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

export const actionPublishDocumentBundle = defineCreateObjectAction({
  objectType: objDocumentBundle,
  apiName: "publish-document-bundle",
  displayName: "Publish Document Bundle",
  description: "Publishes a built document bundle to IPFS and records the entry URL and web status.",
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
  description: "Creates an archive record for a document bundle, tracking origin and publication status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originRef: reqStr(),
    archiveStatus: reqStr(),
    blockedOn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
