import { CaseResponseDto, CaseListResponseDto } from '../../api/dtos/responses/case.dto';
import { CaseSearchCriteria } from '../../application/queries/case-query.service';

export abstract class ICaseReadRepository {
  abstract findByAssigneeId(
    adminId: string,
    page?: number,
    limit?: number,
  ): Promise<CaseListResponseDto>;
  abstract findActiveByAssigneeIds(ids: string[]): Promise<CaseResponseDto[]>;
  abstract getById(id: string): Promise<CaseResponseDto | null>;
  abstract search(criteria: CaseSearchCriteria): Promise<CaseListResponseDto>;
}




