import { Injectable } from '@nestjs/common';
import { ISupplierRepository } from '../../domain/contracts/supplier.repository.interface';
import { UpdateSupplierCommand } from '../commands/update-supplier.command';
import { SupplierNotFoundException, SupplierAuthorizationException } from '../../domain/exceptions/supplier.exceptions';

@Injectable()
export class UpdateSupplierUseCase {
  constructor(private readonly supplierRepository: ISupplierRepository) {}

  async execute(command: UpdateSupplierCommand): Promise<void> {
    const supplier = await this.supplierRepository.findById(command.supplierId);
    if (!supplier) {
      throw new SupplierNotFoundException(command.supplierId.value);
    }

    // Authorization: Must be owner OR admin
    if (!command.isAdmin && !supplier.userId.equals(command.currentUserId)) {
      throw new SupplierAuthorizationException({ supplierId: command.supplierId.value, userId: command.currentUserId.value });
    }

    supplier.updateProfile(command.data);

    await this.supplierRepository.save(supplier);
  }
}


