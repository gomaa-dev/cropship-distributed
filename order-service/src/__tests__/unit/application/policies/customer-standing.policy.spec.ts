import { mock, MockProxy } from 'jest-mock-extended';
import { ICustomerApi, CustomerDto } from '@modules/customer/shared/api/customer-api.interface';
import { CustomerStandingPolicy } from '../../../../application/policies/customer-standing.policy';
import { CustomerNotFoundException, CustomerStandingException } from '../../../../domain/exceptions/order.exceptions';

describe('CustomerStandingPolicy', () => {
  let policy: CustomerStandingPolicy;
  let customerApi: MockProxy<ICustomerApi>;

  beforeEach(() => {
    customerApi = mock<ICustomerApi>();
    policy = new CustomerStandingPolicy(customerApi);
  });

  const customerId = 'customer-123';
  const mockCustomer: CustomerDto = {
    id: customerId,
    userId: 'user-123',
    email: 'test@example.com',
    isActive: true,
    emailVerified: true,
    phoneVerified: true,
    isDeleted: false,
  };

  it('should validate successfully for a valid customer in good standing', async () => {
    customerApi.findById.calledWith(customerId).mockResolvedValue(mockCustomer);

    const result = await policy.validate(customerId);

    expect(result).toEqual(mockCustomer);
  });

  it('should throw CustomerNotFoundException if customer does not exist', async () => {
    customerApi.findById.calledWith(customerId).mockResolvedValue(null);

    await expect(policy.validate(customerId)).rejects.toThrow(CustomerNotFoundException);
  });

  it('should throw CustomerStandingException if account is inactive', async () => {
    customerApi.findById.calledWith(customerId).mockResolvedValue({
      ...mockCustomer,
      isActive: false,
    });

    const promise = policy.validate(customerId);
    await expect(promise).rejects.toThrow(CustomerStandingException);
    const error = await promise.catch(e => e);
    expect(error.metadata.reason).toBe('Account is inactive');
  });

  it('should throw CustomerStandingException if phone is not verified (Lazy Verification)', async () => {
    customerApi.findById.calledWith(customerId).mockResolvedValue({
      ...mockCustomer,
      phoneVerified: false,
    });

    const promise = policy.validate(customerId);
    await expect(promise).rejects.toThrow(CustomerStandingException);
    const error = await promise.catch(e => e);
    expect(error.metadata.reason).toBe('Phone number is not verified');
  });
});
