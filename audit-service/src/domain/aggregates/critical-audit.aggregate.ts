import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { AuditId } from '../value-objects/audit-id.vo';
import { HashChain } from '../value-objects/hash-chain.vo';

// AES-256-GCM is the industry standard but u cans use RSA
export interface EncryptedPayload {
  algorithm: 'aes-256-gcm';
  ciphertext: string;
  iv: string;
  authTag: string;
}

export interface CriticalAuditProps {
  id: AuditId;
  eventType: string;
  entityType: string;
  entityId: string;
  performedBy: string | null;
  timestamp: Date;
  reason: string | null;
  correlationId: string | null;
  sessionId: string | null;
  hashChain: HashChain;
  encryptedPii: EncryptedPayload | null;
  piiKeyId: string | null;
  version: number;
}

export class CriticalAudit extends BaseAggregateRoot<CriticalAuditProps> {
  private constructor(private readonly _props: CriticalAuditProps) {
    super();
    this.hydrateVersion(_props.version);
  }

  static create(params: {
    eventType: string;
    entityType: string;
    entityId: string;
    performedBy?: string | null;
    reason?: string | null;
    correlationId?: string | null;
    sessionId?: string | null;
    previousHash: string;
    encryptedPii?: EncryptedPayload | null;
    piiKeyId?: string | null;
  }): CriticalAudit {
    const id = AuditId.create();
    const timestamp = new Date();

    // Serialize data for hashing (excluding hashes themselves)
    const dataToHash = JSON.stringify({
      eventType: params.eventType,
      entityType: params.entityType,
      entityId: params.entityId,
      performedBy: params.performedBy ?? null,
      timestamp: timestamp.toISOString(),
      reason: params.reason ?? null,
      correlationId: params.correlationId ?? null,
      sessionId: params.sessionId ?? null,
    });

    const hashChain = HashChain.compute(params.previousHash, dataToHash);

    const props: CriticalAuditProps = {
      id,
      eventType: params.eventType,
      entityType: params.entityType,
      entityId: params.entityId,
      performedBy: params.performedBy ?? null,
      timestamp,
      reason: params.reason ?? null,
      correlationId: params.correlationId ?? null,
      sessionId: params.sessionId ?? null,
      hashChain,
      encryptedPii: params.encryptedPii ?? null,
      piiKeyId: params.piiKeyId ?? null,
      version: 1,
    };

    return new CriticalAudit(props);
  }

  static rehydrate(props: CriticalAuditProps): CriticalAudit {
    return new CriticalAudit(props);
  }

  get id(): AuditId {
    return this._props.id;
  }
  get eventType(): string {
    return this._props.eventType;
  }
  get entityType(): string {
    return this._props.entityType;
  }
  get entityId(): string {
    return this._props.entityId;
  }
  get performedBy(): string | null {
    return this._props.performedBy;
  }
  get timestamp(): Date {
    return new Date(this._props.timestamp);
  }
  get reason(): string | null {
    return this._props.reason;
  }
  get correlationId(): string | null {
    return this._props.correlationId;
  }
  get sessionId(): string | null {
    return this._props.sessionId;
  }
  get hashChain(): HashChain {
    return this._props.hashChain;
  }
  get encryptedPii(): EncryptedPayload | null {
    return this._props.encryptedPii;
  }
  get piiKeyId(): string | null {
    return this._props.piiKeyId;
  }

  toObject(): CriticalAuditProps {
    return { ...this._props };
  }

  getOriginalState(): CriticalAuditProps {
    return {
      ...this._props,
      timestamp: new Date(this._props.timestamp),
    };
  }
}

