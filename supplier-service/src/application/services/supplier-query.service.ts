import { Injectable } from '@nestjs/common';
import { ISupplierRepository } from '../../domain/contracts/supplier.repository.interface';
import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';
import { SupplierDtoMapper } from '../mappers/supplier-dto.mapper';
import { SupplierResponseDto } from '@shared/dtos/supplier/responses/supplier.response.dto';
import { ISupplierReadRepository, SupplierSearchCriteria } from '../queries/supplier.queries';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { SupplierNotFoundException } from '../../domain/exceptions/supplier.exceptions';

@Injectable()
export class SupplierQueryService {
  constructor(
    private readonly supplierRepository: ISupplierRepository,
    private readonly supplierReadRepository: ISupplierReadRepository,
  ) {}

  async getById(id: string): Promise<SupplierResponseDto> {
    const supplier = await this.supplierRepository.findById(SupplierId.fromString(id));
    if (!supplier) {
      throw new SupplierNotFoundException(id);
    }

    return SupplierDtoMapper.toResponse(supplier);
  }

  async search(criteria: SupplierSearchCriteria): Promise<ListResult<SupplierResponseDto>> {
    return this.supplierReadRepository.search(criteria);
  }
}


