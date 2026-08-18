import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { ActionType } from '../enums/action-type.enum';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';

export interface AdminActionProps {
  id: string;
  adminId: AdminId;
  actionType: ActionType;
  targetType: string;
  targetId: string;
  reason: string | null;
  metadata: Record<string, any> | null;
  ipAddress: string | null;
  userAgent: string | null;
  success: boolean;
  errorMessage: string | null;
  createdAt: Date;
  version: number;
}

export class AdminAction extends BaseAggregateRoot<AdminActionProps> {
  private constructor(private readonly _props: AdminActionProps) {
    super();
  }

  static create(data: {
    adminId: AdminId;
    actionType: ActionType;
    targetType: string;
    targetId: string;
    reason?: string;
    metadata?: any;
    ipAddress?: string;
    userAgent?: string;
    success?: boolean;
    errorMessage?: string;
  }): AdminAction {
    return new AdminAction({
      id: crypto.randomUUID(),
      adminId: data.adminId,
      actionType: data.actionType,
      targetType: data.targetType,
      targetId: data.targetId,
      reason: data.reason || null,
      metadata: data.metadata || null,
      ipAddress: data.ipAddress || null,
      userAgent: data.userAgent || null,
      success: data.success ?? true,
      errorMessage: data.errorMessage || null,
      createdAt: new Date(),
      version: 1,
    });
  }

  static rehydrate(props: AdminActionProps): AdminAction {
    return new AdminAction(props);
  }

  override get id(): any {
    return this._props.id;
  }

  get adminId(): AdminId {
    return this._props.adminId;
  }

  get actionType(): ActionType {
    return this._props.actionType;
  }

  get targetType(): string {
    return this._props.targetType;
  }

  get targetId(): string {
    return this._props.targetId;
  }

  get reason(): string | null {
    return this._props.reason;
  }

  get metadata(): Record<string, any> | null {
    return this._props.metadata;
  }

  get ipAddress(): string | null {
    return this._props.ipAddress;
  }

  get userAgent(): string | null {
    return this._props.userAgent;
  }

  get success(): boolean {
    return this._props.success;
  }

  get errorMessage(): string | null {
    return this._props.errorMessage;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  override get version(): number {
    return this._props.version;
  }

  override getOriginalState(): AdminActionProps {
    return { ...this._props };
  }

  toObject(): AdminActionProps {
    return { ...this._props };
  }
}


