import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveDocumentBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    archiveBlockedOn: {
      displayName: 'ArchiveBlockedOn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    archivedAt: {
      displayName: 'ArchivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    archiveStatus: {
      displayName: 'ArchiveStatus';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    originOrigin: {
      displayName: 'OriginOrigin';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Creates an immutable archive record for a document bundle with origin tracking.
   */
  export interface Params {
    readonly archiveBlockedOn: ActionParam.PrimitiveType<'string'>;

    readonly archivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly archiveStatus: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly originOrigin: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an immutable archive record for a document bundle with origin tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveDocumentBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveDocumentBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an immutable archive record for a document bundle with origin tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} archiveBlockedOn
 * @param {ActionParam.PrimitiveType<"timestamp">} [archivedAt]
 * @param {ActionParam.PrimitiveType<"string">} archiveStatus
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} originOrigin
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface archiveDocumentBundle extends ActionDefinition<archiveDocumentBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveDocumentBundle';
    description: 'Creates an immutable archive record for a document bundle with origin tracking.';
    displayName: 'Archive Document Bundle';
    modifiedEntities: {
      ArchiveRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveDocumentBundle.ParamsDefinition;
    rid: 'ri.action.archive-document-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-document-bundle';

    signatures: archiveDocumentBundle.Signatures;
  };
  apiName: 'archiveDocumentBundle';
  type: 'action';
  unsanitizedApiName: 'archive-document-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveDocumentBundle: archiveDocumentBundle = {
  apiName: 'archiveDocumentBundle',
  type: 'action',
  unsanitizedApiName: 'archive-document-bundle',
  osdkMetadata: $osdkMetadata,
};
