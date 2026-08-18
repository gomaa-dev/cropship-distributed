import { Injectable, Logger } from '@nestjs/common';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';
import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';

@Injectable()
export class UpdateGatewayCustomerIdUseCase {
  private readonly logger = new Logger(UpdateGatewayCustomerIdUseCase.name);

  constructor(private readonly customerRepository: ICustomerRepository) {}

  async execute(customerId: string, gateway: string, gatewayCustomerId: string): Promise<void> {
    this.logger.log({ customerId, gateway, gatewayCustomerId }, 'Updating Gateway Customer ID');

    const id = CustomerId.fromString(customerId);
    const customer = await this.customerRepository.findById(id);

    if (!customer) {
      throw new Error(`Customer not found: ${customerId}`);
    }

    customer.updateGatewayId(gateway, gatewayCustomerId);
    await this.customerRepository.save(customer);
  }
}


