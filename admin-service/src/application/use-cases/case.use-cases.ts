import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ICaseRepository } from '../../domain/contracts/case.repository.interface';
import { CASE_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { AdminCase } from '../../domain/aggregates/admin-case.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreateCaseUseCase {
  constructor(
    @Inject(CASE_REPO_TOKEN) private readonly caseRepo: ICaseRepository,
  ) {}

  async execute(dto: {
    type: string;
    priority?: string;
    subjectType: string;
    subjectId: string;
    title: string;
    description: string;
    departmentId?: string;
    createdById: string;
  }) {
    const adminCase = new AdminCase({
      id: uuidv4(),
      caseNumber: `CASE-${Date.now().toString().slice(-6)}`,
      type: dto.type,
      priority: dto.priority || 'MEDIUM',
      status: 'OPEN',
      subjectType: dto.subjectType,
      subjectId: dto.subjectId,
      title: dto.title,
      description: dto.description,
      departmentId: dto.departmentId || 'GENERAL',
      createdById: dto.createdById,
      createdAt: new Date(),
      updatedAt: new Date(),
      comments: [],
      statusHistory: [],
    });
    await this.caseRepo.save(adminCase);
    return adminCase;
  }
}

@Injectable()
export class AssignCaseUseCase {
  constructor(
    @Inject(CASE_REPO_TOKEN) private readonly caseRepo: ICaseRepository,
  ) {}

  async execute(dto: { caseId: string; adminId: string }) {
    const adminCase = await this.caseRepo.findById(dto.caseId);
    if (!adminCase) throw new NotFoundException('Case not found');
    adminCase.assignedToId = dto.adminId;
    adminCase.status = 'IN_PROGRESS';
    adminCase.assign();
    await this.caseRepo.save(adminCase);
    return adminCase;
  }
}

@Injectable()
export class EscalateCaseUseCase {
  constructor(
    @Inject(CASE_REPO_TOKEN) private readonly caseRepo: ICaseRepository,
  ) {}

  async execute(dto: { caseId: string; escalatedToId: string; reason: string }) {
    const adminCase = await this.caseRepo.findById(dto.caseId);
    if (!adminCase) throw new NotFoundException('Case not found');
    adminCase.escalatedToId = dto.escalatedToId;
    adminCase.escalationReason = dto.reason;
    adminCase.escalatedAt = new Date();
    adminCase.status = 'ESCALATED';
    adminCase.escalate();
    await this.caseRepo.save(adminCase);
    return adminCase;
  }
}

@Injectable()
export class ResolveCaseUseCase {
  constructor(
    @Inject(CASE_REPO_TOKEN) private readonly caseRepo: ICaseRepository,
  ) {}

  async execute(dto: { caseId: string; resolutionNotes: string }) {
    const adminCase = await this.caseRepo.findById(dto.caseId);
    if (!adminCase) throw new NotFoundException('Case not found');
    adminCase.resolutionNotes = dto.resolutionNotes;
    adminCase.resolvedAt = new Date();
    adminCase.status = 'RESOLVED';
    adminCase.resolve();
    await this.caseRepo.save(adminCase);
    return adminCase;
  }
}

@Injectable()
export class TransitionStatusUseCase {
  constructor(
    @Inject(CASE_REPO_TOKEN) private readonly caseRepo: ICaseRepository,
  ) {}

  async execute(dto: { caseId: string; newStatus: string }) {
    const adminCase = await this.caseRepo.findById(dto.caseId);
    if (!adminCase) throw new NotFoundException('Case not found');
    adminCase.status = dto.newStatus;
    (adminCase as any).updatedAt = new Date();
    await this.caseRepo.save(adminCase);
    return adminCase;
  }
}

@Injectable()
export class AddCommentUseCase {
  constructor(
    @Inject(CASE_REPO_TOKEN) private readonly caseRepo: ICaseRepository,
  ) {}

  async execute(dto: { caseId: string; authorId: string; content: string; isInternal?: boolean }) {
    const adminCase = await this.caseRepo.findById(dto.caseId);
    if (!adminCase) throw new NotFoundException('Case not found');
    adminCase.comments = adminCase.comments || [];
    adminCase.comments.push({
      id: uuidv4(),
      caseId: dto.caseId,
      authorId: dto.authorId,
      content: dto.content,
      isInternal: dto.isInternal ?? true,
      createdAt: new Date(),
    } as any);
    adminCase.addComment();
    await this.caseRepo.save(adminCase);
    return adminCase;
  }
}

@Injectable()
export class RecordActionUseCase {
  constructor(
    @Inject(CASE_REPO_TOKEN) private readonly caseRepo: ICaseRepository,
  ) {}

  async execute(dto: { caseId: string; actionType: string; performedBy: string; notes?: string }) {
    const adminCase = await this.caseRepo.findById(dto.caseId);
    if (!adminCase) throw new NotFoundException('Case not found');
    (adminCase as any).updatedAt = new Date();
    await this.caseRepo.save(adminCase);
    return adminCase;
  }
}




