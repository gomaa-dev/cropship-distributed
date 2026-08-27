import { Injectable } from '@nestjs/common';

import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';

import {
  CreateSupplierRequest,
  ISupplierApi,
  VerifySupplierRequest,
} from '@shared/contracts/supplier/api/supplier-api.interface';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';
import { CreateSupplierUseCase } from '../use-cases/create-supplier.usecase';
import { DeleteSupplierUseCase } from '../use-cases/delete-supplier.usecase';
import { VerifySupplierUseCase } from '../use-cases/verify-supplier.usecase';

@Injectable()
export class SupplierApi implements ISupplierApi {
  constructor(
    private readonly verifySupplierUseCase: VerifySupplierUseCase,
    private readonly deleteSupplierUseCase: DeleteSupplierUseCase,
    private readonly createSupplierUseCase: CreateSupplierUseCase,
  ) {}

  async createProfile(
    request: CreateSupplierRequest,
    context?: TransactionContext,
  ): Promise<void> {
    await this.createSupplierUseCase.execute({
      userId: request.userId,
      type: request.type as any,
      businessName: request.businessName,
    }, context);
  }

  async verifySupplier(request: VerifySupplierRequest): Promise<void> {
    await this.verifySupplierUseCase.execute({
      supplierId: SupplierId.fromString(request.supplierId),
      verified: request.verified,
      notes: request.notes ?? '',
    });
  }

  async deleteSupplier(supplierId: string, actorId: string, isAdmin: boolean): Promise<void> {
    await this.deleteSupplierUseCase.execute(supplierId, actorId, isAdmin);
  }
}

