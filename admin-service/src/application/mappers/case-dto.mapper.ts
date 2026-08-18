import { AdminCase } from '../../domain/aggregates/admin-case.aggregate';
import { CaseResponseDto } from '../../application/dtos/responses/case.dto';

export class CaseDtoMapper {
  static toResponse(adminCase: any): CaseResponseDto {
    const data = adminCase instanceof AdminCase ? adminCase.toObject() : adminCase;

    return {
      id: data.id.toString(),
      caseNumber: data.caseNumber,
      type: data.type,
      priority: data.priority,
      status: data.status,
      subjectType: data.subjectType,
      subjectId: data.subjectId,
      title: data.title,
      description: data.description,
      departmentId: data.departmentId?.toString() || null,
      departmentName: data.department?.name || null,
      assignedToId: data.assignedToId?.toString() || null,
      assignedToName: data.assignedTo?.displayName || null,
      escalatedToId: data.escalatedToId?.toString() || null,
      escalatedAt: data.escalatedAt,
      escalationReason: data.escalationReason,
      resolutionNotes: data.resolutionNotes,
      resolvedAt: data.resolvedAt,
      slaDeadline: data.slaDeadline,
      slaBreach: data.slaBreach,
      createdById: data.createdById.toString(),
      createdByName: data.createdBy?.displayName || null,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      closedAt: data.closedAt,
      comments: (data.comments || []).map((c: any) => ({
        id: c.id.toString(),
        content: c.content,
        isInternal: c.isInternal,
        authorId: c.authorId,
        authorName: c.authorName,
        attachments: c.attachments,
        createdAt: c.createdAt
      })),
      statusHistory: (data.statusHistory || []).map((h: any) => ({
        id: h.id.toString(),
        previousStatus: h.previousStatus,
        newStatus: h.newStatus,
        changedById: h.changedById?.toString() || h.changedBy,
        reason: h.reason,
        createdAt: h.createdAt
      }))
    };
  }
}


