import { CaseStatus } from '../enums/case-status.enum';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { CaseId } from '../value-objects/case-id.vo';
import { StatusHistoryId } from '../value-objects/status-history-id.vo';

export interface CaseStatusHistoryProps {
  id: StatusHistoryId;
  caseId: CaseId;
  previousStatus: CaseStatus | null;
  newStatus: CaseStatus;
  changedById: AdminId;
  reason: string | null;
  createdAt: Date;
}

export class CaseStatusHistory {
  private constructor(private readonly _props: CaseStatusHistoryProps) {}

  static create(data: {
    caseId: CaseId;
    previousStatus: CaseStatus | null;
    newStatus: CaseStatus;
    changedById: AdminId;
    reason?: string;
  }): CaseStatusHistory {
    return new CaseStatusHistory({
      id: StatusHistoryId.create(),
      caseId: data.caseId,
      previousStatus: data.previousStatus,
      newStatus: data.newStatus,
      changedById: data.changedById,
      reason: data.reason || null,
      createdAt: new Date(),
    });
  }

  static rehydrate(props: CaseStatusHistoryProps): CaseStatusHistory {
    return new CaseStatusHistory(props);
  }

  get id(): StatusHistoryId {
    return this._props.id;
  }

  get caseId(): CaseId {
    return this._props.caseId;
  }

  get previousStatus(): CaseStatus | null {
    return this._props.previousStatus;
  }

  get newStatus(): CaseStatus {
    return this._props.newStatus;
  }

  get changedById(): AdminId {
    return this._props.changedById;
  }

  get reason(): string | null {
    return this._props.reason;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  toObject(): CaseStatusHistoryProps {
    return { ...this._props };
  }
}

