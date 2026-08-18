import { Injectable } from '@nestjs/common';
import { ICustomerApi, CustomerDto } from '@shared/contracts/customer/api/customer-api.interface';
import { OrderDomainException, CustomerNotFoundException, CustomerStandingException } from '../../domain/exceptions/order.exceptions';

@Injectable()
export class CustomerStandingPolicy {
  constructor(private readonly customerApi: ICustomerApi) {}

  async validate(customerId: string): Promise<CustomerDto> {
    const customer = await this.customerApi.findById(customerId);
    
    if (!customer) {
      throw new CustomerNotFoundException({ customerId });
    }

    if (!customer.isActive) {
      throw new CustomerStandingException(customerId, 'Account is inactive');
    }

    if (customer.isDeleted) {
      throw new CustomerStandingException(customerId, 'Account is deleted');
    }

    if (!customer.phoneVerified) {
      throw new CustomerStandingException(customerId, 'Phone number is not verified');
    }

    return customer;
  }
}



