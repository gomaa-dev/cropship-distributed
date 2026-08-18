import { Injectable, Inject } from '@nestjs/common';
import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';
import { Customer } from '../../domain/aggregates/customer/customer.aggregate';
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';
import { randomUUID } from 'crypto';

@Injectable()
export class CreateCustomerUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: any): Promise<void> {
    const customer = new Customer({
      id: dto.id || randomUUID(),
      userId: dto.userId,
      firstName: dto.firstName,
      lastName: dto.lastName,
      loyaltyPoints: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await this.customerRepo.save(customer);
  }
}

@Injectable()
export class FindCustomerByIdUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: { id: string }): Promise<any> {
    const customer = await this.customerRepo.findById(dto.id as any);
    if (!customer) throw new CustomerNotFoundException(dto.id);
    return customer.getOriginalState();
  }
}

@Injectable()
export class UpdateGatewayCustomerIdUseCase {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  async execute(dto: { customerId: string; gatewayCustomerId: string }): Promise<void> {
    const customer = await this.customerRepo.findById(dto.customerId);
    if (!customer) throw new CustomerNotFoundException(dto.customerId);
    (customer as any).gatewayCustomerId = dto.gatewayCustomerId;
    (customer as any).updatedAt = new Date();
    await this.customerRepo.save(customer);
  }
}


