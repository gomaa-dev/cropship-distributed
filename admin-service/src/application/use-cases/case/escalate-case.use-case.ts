import { Injectable } from '@nestjs/common';

import { IAdminRepository } from '../../../domain/contracts/admin.repository.interface';
import {
  AdminNotFoundException,
  CaseNotFoundException,
} from '../../../domain/exceptions/admin.exceptions';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { ICaseRepository } from '../../../domain/contracts/case.repository.interface';
import { CaseId } from '../../../domain/value-objects/case-id.vo';

export interface EscalateCaseCommand {
  caseId: string;
  escalateToId: string;
  byAdminId: string;
  reason: string;
}

@Injectable()
export class EscalateCaseUseCase {
  constructor(
    private readonly caseRepository: ICaseRepository,
    private readonly adminRepository: IAdminRepository,
  ) {}

  async execute(command: EscalateCaseCommand): Promise<void> {
    const adminCase = await this.caseRepository.findById(CaseId.fromString(command.caseId));
    if (!adminCase) {
      throw new CaseNotFoundException(command.caseId);
    }
    const escalateTo = await this.adminRepository.findById(
      AdminId.fromString(command.escalateToId),
    );
    if (!escalateTo || !escalateTo.isActive) throw new AdminNotFoundException(command.escalateToId);

    adminCase.escalate(escalateTo.id, AdminId.fromString(command.byAdminId), command.reason);

    await this.caseRepository.save(adminCase);
  }
}




