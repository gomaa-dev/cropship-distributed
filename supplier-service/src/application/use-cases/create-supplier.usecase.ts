import { Injectable } from '@nestjs/common';

import { SupplierType } from '@shared/domain/enums';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

import { SupplierDomainException, UnsupportedSupplierTypeException } from '../../domain/exceptions/supplier.exceptions';
import { Supplier } from '../../domain/aggregates/supplier.aggregate';
import { CreateSupplierCommand } from '../commands/create-supplier.command';
import { CreateFarmerUseCase } from './create-farmer.usecase';
import { CreateWholesalerUseCase } from './create-wholesaler.usecase';

@Injectable()
export class CreateSupplierUseCase {
  constructor(
    private readonly createFarmer: CreateFarmerUseCase,
    private readonly createWholesaler: CreateWholesalerUseCase,
  ) {}

  async execute(command: CreateSupplierCommand, context?: TransactionContext): Promise<Supplier> {
    // 🏛️ Staff Move: The switch acts as a Type Guard
    switch (command.type) {
      case SupplierType.FARMER:
        return this.createFarmer.execute(command, context);

      case SupplierType.WHOLESALER:
        return this.createWholesaler.execute(command, context);

      default: {
        // 🏛️ Exhaustive Check: Ensures all SupplierTypes are handled
        // eslint-disable-next-line sonarjs/no-unused-vars
        const _exhaustiveCheck: never = command;
        throw new UnsupportedSupplierTypeException((command as any).type);
      }
    }
  }
}

