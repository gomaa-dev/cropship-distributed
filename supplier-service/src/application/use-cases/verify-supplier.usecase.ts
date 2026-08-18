import { Injectable } from '@nestjs/common';
import { ISupplierRepository } from '../../domain/contracts/supplier.repository.interface';
import { VerifySupplierCommand } from '../commands/verify-supplier.command';
import { SupplierNotFoundException } from '../../domain/exceptions/supplier.exceptions';

@Injectable()
export class VerifySupplierUseCase {
  constructor(private readonly supplierRepository: ISupplierRepository) {}

  async execute(command: VerifySupplierCommand): Promise<void> {
    const supplier = await this.supplierRepository.findById(command.supplierId);
    if (!supplier) {
      throw new SupplierNotFoundException(command.supplierId.value);
    }

    if (command.verified) {
      supplier.verify(command.notes);
    } else {
      supplier.revokeVerification(command.notes);
    }

    await this.supplierRepository.save(supplier);
  }
}


