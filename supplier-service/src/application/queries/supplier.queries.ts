import { SupplierType } from '@shared/domain/enums';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { SupplierResponseDto } from '@shared/dtos/supplier/responses/supplier.response.dto';

export interface SupplierSearchCriteria {
  type?: SupplierType;
  isVerified?: boolean;
  query?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export abstract class ISupplierReadRepository {
  abstract search(criteria: SupplierSearchCriteria): Promise<ListResult<SupplierResponseDto>>;
  abstract count(criteria: Partial<SupplierSearchCriteria>): Promise<number>;
}

