import { Injectable } from '@nestjs/common';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';
import { CustomerAddressId } from '../../domain/aggregates/customer/value-objects/customer-address-id.vo';
import { RemoveAddressCommand } from '../commands/remove-address.command';

@Injectable()
export class RemoveAddressUseCase {
  constructor(private readonly customerRepository: ICustomerRepository) {}

  async execute(command: RemoveAddressCommand): Promise<void> {
    const customer = await this.customerRepository.findById(
      CustomerId.fromString(command.customerId),
    );

    if (!customer) {
      throw new CustomerNotFoundException({ id: command.customerId });
    }

    customer.removeAddress(CustomerAddressId.fromString(command.addressId));

    await this.customerRepository.save(customer);
  }
}


