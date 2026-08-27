import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateCaseUseCase } from '../../application/use-cases/case/create-case.use-case';
import { AssignCaseUseCase } from '../../application/use-cases/case/assign-case.use-case';
import { TransitionStatusUseCase } from '../../application/use-cases/case/transition-status.use-case';
import { AddCommentUseCase } from '../../application/use-cases/case/add-comment.use-case';
import { ResolveCaseUseCase } from '../../application/use-cases/case/resolve-case.use-case';
import { CaseQueryService } from '../../application/queries/case-query.service';
import { CaseListQueryDto } from '@shared/dtos/admin/requests/case-list.query.dto';
import { CreateCaseDto, AssignCaseDto } from '@shared/dtos/admin/requests/case.dto';
import { TransitionStatusDto, AddCommentDto, ResolveCaseDto } from '@shared/dtos/admin/requests/case-workflow.dto';
import { EscalateCaseDto } from '@shared/dtos/admin/requests/escalate-case.dto';
import { CaseDtoMapper } from '../../application/mappers/case-dto.mapper';
import { CasePriority } from '@shared/domain/enums';
import { EscalateCaseUseCase } from '../../application/use-cases/case/escalate-case.use-case';

export interface CaseActorPayload {
  currentUserId?: string;
  authorName?: string;
}

export interface CaseIdPayload {
  id: string;
  currentUserId?: string;
  authorName?: string;
}

@Controller()
export class CaseGrpcController {
  constructor(
    private readonly createCaseUseCase: CreateCaseUseCase,
    private readonly assignCaseUseCase: AssignCaseUseCase,
    private readonly transitionStatusUseCase: TransitionStatusUseCase,
    private readonly addCommentUseCase: AddCommentUseCase,
    private readonly resolveCaseUseCase: ResolveCaseUseCase,
    private readonly escalateCaseUseCase: EscalateCaseUseCase,
    private readonly caseQueryService: CaseQueryService,
  ) {}

  @GrpcMethod('AdminService', 'CaseCreate')
  async create(data: CreateCaseDto & CaseActorPayload) {
    const currentUserId = data.currentUserId || 'system';
    const adminCase = await this.createCaseUseCase.execute({
      ...data,
      priority: data.priority || CasePriority.NORMAL,
      createdById: currentUserId,
    });
    return CaseDtoMapper.toResponse(adminCase);
  }

  @GrpcMethod('AdminService', 'CaseList')
  async list(data: CaseListQueryDto) {
    return this.caseQueryService.search({
      status: data?.status,
      type: data?.type,
      assignedToId: data?.assignedToId,
      departmentId: data?.departmentId,
      query: data?.query,
      page: data?.page,
      limit: data?.limit,
    });
  }

  @GrpcMethod('AdminService', 'CaseGetById')
  async getById(data: { id: string }) {
    return this.caseQueryService.getById(data.id);
  }

  @GrpcMethod('AdminService', 'CaseAssign')
  async assign(data: AssignCaseDto & CaseIdPayload) {
    const currentUserId = data.currentUserId || 'system';
    await this.assignCaseUseCase.execute({
      caseId: data.id,
      assignToId: data.assignToId,
      assignedById: currentUserId,
    });
    return { message: 'Case assigned' };
  }

  @GrpcMethod('AdminService', 'CaseTransitionStatus')
  async transitionStatus(data: TransitionStatusDto & CaseIdPayload) {
    const currentUserId = data.currentUserId || 'system';
    await this.transitionStatusUseCase.execute({
      caseId: data.id,
      newStatus: data.newStatus,
      byAdminId: currentUserId,
      reason: data.reason,
    });
    return { message: 'Status updated' };
  }

  @GrpcMethod('AdminService', 'CaseAddComment')
  async addComment(data: AddCommentDto & CaseIdPayload) {
    const currentUserId = data.currentUserId || 'system';
    await this.addCommentUseCase.execute({
      caseId: data.id,
      content: data.content,
      authorId: currentUserId,
      authorName: data.authorName || 'Admin',
      isInternal: data.isInternal,
      attachments: data.attachments,
    });
    return { message: 'Comment added' };
  }

  @GrpcMethod('AdminService', 'CaseResolve')
  async resolve(data: ResolveCaseDto & CaseIdPayload) {
    const currentUserId = data.currentUserId || 'system';
    await this.resolveCaseUseCase.execute({
      caseId: data.id,
      byAdminId: currentUserId,
      resolutionNotes: data.resolutionNotes,
    });
    return { message: 'Case resolved' };
  }

  @GrpcMethod('AdminService', 'CaseEscalate')
  async escalate(data: EscalateCaseDto & CaseIdPayload) {
    const currentUserId = data.currentUserId || 'system';
    await this.escalateCaseUseCase.execute({
      caseId: data.id,
      escalateToId: data.escalateToId,
      byAdminId: currentUserId,
      reason: data.reason,
    });
    return { message: 'Case escalated' };
  }
}
