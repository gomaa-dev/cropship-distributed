import { Injectable } from '@nestjs/common';

import { UserId } from '@user/domain/value-objects/user-id.vo';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

import { ISupplierRepository } from '../../domain/contracts/supplier.repository.interface';
import { WholesalerAlreadyExistsException } from '../../domain/exceptions/supplier.exceptions';
import { Wholesaler } from '../../domain/aggregates/wholesaler.entity';
import { CreateWholesalerCommand } from '../commands/create-wholesaler.command';

@Injectable()
export class CreateWholesalerUseCase {
  constructor(private readonly supplierRepository: ISupplierRepository) {}

  async execute(command: CreateWholesalerCommand, context?: TransactionContext): Promise<Wholesaler> {
    const existing = await this.supplierRepository.findByUserId(UserId.fromString(command.userId));
    if (existing) {
      throw new WholesalerAlreadyExistsException();
    }

    const wholesaler = Wholesaler.create(command);
    await this.supplierRepository.save(wholesaler, context);

    return wholesaler;
  }
}


