import { CaseType, CasePriority, CaseStatus } from '@modules/admin/domain/enums/case-status.enum';

export interface CaseResponseDto {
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
  departmentName: string | null;
  assignedToId: string | null;
  assignedToName: string | null;
  escalatedToId: string | null;
  escalatedAt: Date | null;
  escalationReason: string | null;
  resolutionNotes: string | null;
  resolvedAt: Date | null;
  slaDeadline: Date | null;
  slaBreach: boolean;
  createdById: string;
  createdByName: string | null;
  createdAt: Date;
  updatedAt: Date;
  closedAt: Date | null;
  comments: Array<{
    id: string;
    content: string;
    isInternal: boolean;
    authorId: string;
    authorName: string;
    attachments: string[] | null;
    createdAt: Date;
  }>;
  statusHistory: Array<{
    id: string;
    previousStatus: CaseStatus | null;
    newStatus: CaseStatus;
    changedById: string;
    reason: string | null;
    createdAt: Date;
  }>;
}

export interface CaseListResponseDto {
  items: Array<Partial<CaseResponseDto>>;
  total: number;
  page: number;
  limit: number;
}
