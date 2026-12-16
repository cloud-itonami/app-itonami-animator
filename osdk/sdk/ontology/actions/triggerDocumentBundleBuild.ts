import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerDocumentBundleBuild {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleBuildCommand: {
      displayName: 'BundleBuildCommand';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    generatorCommand: {
      displayName: 'GeneratorCommand';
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
    isDeterministic: {
      displayName: 'IsDeterministic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    verifierCommand: {
      displayName: 'VerifierCommand';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a deterministic build of a document bundle from source inputs.
   */
  export interface Params {
    readonly bundleBuildCommand: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatorCommand: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeterministic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifierCommand: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a deterministic build of a document bundle from source inputs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerDocumentBundleBuild.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerDocumentBundleBuild.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a deterministic build of a document bundle from source inputs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bundleBuildCommand
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} generatorCommand
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeterministic]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verifierCommand
 */
export interface triggerDocumentBundleBuild extends ActionDefinition<triggerDocumentBundleBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerDocumentBundleBuild';
    description: 'Initiates a deterministic build of a document bundle from source inputs.';
    displayName: 'Trigger Document Bundle Build';
    modifiedEntities: {
      BuildPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerDocumentBundleBuild.ParamsDefinition;
    rid: 'ri.action.trigger-document-bundle-build';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-document-bundle-build';

    signatures: triggerDocumentBundleBuild.Signatures;
  };
  apiName: 'triggerDocumentBundleBuild';
  type: 'action';
  unsanitizedApiName: 'trigger-document-bundle-build';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerDocumentBundleBuild: triggerDocumentBundleBuild = {
  apiName: 'triggerDocumentBundleBuild',
  type: 'action',
  unsanitizedApiName: 'trigger-document-bundle-build',
  osdkMetadata: $osdkMetadata,
};
