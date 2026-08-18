import { Inject, Injectable } from '@nestjs/common';
import { CaseResponseDto, CaseListResponseDto } from '../../application/dtos/responses/case.dto';
import { CaseStatus, CaseType } from '@shared/domain/enums';
import { ICaseReadRepository } from '../../domain/contracts/case-read-repository.interface';

export interface CaseSearchCriteria {
  status?: CaseStatus;
  type?: CaseType;
  assignedToId?: string;
  departmentId?: string;
  query?: string;
  page?: number;
  limit?: number;
}

@Injectable()
export class CaseQueryService {
  constructor(
    @Inject(ICaseReadRepository)
    private readonly caseReadRepo: ICaseReadRepository,
  ) {}

  async getById(id: string): Promise<CaseResponseDto> {
    const adminCase = await this.caseReadRepo.getById(id);

    if (!adminCase) {
      throw new Error(`Case with ID ${id} not found`);
    }

    return adminCase;
  }

  async search(criteria: CaseSearchCriteria): Promise<CaseListResponseDto> {
    return this.caseReadRepo.search(criteria);
  }
}


