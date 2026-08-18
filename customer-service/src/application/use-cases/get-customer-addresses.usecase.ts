import { Injectable } from '@nestjs/common';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { AddressType } from '@shared/domain/enums';

import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';
import { AddressDtoMapper, AddressResponseDto } from '../mappers/address-dto.mapper';

@Injectable()
export class GetCustomerAddressesUseCase {
  constructor(private readonly customerRepository: ICustomerRepository) {}

  async execute(
    customerId: string,
    filters?: { type?: AddressType; isDefault?: boolean },
  ): Promise<AddressResponseDto[]> {
    const customer = await this.customerRepository.findById(CustomerId.fromString(customerId));

    if (!customer) {
      throw new CustomerNotFoundException({ id: customerId });
    }

    let addresses = [...customer.addresses];

    if (filters?.type) {
      addresses = addresses.filter((a) => a.type === filters.type);
    }

    if (filters?.isDefault !== undefined) {
      addresses = addresses.filter((a) => a.isDefault === filters.isDefault);
    }

    return AddressDtoMapper.toResponseMany(addresses);
  }
}


