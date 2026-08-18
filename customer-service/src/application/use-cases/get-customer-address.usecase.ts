import { Injectable } from '@nestjs/common';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import {
  AddressNotFoundException,
  CustomerNotFoundException,
} from '../../domain/exceptions/customer.exceptions';
import { CustomerAddressId } from '../../domain/aggregates/customer/value-objects/customer-address-id.vo';
import { AddressDtoMapper, AddressResponseDto } from '../mappers/address-dto.mapper';

@Injectable()
export class GetCustomerAddressUseCase {
  constructor(private readonly customerRepository: ICustomerRepository) {}

  async execute(customerId: string, addressId: string): Promise<AddressResponseDto> {
    const customer = await this.customerRepository.findById(CustomerId.fromString(customerId));

    if (!customer) {
      throw new CustomerNotFoundException({ id: customerId });
    }

    const address = customer.getAddressById(CustomerAddressId.fromString(addressId));

    if (!address) {
      throw new AddressNotFoundException({ id: addressId });
    }

    return AddressDtoMapper.toResponse(address);
  }
}


