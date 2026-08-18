import { Injectable } from '@nestjs/common';

import { CaseNotFoundException } from '../../../domain/exceptions/admin.exceptions';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { ICaseRepository } from '../../../domain/contracts/case.repository.interface';
import { CaseStatus } from '../../../domain/enums/case-status.enum';
import { CaseId } from '../../../domain/value-objects/case-id.vo';

export interface TransitionStatusCommand {
  caseId: string;
  newStatus: CaseStatus;
  byAdminId: string;
  reason: string;
}

@Injectable()
export class TransitionStatusUseCase {
  constructor(private readonly caseRepository: ICaseRepository) {}

  async execute(command: TransitionStatusCommand): Promise<void> {
    const adminCase = await this.caseRepository.findById(CaseId.fromString(command.caseId));
    if (!adminCase) {
      throw new CaseNotFoundException(command.caseId);
    }

    adminCase.transitionStatus(
      command.newStatus,
      AdminId.fromString(command.byAdminId),
      command.reason,
    );

    await this.caseRepository.save(adminCase);
  }
}




