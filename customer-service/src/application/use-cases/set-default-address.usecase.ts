import { Injectable } from '@nestjs/common';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';
import { CustomerAddressId } from '../../domain/aggregates/customer/value-objects/customer-address-id.vo';
import { SetDefaultAddressCommand } from '../commands/set-default-address.command';
import { AddressDtoMapper, AddressResponseDto } from '../mappers/address-dto.mapper';

@Injectable()
export class SetDefaultAddressUseCase {
  constructor(private readonly customerRepository: ICustomerRepository) {}

  async execute(command: SetDefaultAddressCommand): Promise<AddressResponseDto> {
    const customer = await this.customerRepository.findById(
      CustomerId.fromString(command.customerId),
    );

    if (!customer) {
      throw new CustomerNotFoundException({ id: command.customerId });
    }

    const addressId = CustomerAddressId.fromString(command.addressId);
    customer.setDefaultAddress(addressId);

    await this.customerRepository.save(customer);

    const address = customer.getAddressById(addressId);
    return AddressDtoMapper.toResponse(address!);
  }
}


