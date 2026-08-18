import { Injectable, Inject } from '@nestjs/common';
import { ISupplierReadRepository } from '../../domain/contracts/supplier-read.repository.interface';
import { SUPPLIER_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';

@Injectable()
export class SupplierQueryService {
  constructor(
    @Inject(SUPPLIER_READ_REPO_TOKEN)
    private readonly readRepo: ISupplierReadRepository,
  ) {}

  async getSupplier(id: string) {
    return this.readRepo.findById(id);
  }

  async listSuppliers(params?: { limit?: number; offset?: number }) {
    return this.readRepo.listSuppliers(params);
  }
}

