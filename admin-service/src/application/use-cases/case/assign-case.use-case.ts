import { Injectable } from '@nestjs/common';

import {
  AdminNotFoundException,
  CaseNotFoundException,
} from '../../../domain/exceptions/admin.exceptions';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { IAdminRepository } from '../../../domain/contracts/admin.repository.interface';
import { ICaseRepository } from '../../../domain/contracts/case.repository.interface';
import { CaseId } from '../../../domain/value-objects/case-id.vo';

export interface AssignCaseCommand {
  caseId: string;
  assignToId: string;
  assignedById: string;
}

@Injectable()
export class AssignCaseUseCase {
  constructor(
    private readonly caseRepository: ICaseRepository,
    private readonly adminRepository: IAdminRepository,
  ) {}

  async execute(command: AssignCaseCommand): Promise<void> {
    const adminCase = await this.caseRepository.findById(CaseId.fromString(command.caseId));
    if (!adminCase) {
      throw new CaseNotFoundException(command.caseId);
    }

    const admin = await this.adminRepository.findById(AdminId.fromString(command.assignToId));
    if (!admin || !admin.isActive) {
      throw new AdminNotFoundException(command.assignToId);
    }

    adminCase.assign(
      AdminId.fromString(command.assignToId),
      AdminId.fromString(command.assignedById),
    );

    await this.caseRepository.save(adminCase);
  }
}




