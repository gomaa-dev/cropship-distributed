import { CreateCustomerUseCase } from '../../../application/use-cases/create-customer.usecase';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { Customer } from '../../../domain/models/customer/customer.aggregate';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { ICustomerRepository } from '../../../domain/contracts/customer-repository.interface';
import { SubscriptionPlanId } from '@shared/domain/value-object/subscription-plan-id.vo';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';

import { CustomerCreatedEvent } from '../../../domain/events/customer/customer-created-event';
import '@shared/testing/utils/expect-domain-event';

class MockCustomerRepository extends MockRepository<Customer> implements ICustomerRepository {
  async findByUserId(userId: UserId): Promise<Customer | null> {
    return Array.from(this.items.values()).find(c => c.userId.toString() === userId.toString()) || null;
  }
  async saveMany(customers: Customer[]): Promise<void> {
    for (const c of customers) await this.save(c);
  }
  async findByIds(ids: CustomerId[]): Promise<ListResult<Customer>> {
    const idStrings = ids.map(id => id.toString());
    const items = Array.from(this.items.values()).filter(c => idStrings.includes(c.id.toString()));
    return { items, total: items.length };
  }
  async findSubscriptionsEndingSoon(): Promise<ListResult<Customer>> { return { items: [], total: 0 }; }
  async findPastDueSubscriptions(): Promise<ListResult<Customer>> { return { items: [], total: 0 }; }
  async findTrialsEndingSoon(): Promise<ListResult<Customer>> { return { items: [], total: 0 }; }
  async findBySubscriptionPlan(planId: SubscriptionPlanId): Promise<ListResult<Customer>> { return { items: [], total: 0 }; }
  // MockRepository.save matches
}

describe('CreateCustomerUseCase', () => {
  let useCase: CreateCustomerUseCase;
  let customerRepo: MockCustomerRepository;

  beforeEach(() => {
    customerRepo = new MockCustomerRepository();
    useCase = new CreateCustomerUseCase(customerRepo as any);
  });

  const userId = UserId.create().toString();
  const validCommand = {
    userId,
    email: 'customer@example.com',
    name: 'Customer Name',
  };

  it('should create a new customer profile successfully', async () => {
    // Act
    const customer = await useCase.execute(validCommand);

    // Assert
    expect(customer).toBeDefined();
    expect(customer.userId.toString()).toBe(userId);
    
    const savedCustomer = await customerRepo.findByUserId(UserId.fromString(userId));
    expect(savedCustomer).toBeDefined();
    expect(savedCustomer?.id.toString()).toBe(customer.id.toString());
    
    // Verify event
    expect(customer).toHaveEmittedEvent(CustomerCreatedEvent);
  });

  it('should return existing customer if already exists (idempotency)', async () => {
    // Arrange
    const firstCustomer = await useCase.execute(validCommand);

    // Act
    const secondCustomer = await useCase.execute(validCommand);

    // Assert
    expect(secondCustomer.id.toString()).toBe(firstCustomer.id.toString());
    expect(await customerRepo.count).toBe(1);
  });
});
