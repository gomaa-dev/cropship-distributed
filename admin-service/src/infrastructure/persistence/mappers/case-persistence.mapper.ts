import { AdminCaseSchema } from 'generated/zod';
import { CasePriority, CaseStatus, CaseType } from '@shared/domain/enums';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { AdminCase, AdminCaseProps } from '../../../domain/aggregates/admin-case.aggregate';
import { CaseComment } from '../../../domain/aggregates/case-comment.entity';
import { CaseStatusHistory } from '../../../domain/aggregates/case-status-history.entity';
import { CaseId } from '../../../domain/value-objects/case-id.vo';
import { CommentId } from '../../../domain/value-objects/comment-id.vo';
import { DepartmentId } from '../../../domain/value-objects/department-id.vo';
import { StatusHistoryId } from '../../../domain/value-objects/status-history-id.vo';

export interface CasePersistenceProps {
  id: string;
  caseNumber: string;
  type: CaseType;
  priority: CasePriority;
  status: CaseStatus;
  subjectType: string;
  subjectId: string;
  title: string;
  description: string;
  departmentId: string | null;
  assignedToId: string | null;
  escalatedToId: string | null;
  escalatedAt: Date | null;
  escalationReason: string | null;
  resolutionNotes: string | null;
  resolvedAt: Date | null;
  slaDeadline: Date | null;
  slaBreach: boolean;
  createdById: string;
  closedAt: Date | null;
  version: number;
  comments: any[];
  statusHistory: any[];
}

export class CasePersistenceMapper {
  static toDomain(raw: any): AdminCase {
    const validated = AdminCaseSchema.parse(raw);

    const props: AdminCaseProps = {
      id: CaseId.fromString(validated.id),
      caseNumber: validated.caseNumber,
      type: validated.type as CaseType,
      priority: validated.priority as CasePriority,
      status: validated.status as CaseStatus,
      subjectType: validated.subjectType,
      subjectId: validated.subjectId,
      title: validated.title,
      description: validated.description,
      departmentId: validated.departmentId ? DepartmentId.fromString(validated.departmentId) : null,
      assignedToId: validated.assignedToId ? AdminId.fromString(validated.assignedToId) : null,
      escalatedToId: validated.escalatedToId ? AdminId.fromString(validated.escalatedToId) : null,
      escalatedAt: validated.escalatedAt,
      escalationReason: validated.escalationReason,
      resolutionNotes: validated.resolutionNotes,
      resolvedAt: validated.resolvedAt,
      slaDeadline: validated.slaDeadline,
      slaBreach: validated.slaBreach,
      createdById: AdminId.fromString(validated.createdById),
      closedAt: validated.closedAt,
      version: validated.version,
      comments: (raw.comments || []).map((c: any) =>
        CaseComment.rehydrate({
          id: CommentId.fromString(c.id),
          caseId: CaseId.fromString(c.caseId),
          content: c.content,
          isInternal: c.isInternal,
          attachments: c.attachments as string[],
          authorId: c.authorId,
          authorName: c.authorName,
          createdAt: c.createdAt,
        }),
      ),
      statusHistory: (raw.statusHistory || []).map((h: any) =>
        CaseStatusHistory.rehydrate({
          id: StatusHistoryId.fromString(h.id),
          caseId: CaseId.fromString(h.caseId),
          previousStatus: h.previousStatus as CaseStatus | null,
          newStatus: h.newStatus as CaseStatus,
          changedById: AdminId.fromString(h.changedBy),
          reason: h.reason,
          createdAt: h.createdAt,
        }),
      ),
    };

    return AdminCase.rehydrate(props);
  }

  static toPersistence(adminCase: AdminCase): CasePersistenceProps {
    return {
      id: adminCase.id.toString(),
      caseNumber: adminCase.caseNumber,
      type: adminCase.type,
      priority: adminCase.priority,
      status: adminCase.status,
      subjectType: adminCase.subjectType,
      subjectId: adminCase.subjectId,
      title: adminCase.title,
      description: adminCase.description,
      departmentId: adminCase.departmentId ? adminCase.departmentId.toString() : null,
      assignedToId: adminCase.assignedToId ? adminCase.assignedToId.toString() : null,
      escalatedToId: adminCase.escalatedToId ? adminCase.escalatedToId.toString() : null,
      escalatedAt: adminCase.escalatedAt,
      escalationReason: adminCase.escalationReason,
      resolutionNotes: adminCase.resolutionNotes,
      resolvedAt: adminCase.resolvedAt,
      slaDeadline: adminCase.slaDeadline,
      slaBreach: adminCase.slaBreach,
      createdById: adminCase.createdById.toString(),
      closedAt: adminCase.closedAt,
      version: adminCase.version,
      comments: adminCase.comments.map((c) => ({
        id: c.id.toString(),
        caseId: c.caseId.toString(),
        content: c.content,
        isInternal: c.isInternal,
        attachments: c.attachments,
        authorId: c.authorId,
        authorName: c.authorName,
        createdAt: c.createdAt,
      })),
      statusHistory: adminCase.statusHistory.map((h) => ({
        id: h.id.toString(),
        caseId: h.caseId.toString(),
        previousStatus: h.previousStatus,
        newStatus: h.newStatus,
        changedBy: h.changedById.toString(),
        reason: h.reason,
        createdAt: h.createdAt,
      })),
    };
  }
}
