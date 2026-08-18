import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

import { DepartmentNotFoundException } from '../../../domain/exceptions/admin.exceptions';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { ICaseRepository } from '../../../domain/contracts/case.repository.interface';
import { IDepartmentRepository } from '../../../domain/contracts/department.repository.interface';
import { CasePriority, CaseType } from '../../../domain/enums/case-status.enum';
import { AdminCase } from '../../../domain/aggregates/admin-case.aggregate';
import { DepartmentId } from '../../../domain/value-objects/department-id.vo';

export interface CreateCaseCommand {
  type: CaseType;
  priority: CasePriority;
  subjectType: string;
  subjectId: string;
  title: string;
  description: string;
  createdById: string;
  departmentId?: string;
}

@Injectable()
export class CreateCaseUseCase {
  constructor(
    private readonly caseRepository: ICaseRepository,
    private readonly departmentRepository: IDepartmentRepository,
  ) {}

  async execute(command: CreateCaseCommand): Promise<AdminCase> {
    let slaDeadline: Date | undefined;

    if (command.departmentId) {
      const department = await this.departmentRepository.findById(
        DepartmentId.fromString(command.departmentId),
      );
      if (!department) {
        throw new DepartmentNotFoundException(command.departmentId);
      }

      const priorityMultiplier = this.getPriorityMultiplier(command.priority);
      const timeoutMinutes = department.escalationTimeoutMinutes * priorityMultiplier;

      slaDeadline = new Date();
      slaDeadline.setMinutes(slaDeadline.getMinutes() + timeoutMinutes);
    }

    // Generate a temporary case number (Prisma will override if cuid() is default)
    // But since it's a unique field, we should provide one if we want it in the aggregate immediately
    const caseNumber = `CASE-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

    const adminCase = AdminCase.create({
      caseNumber,
      type: command.type,
      priority: command.priority,
      subjectType: command.subjectType,
      subjectId: command.subjectId,
      title: command.title,
      description: command.description,
      createdById: AdminId.fromString(command.createdById),
      departmentId: command.departmentId
        ? DepartmentId.fromString(command.departmentId)
        : undefined,
      slaDeadline,
    });

    await this.caseRepository.save(adminCase);

    return adminCase;
  }

  private getPriorityMultiplier(priority: CasePriority): number {
    switch (priority) {
      case CasePriority.LOW:
        return 2;
      case CasePriority.NORMAL:
        return 1;
      case CasePriority.HIGH:
        return 0.5;
      case CasePriority.URGENT:
        return 0.25;
      default:
        return 1;
    }
  }
}




