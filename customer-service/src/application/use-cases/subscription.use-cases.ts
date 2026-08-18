import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ICustomerRepository } from '../../domain/contracts/customer.repository.interface';

@Injectable()
export class SubscriptionOrchestrationService {
  constructor(@Inject('ICustomerRepository') private readonly customerRepo: ICustomerRepository) {}
  
  async process(dto: { customerId: string; planId?: string; action?: string }): Promise<void> {
    const customer = await this.customerRepo.findById(dto.customerId);
    if (!customer) throw new NotFoundException(`Customer ${dto.customerId} not found`);
    (customer as any).updatedAt = new Date();
    await this.customerRepo.save(customer);
  }
}


