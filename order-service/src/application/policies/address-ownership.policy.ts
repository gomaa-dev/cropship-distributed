import { Injectable } from '@nestjs/common';
import { ICustomerApi, AddressDto } from '@shared/contracts/customer/api/customer-api.interface';
import { OrderDomainException, ShippingAddressNotFoundException } from '../../domain/exceptions/order.exceptions';

export class AddressOwnershipException extends OrderDomainException {
  constructor(addressId: string, customerId: string) {
    super(`Address ${addressId} does not belong to customer ${customerId}`);
  }
}

@Injectable()
export class AddressOwnershipPolicy {
  constructor(private readonly customerApi: ICustomerApi) {}

  async validate(customerId: string, addressId: string): Promise<AddressDto> {
    const address = await this.customerApi.getAddress(addressId);
    
    if (!address) {
      throw new ShippingAddressNotFoundException({ addressId });
    }

    if (address.customerId !== customerId) {
      throw new AddressOwnershipException(addressId, customerId);
    }

    return address;
  }
}



