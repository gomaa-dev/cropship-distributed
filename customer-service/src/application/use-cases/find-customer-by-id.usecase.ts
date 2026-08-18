import { Injectable } from '@nestjs/common';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';
import { Customer } from '../../domain/aggregates/customer/customer.aggregate';

/**
 * Find Customer By ID Use Case
 * Retrieves a customer by its unique identifier
 */
@Injectable()
export class FindCustomerByIdUseCase {
  constructor(private readonly customerRepository: ICustomerRepository) {}

  /**
   * Executes find by ID operation
   * @param id - Customer ID
   * @returns Promise<Customer> - Found customer
   * @throws CustomerNotFoundException if customer not found
   */
  async execute(id: string): Promise<Customer> {
    const customer = await this.customerRepository.findById(
      CustomerId.fromString(id),
    );

    if (!customer) {
      throw new CustomerNotFoundException({ id });
    }

    return customer;
  }
}


