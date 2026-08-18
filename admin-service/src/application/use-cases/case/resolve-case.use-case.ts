import { Injectable } from '@nestjs/common';

import { CaseNotFoundException } from '../../../domain/exceptions/admin.exceptions';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { ICaseRepository } from '../../../domain/contracts/case.repository.interface';
import { CaseStatus } from '../../../domain/enums/case-status.enum';
import { CaseId } from '../../../domain/value-objects/case-id.vo';

export interface ResolveCaseCommand {
  caseId: string;
  byAdminId: string;
  resolutionNotes: string;
}

@Injectable()
export class ResolveCaseUseCase {
  constructor(private readonly caseRepository: ICaseRepository) {}

  async execute(command: ResolveCaseCommand): Promise<void> {
    const adminCase = await this.caseRepository.findById(CaseId.fromString(command.caseId));
    if (!adminCase) {
      throw new CaseNotFoundException(command.caseId);
    }

    adminCase.transitionStatus(
      CaseStatus.RESOLVED,
      AdminId.fromString(command.byAdminId),
      command.resolutionNotes,
    );

    await this.caseRepository.save(adminCase);
  }
}




