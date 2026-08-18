import { Injectable } from '@nestjs/common';

import { UserId } from '@user/domain/value-objects/user-id.vo';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

import { ISupplierRepository } from '../../domain/contracts/supplier.repository.interface';
import { FarmerAlreadyExistsException } from '../../domain/exceptions/supplier.exceptions';
import { Farmer } from '../../domain/aggregates/farmer.entity';
import { CreateFarmerCommand } from '../commands/create-farmer.command';

@Injectable()
export class CreateFarmerUseCase {
  constructor(private readonly supplierRepository: ISupplierRepository) {}

  async execute(command: CreateFarmerCommand, context?: TransactionContext): Promise<Farmer> {
    // 1. Check for existing supplier profile for this user
    const existing = await this.supplierRepository.findByUserId(UserId.fromString(command.userId));
    if (existing) {
      throw new FarmerAlreadyExistsException();
    }

    // 2. Create Farmer aggregate
    const farmer = Farmer.create(command);

    // 3. Persist
    await this.supplierRepository.save(farmer, context);

    return farmer;
  }
}


