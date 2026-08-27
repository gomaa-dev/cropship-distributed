import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AddAddressUseCase } from '../../application/use-cases/add-address.usecase';
import { GetCustomerAddressUseCase } from '../../application/use-cases/get-customer-address.usecase';
import { GetCustomerAddressesUseCase } from '../../application/use-cases/get-customer-addresses.usecase';
import { RemoveAddressUseCase } from '../../application/use-cases/remove-address.usecase';
import { SetDefaultAddressUseCase } from '../../application/use-cases/set-default-address.usecase';
import { UpdateAddressUseCase } from '../../application/use-cases/update-address.usecase';
import { CreateAddressDto, UpdateAddressDto } from '@shared/dtos/customer/customer-address.dto';

export interface CustomerAddressQueryPayload {
  customerId: string;
  type?: any;
  isDefault?: boolean | string;
}

export interface CustomerAddressTargetPayload {
  customerId: string;
  addressId: string;
}

@Controller()
export class CustomerAddressGrpcController {
  constructor(
    private readonly addAddressUseCase: AddAddressUseCase,
    private readonly updateAddressUseCase: UpdateAddressUseCase,
    private readonly removeAddressUseCase: RemoveAddressUseCase,
    private readonly setDefaultAddressUseCase: SetDefaultAddressUseCase,
    private readonly getCustomerAddressesUseCase: GetCustomerAddressesUseCase,
    private readonly getCustomerAddressUseCase: GetCustomerAddressUseCase,
  ) {}

  @GrpcMethod('CustomerService', 'CustomerAddressAddAddress')
  async addAddress(data: CreateAddressDto & { customerId: string }) {
    return this.addAddressUseCase.execute({
      customerId: data.customerId,
      label: data.label,
      street: data.street,
      city: data.city,
      state: data.state,
      postalCode: data.postalCode,
      country: data.country,
      type: data.type,
      isDefault: data.isDefault,
      notes: data.notes,
    } as any);
  }

  @GrpcMethod('CustomerService', 'CustomerAddressGetAddresses')
  async getAddresses(data: CustomerAddressQueryPayload) {
    return this.getCustomerAddressesUseCase.execute(data.customerId, {
      type: data.type,
      isDefault: data.isDefault === true || data.isDefault === 'true' ? true : data.isDefault === false || data.isDefault === 'false' ? false : undefined,
    });
  }

  @GrpcMethod('CustomerService', 'CustomerAddressGetAddress')
  async getAddress(data: CustomerAddressTargetPayload) {
    return this.getCustomerAddressUseCase.execute(data.customerId, data.addressId);
  }

  @GrpcMethod('CustomerService', 'CustomerAddressUpdateAddress')
  async updateAddress(data: UpdateAddressDto & CustomerAddressTargetPayload) {
    return this.updateAddressUseCase.execute({
      customerId: data.customerId,
      addressId: data.addressId,
      label: data.label,
      street: data.street,
      city: data.city,
      state: data.state,
      postalCode: data.postalCode,
      country: data.country,
      type: data.type,
      isDefault: data.isDefault,
      notes: data.notes,
    } as any);
  }

  @GrpcMethod('CustomerService', 'CustomerAddressRemoveAddress')
  async removeAddress(data: CustomerAddressTargetPayload) {
    await this.removeAddressUseCase.execute({
      customerId: data.customerId,
      addressId: data.addressId,
    });
  }

  @GrpcMethod('CustomerService', 'CustomerAddressSetDefaultAddress')
  async setDefaultAddress(data: CustomerAddressTargetPayload) {
    return this.setDefaultAddressUseCase.execute({
      customerId: data.customerId,
      addressId: data.addressId,
    });
  }
}
