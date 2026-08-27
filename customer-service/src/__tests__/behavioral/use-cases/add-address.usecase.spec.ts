import { CustomerNotFoundException } from '@modules/customer/domain/exceptions/customer.exceptions';

import { AddressType, UserCountry } from '@shared/domain/enums';

import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';
import { SubscriptionPlanId } from '@shared/domain/value-object/subscription-plan-id.vo';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { AddAddressUseCase } from '../../../application/use-cases/add-address.usecase';
import { ICustomerRepository } from '../../../domain/contracts/customer-repository.interface';
import { Customer } from '../../../domain/models/customer/customer.aggregate';

import { AddressAddedEvent } from '../../../domain/events/customer/address-added-event';
import '@shared/testing/utils/expect-domain-event';

class MockCustomerRepository extends MockRepository<Customer> implements ICustomerRepository {
  async findByUserId(userId: UserId): Promise<Customer | null> {
    return (
      Array.from(this.items.values()).find((c) => c.userId.toString() === userId.toString()) || null
    );
  }
  async saveMany(customers: Customer[]): Promise<void> {
    for (const c of customers) await this.save(c);
  }
  async findByIds(ids: CustomerId[]): Promise<ListResult<Customer>> {
    const idStrings = ids.map((id) => id.toString());
    const items = Array.from(this.items.values()).filter((c) =>
      idStrings.includes(c.id.toString()),
    );
    return { items, total: items.length };
  }
  async findSubscriptionsEndingSoon(): Promise<ListResult<Customer>> {
    return { items: [], total: 0 };
  }
  async findPastDueSubscriptions(): Promise<ListResult<Customer>> {
    return { items: [], total: 0 };
  }
  async findTrialsEndingSoon(): Promise<ListResult<Customer>> {
    return { items: [], total: 0 };
  }
  async findBySubscriptionPlan(planId: SubscriptionPlanId): Promise<ListResult<Customer>> {
    return { items: [], total: 0 };
  }
}

describe('AddAddressUseCase', () => {
  let useCase: AddAddressUseCase;
  let customerRepo: MockCustomerRepository;

  beforeEach(() => {
    customerRepo = new MockCustomerRepository();
    useCase = new AddAddressUseCase(customerRepo as any);
  });

  const setupCustomer = () => {
    const customer = Customer.create(UserId.create());
    customerRepo.save(customer);
    return customer;
  };

  it('should add an address to customer successfully', async () => {
    // Arrange
    const customer = setupCustomer();
    const command = {
      customerId: customer.id.toString(),
      type: AddressType.HOME,
      street: '123 Main St',
      city: 'Cairo',
      country: UserCountry.EG,
      postalCode: '12345',
    };

    // Act
    await useCase.execute(command);

    // Assert
    const savedCustomer = await customerRepo.findById(customer.id);
    expect(savedCustomer?.addresses).toHaveLength(1);
    expect(savedCustomer?.addresses[0].street).toBe('123 Main St');

    // Verify event
    expect(savedCustomer).toHaveEmittedEvent(AddressAddedEvent);
  });

  it('should throw NotFoundException if customer does not exist', async () => {
    // Act & Assert
    await expect(
      useCase.execute({
        customerId: 'non-existent',
        type: AddressType.HOME,
        street: '...',
        city: '...',
        country: UserCountry.EG,
      }),
    ).rejects.toThrow(CustomerNotFoundException);
  });
});
