import { Injectable } from '@nestjs/common';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';
import { AddAddressCommand } from '../commands/add-address.command';
import { AddressDtoMapper, AddressResponseDto } from '../mappers/address-dto.mapper';

@Injectable()
export class AddAddressUseCase {
  constructor(private readonly customerRepository: ICustomerRepository) {}

  async execute(command: AddAddressCommand): Promise<AddressResponseDto> {
    const customer = await this.customerRepository.findById(
      CustomerId.fromString(command.customerId),
    );

    if (!customer) {
      throw new CustomerNotFoundException({ id: command.customerId });
    }

    const addressId = customer.addAddress({
      customerId: customer.id,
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

    if (command.isDefault) {
      customer.setDefaultAddress(addressId);
    }

    await this.customerRepository.save(customer);

    const address = customer.getAddressById(addressId);
    return AddressDtoMapper.toResponse(address!);
  }
}


