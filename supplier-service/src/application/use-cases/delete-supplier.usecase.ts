import { Injectable } from '@nestjs/common';
import { ISupplierRepository } from '../../domain/contracts/supplier.repository.interface';
import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { SupplierNotFoundException, SupplierAuthorizationException } from '../../domain/exceptions/supplier.exceptions';

@Injectable()
export class DeleteSupplierUseCase {
  constructor(private readonly supplierRepository: ISupplierRepository) {}

  async execute(id: string, currentUserId: string, isAdmin: boolean): Promise<void> {
    const supplier = await this.supplierRepository.findById(SupplierId.fromString(id));
    if (!supplier) {
      throw new SupplierNotFoundException(id);
    }

    if (!isAdmin && !supplier.userId.equals(UserId.fromString(currentUserId))) {
      throw new SupplierAuthorizationException({ supplierId: id, userId: currentUserId });
    }

    supplier.softDelete();
    await this.supplierRepository.save(supplier);
  }
}


