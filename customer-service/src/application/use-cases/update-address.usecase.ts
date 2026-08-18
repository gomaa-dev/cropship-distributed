import { Injectable } from '@nestjs/common';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';
import { CustomerAddressId } from '../../domain/aggregates/customer/value-objects/customer-address-id.vo';
import { UpdateAddressCommand } from '../commands/update-address.command';
import { AddressDtoMapper, AddressResponseDto } from '../mappers/address-dto.mapper';

@Injectable()
export class UpdateAddressUseCase {
  constructor(private readonly customerRepository: ICustomerRepository) {}

  async execute(command: UpdateAddressCommand): Promise<AddressResponseDto> {
    const customer = await this.customerRepository.findById(
      CustomerId.fromString(command.customerId),
    );

    if (!customer) {
      throw new CustomerNotFoundException({ id: command.customerId });
    }

    const addressId = CustomerAddressId.fromString(command.addressId);
    customer.updateAddress(addressId, {
      type: command.type,
      label: command.label,
      street: command.street,
      buildingNo: command.buildingNo,
      floor: command.floor,
      landmark: command.landmark,
      notes: command.notes,
      city: command.city,
      state: command.state,
      country: command.country,
      postalCode: command.postalCode,
      latitude: command.latitude,
      longitude: command.longitude,
    });

    await this.customerRepository.save(customer);

    const address = customer.getAddressById(addressId);
    return AddressDtoMapper.toResponse(address!);
  }
}


