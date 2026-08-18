import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { AuditId } from '../value-objects/audit-id.vo';

export interface ActivityLogProps {
  id: AuditId;
  action: string;
  userId: string | null;
  timestamp: Date;
  correlationId: string | null;
  sessionId: string | null;
  expiresAt: Date;
  version: number;
}

export class ActivityLog extends BaseAggregateRoot<ActivityLogProps> {
  private constructor(private readonly _props: ActivityLogProps) {
    super();
    this.hydrateVersion(_props.version);
  }

  static create(params: {
    action: string;
    userId?: string | null;
    correlationId?: string | null;
    sessionId?: string | null;
  }): ActivityLog {
    const id = AuditId.create();
    const timestamp = new Date();
    
    // Auto-calculate expiry: now() + 30 days
    const expiresAt = new Date(timestamp);
    expiresAt.setDate(expiresAt.getDate() + 30);

    const props: ActivityLogProps = {
      id,
      action: params.action,
      userId: params.userId ?? null,
      timestamp,
      correlationId: params.correlationId ?? null,
      sessionId: params.sessionId ?? null,
      expiresAt,
      version: 1,
    };

    return new ActivityLog(props);
  }

  static rehydrate(props: ActivityLogProps): ActivityLog {
    return new ActivityLog(props);
  }

  get id(): AuditId { return this._props.id; }
  get action(): string { return this._props.action; }
  get userId(): string | null { return this._props.userId; }
  get timestamp(): Date { return new Date(this._props.timestamp); }
  get correlationId(): string | null { return this._props.correlationId; }
  get sessionId(): string | null { return this._props.sessionId; }
  get expiresAt(): Date { return new Date(this._props.expiresAt); }

  toObject(): ActivityLogProps {
    return { ...this._props };
  }

  getOriginalState(): ActivityLogProps {
    return {
      ...this._props,
      timestamp: new Date(this._props.timestamp),
      expiresAt: new Date(this._props.expiresAt),
    };
  }
}

