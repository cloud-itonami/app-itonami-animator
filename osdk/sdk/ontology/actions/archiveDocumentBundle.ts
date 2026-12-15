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
    blockedOn: {
      displayName: 'BlockedOn';
      multiplicity: false;
      nullable: false;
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
    originRef: {
      displayName: 'OriginRef';
      multiplicity: false;
      nullable: false;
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
   * Creates an archive record for a document bundle, tracking origin and publication status.
   */
  export interface Params {
    readonly archivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly archiveStatus: ActionParam.PrimitiveType<'string'>;

    readonly blockedOn: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an archive record for a document bundle, tracking origin and publication status.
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
 * Creates an archive record for a document bundle, tracking origin and publication status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [archivedAt]
 * @param {ActionParam.PrimitiveType<"string">} archiveStatus
 * @param {ActionParam.PrimitiveType<"string">} blockedOn
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface archiveDocumentBundle extends ActionDefinition<archiveDocumentBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveDocumentBundle';
    description: 'Creates an archive record for a document bundle, tracking origin and publication status.';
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
