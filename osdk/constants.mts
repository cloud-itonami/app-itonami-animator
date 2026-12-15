export const REPO_FULL_NAME = "cloud-itonami/app-itonami-animator" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-animator-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamianimatorauthoring" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAnimator" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Animator Authoring Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for timeline and animation authoring artifacts, projects, and published document bundles within the kami-app-animator application." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-animator-authoring-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AnimationProject": "entityId",
  "TimelineSequence": "entityId",
  "KeyframeDefinition": "entityId",
  "DocumentBundle": "entityId",
  "BuildPipeline": "entityId",
  "ArchiveRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-animation-project": {
    "objectType": "AnimationProject",
    "primaryKey": "entityId"
  },
  "add-keyframe-to-timeline": {
    "objectType": "KeyframeDefinition",
    "primaryKey": "entityId"
  },
  "trigger-document-bundle-build": {
    "objectType": "DocumentBundle",
    "primaryKey": "entityId"
  },
  "publish-document-bundle": {
    "objectType": "DocumentBundle",
    "primaryKey": "entityId"
  },
  "archive-document-bundle": {
    "objectType": "ArchiveRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
