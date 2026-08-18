import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { Customer } from '../../domain/aggregates/customer/customer.aggregate';
import { CreateCustomerCommand } from '../commands/create-customer.command';

/**
 * Create Customer Use Case
 * Handles customer creation business logic
 * Follows Clean Architecture principles - framework agnostic
 */
@Injectable()
export class CreateCustomerUseCase {
  constructor(private readonly customerRepository: ICustomerRepository) {}

  async execute(command: CreateCustomerCommand, context?: TransactionContext): Promise<Customer> {
    // 1. Validation: Check if this User already has a Customer profile
    const existing = await this.customerRepository.findByUserId(UserId.fromString(command.userId));

    if (existing) {
      return existing;
    }

    // 2. Aggregate Creation: Pass the UserId VO as required by your factory
    const customer = Customer.create(UserId.fromString(command.userId), command.type);

    // 3. Persistence
    await this.customerRepository.save(customer, context);

    return customer;
  }
}


