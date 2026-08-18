import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { SecurityAuditCreatedEvent } from '../events/security-audit-created-event';
import { AuditId as SecurityAuditId } from '../value-objects/audit-id.vo';
import { Geolocation } from '../value-objects/geolocation.vo';
import { IpAddress } from '../value-objects/ip-address.vo';

export interface SecurityAuditProps {
  id: SecurityAuditId;
  eventType: string;
  userId: string;
  ipAddress: IpAddress;
  userAgent: string;
  geolocation: Geolocation | null;
  sessionId: string | null;
  deviceFingerprint: string | null;
  correlationId: string | null;
  metadata: Record<string, unknown> | null;
  timestamp: Date;
  expiresAt: Date;
  version: number;
}

const DEFAULT_AUDIT_TTL_DAYS = 90;

export class SecurityAudit extends BaseAggregateRoot<SecurityAuditProps> {
  private constructor(private readonly _props: SecurityAuditProps) {
    super();
    this.hydrateVersion(_props.version);
  }

  static create(data: {
    eventType: string;
    userId: string;
    ipAddress: IpAddress;
    userAgent: string;
    geolocation?: Geolocation;
    sessionId?: string;
    deviceFingerprint?: string;
    correlationId?: string;
    metadata?: Record<string, unknown>;
    ttlDays?: number;
  }): SecurityAudit {
    const ttl = data.ttlDays ?? DEFAULT_AUDIT_TTL_DAYS;
    const now = new Date();

    const id = SecurityAuditId.create();
    const expiresAt = new Date(now.getTime() + ttl * 24 * 60 * 60 * 1000);

    const audit = new SecurityAudit({
      id,
      eventType: data.eventType,
      userId: data.userId,
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
      geolocation: data.geolocation ?? null,
      sessionId: data.sessionId ?? null,
      deviceFingerprint: data.deviceFingerprint ?? null,
      correlationId: data.correlationId ?? null,
      metadata: data.metadata ?? null,
      timestamp: now,
      expiresAt,
      version: 1,
    });

    audit.addEvent(
      new SecurityAuditCreatedEvent(id.value, {
        eventType: audit._props.eventType,
        userId: audit._props.userId,
        ipAddress: audit._props.ipAddress.value,
        sessionId: audit._props.sessionId,
      }),
    );

    return audit;
  }

  static rehydrate(props: SecurityAuditProps): SecurityAudit {
    return new SecurityAudit(props);
  }

  get id(): SecurityAuditId {
    return this._props.id;
  }
  get eventType(): string {
    return this._props.eventType;
  }
  get userId(): string {
    return this._props.userId;
  }
  get timestamp(): Date {
    return new Date(this._props.timestamp);
  }
  get ipAddress(): IpAddress {
    return this._props.ipAddress;
  }
  get geolocation(): Geolocation | null {
    return this._props.geolocation;
  }
  get metadata(): Record<string, unknown> | null {
    return this._props.metadata ? { ...this._props.metadata } : null;
  }
  get sessionId(): string | null {
    return this._props.sessionId;
  }
  get deviceFingerprint(): string | null {
    return this._props.deviceFingerprint;
  }
  get correlationId(): string | null {
    return this._props.correlationId;
  }
  get expiresAt(): Date {
    return new Date(this._props.expiresAt);
  }
  get userAgent(): string {
    return this._props.userAgent;
  }

  toObject(): SecurityAuditProps {
    return { ...this._props };
  }

  getOriginalState(): SecurityAuditProps {
    return {
      ...this._props,
      timestamp: new Date(this._props.timestamp),
      expiresAt: new Date(this._props.expiresAt),
    };
  }
}

