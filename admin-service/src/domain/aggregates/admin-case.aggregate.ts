import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { CasePriority, CaseStatus, CaseType } from '../enums/case-status.enum';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import {
  CaseCreatedEvent,
  CaseStatusChangedEvent,
  SlaBreachDetectedEvent,
} from '../events/case.events';
import { InvalidStatusTransitionException } from '../exceptions/admin.exceptions';
import { CaseId } from '../value-objects/case-id.vo';
import { DepartmentId } from '../value-objects/department-id.vo';
import { CaseComment } from './case-comment.entity';
import { CaseStatusHistory } from './case-status-history.entity';

export interface AdminCaseProps {
  id: CaseId;
  caseNumber: string;
  type: CaseType;
  priority: CasePriority;
  status: CaseStatus;
  subjectType: string;
  subjectId: string;
  title: string;
  description: string;
  departmentId: DepartmentId | null;
  assignedToId: AdminId | null;
  escalatedToId: AdminId | null;
  escalatedAt: Date | null;
  escalationReason: string | null;
  resolutionNotes: string | null;
  resolvedAt: Date | null;
  slaDeadline: Date | null;
  slaBreach: boolean;
  createdById: AdminId;
  closedAt: Date | null;
  version: number;
  comments: CaseComment[];
  statusHistory: CaseStatusHistory[];
}

export class AdminCase extends BaseAggregateRoot<AdminCaseProps> {
  private constructor(private readonly _props: AdminCaseProps) {
    super();
  }

  static create(data: {
    caseNumber: string;
    type: CaseType;
    priority: CasePriority;
    subjectType: string;
    subjectId: string;
    title: string;
    description: string;
    createdById: AdminId;
    departmentId?: DepartmentId;
    slaDeadline?: Date;
  }): AdminCase {
    const adminCase = new AdminCase({
      id: CaseId.create(),
      caseNumber: data.caseNumber,
      type: data.type,
      priority: data.priority,
      status: CaseStatus.OPEN,
      subjectType: data.subjectType,
      subjectId: data.subjectId,
      title: data.title,
      description: data.description,
      departmentId: data.departmentId || null,
      assignedToId: null,
      escalatedToId: null,
      escalatedAt: null,
      escalationReason: null,
      resolutionNotes: null,
      resolvedAt: null,
      slaDeadline: data.slaDeadline || null,
      slaBreach: false,
      createdById: data.createdById,
      closedAt: null,
      version: 1,
      comments: [],
      statusHistory: [],
    });

    adminCase.addStatusHistory(null, CaseStatus.OPEN, data.createdById, 'Case created');

    const aggregateId = adminCase.id.toString();
    adminCase.addEvent(
      new CaseCreatedEvent(aggregateId, {
        caseNumber: adminCase.caseNumber,
        type: adminCase.type,
        priority: adminCase.priority,
        subjectType: adminCase.subjectType,
        subjectId: adminCase.subjectId,
        title: adminCase.title,
        createdBy: data.createdById.toString(),
      }),
    );

    return adminCase;
  }

  static rehydrate(props: AdminCaseProps): AdminCase {
    return new AdminCase(props);
  }

  // ==================== GETTERS ====================

  override get id(): CaseId {
    return this._props.id;
  }

  get caseNumber(): string {
    return this._props.caseNumber;
  }

  get type(): CaseType {
    return this._props.type;
  }

  get priority(): CasePriority {
    return this._props.priority;
  }

  get status(): CaseStatus {
    return this._props.status;
  }

  get subjectType(): string {
    return this._props.subjectType;
  }

  get subjectId(): string {
    return this._props.subjectId;
  }

  get title(): string {
    return this._props.title;
  }

  get description(): string {
    return this._props.description;
  }

  get departmentId(): DepartmentId | null {
    return this._props.departmentId;
  }

  get assignedToId(): AdminId | null {
    return this._props.assignedToId;
  }

  get escalatedToId(): AdminId | null {
    return this._props.escalatedToId;
  }

  get escalatedAt(): Date | null {
    return this._props.escalatedAt;
  }

  get escalationReason(): string | null {
    return this._props.escalationReason;
  }

  get resolutionNotes(): string | null {
    return this._props.resolutionNotes;
  }

  get resolvedAt(): Date | null {
    return this._props.resolvedAt;
  }

  get createdById(): AdminId {
    return this._props.createdById;
  }

  get closedAt(): Date | null {
    return this._props.closedAt;
  }

  get slaDeadline(): Date | null {
    return this._props.slaDeadline;
  }

  get slaBreach(): boolean {
    return this._props.slaBreach;
  }

  get comments(): CaseComment[] {
    return [...this._props.comments];
  }

  get statusHistory(): CaseStatusHistory[] {
    return [...this._props.statusHistory];
  }

  override get version(): number {
    return this._props.version;
  }

  override getOriginalState(): AdminCaseProps {
    return { ...this._props };
  }

  // ==================== DOMAIN LOGIC ====================

  assign(adminId: AdminId, byAdminId: AdminId): void {
    this.ensureNotTerminal();
    const prevStatus = this._props.status;
    this._props.assignedToId = adminId;

    if (this._props.status === CaseStatus.OPEN) {
      this._props.status = CaseStatus.IN_PROGRESS;
      this.addStatusHistory(
        prevStatus,
        CaseStatus.IN_PROGRESS,
        byAdminId,
        `Assigned to ${adminId.toString()}`,
      );
    }
    this.touch();
  }

  addComment(
    content: string,
    authorId: string,
    authorName: string,
    isInternal: boolean = true,
    attachments?: string[],
  ): void {
    this.ensureNotTerminal();
    const comment = CaseComment.create({
      caseId: this.id,
      content,
      isInternal,
      authorId,
      authorName,
      attachments,
    });
    this._props.comments.push(comment);
    this.touch();
  }

  transitionStatus(newStatus: CaseStatus, byAdminId: AdminId, reason: string): void {
    this.ensureNotTerminal();
    this.validateTransition(this._props.status, newStatus);

    const prevStatus = this._props.status;
    this._props.status = newStatus;

    if (newStatus === CaseStatus.RESOLVED) {
      this._props.resolvedAt = new Date();
      this._props.resolutionNotes = reason;
    } else if (newStatus === CaseStatus.CLOSED) {
      this._props.closedAt = new Date();
    } else if (newStatus === CaseStatus.CANCELLED) {
      this._props.closedAt = new Date();
    }

    this.addStatusHistory(prevStatus, newStatus, byAdminId, reason);
    this.touch();

    const aggregateId = this.id.toString();
    this.addEvent(
      new CaseStatusChangedEvent(aggregateId, {
        previousStatus: prevStatus,
        newStatus,
        changedBy: byAdminId.toString(),
        reason,
      }),
    );
  }

  escalate(toAdminId: AdminId, byAdminId: AdminId, reason: string): void {
    this.ensureNotTerminal();
    const prevStatus = this._props.status;
    this._props.status = CaseStatus.ESCALATED;
    this._props.escalatedToId = toAdminId;
    this._props.escalatedAt = new Date();
    this._props.escalationReason = reason;
    this._props.assignedToId = toAdminId;

    this.addStatusHistory(prevStatus, CaseStatus.ESCALATED, byAdminId, reason);
    this.touch();
  }

  markSlaBreach(): void {
    if (this._props.slaBreach) return;
    this._props.slaBreach = true;
    this.touch();

    if (this._props.slaDeadline) {
      const aggregateId = this.id.toString();
      this.addEvent(
        new SlaBreachDetectedEvent(aggregateId, {
          caseNumber: this.caseNumber,
          slaDeadline: this._props.slaDeadline,
        }),
      );
    }
  }

  private addStatusHistory(
    prev: CaseStatus | null,
    next: CaseStatus,
    by: AdminId,
    reason: string,
  ): void {
    const history = CaseStatusHistory.create({
      caseId: this.id,
      previousStatus: prev,
      newStatus: next,
      changedById: by,
      reason,
    });
    this._props.statusHistory.push(history);
  }

  private ensureNotTerminal(): void {
    if (this._props.status === CaseStatus.CLOSED || this._props.status === CaseStatus.CANCELLED) {
      throw new InvalidStatusTransitionException(this._props.status, 'ANY');
    }
  }

  private validateTransition(from: CaseStatus, to: CaseStatus): void {
    // Basic state machine validation
    const allowed: Record<CaseStatus, CaseStatus[]> = {
      [CaseStatus.OPEN]: [
        CaseStatus.IN_PROGRESS,
        CaseStatus.ESCALATED,
        CaseStatus.CANCELLED,
        CaseStatus.RESOLVED,
      ],
      [CaseStatus.IN_PROGRESS]: [
        CaseStatus.RESOLVED,
        CaseStatus.ESCALATED,
        CaseStatus.PENDING_CUSTOMER,
        CaseStatus.PENDING_INTERNAL,
        CaseStatus.CANCELLED,
      ],
      [CaseStatus.ESCALATED]: [CaseStatus.IN_PROGRESS, CaseStatus.RESOLVED, CaseStatus.CANCELLED],
      [CaseStatus.PENDING_CUSTOMER]: [CaseStatus.IN_PROGRESS, CaseStatus.CANCELLED],
      [CaseStatus.PENDING_INTERNAL]: [CaseStatus.IN_PROGRESS, CaseStatus.CANCELLED],
      [CaseStatus.RESOLVED]: [CaseStatus.CLOSED, CaseStatus.IN_PROGRESS],
      [CaseStatus.CLOSED]: [],
      [CaseStatus.CANCELLED]: [],
    };

    if (!allowed[from].includes(to)) {
      throw new InvalidStatusTransitionException(from, to);
    }
  }

  private touch(): void {
    // handled by repo
  }

  toObject(): AdminCaseProps {
    return { ...this._props };
  }
}


