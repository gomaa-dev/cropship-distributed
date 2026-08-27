import { ICustomerRepository } from '../../domain/contracts/customer-repository.interface';
import { AddAddressUseCase } from '../../application/use-cases/add-address.usecase';
import { GetCustomerAddressesUseCase } from '../../application/use-cases/get-customer-addresses.usecase';
import { Customer } from '../../domain/models/customer/customer.aggregate';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { AddressType, CustomerType, UserCountry } from '@shared/domain/enums';

describe('Address Use Cases (Behavioral)', () => {
  let customerRepository: jest.Mocked<ICustomerRepository>;
  let addAddressUseCase: AddAddressUseCase;
  let getCustomerAddressesUseCase: GetCustomerAddressesUseCase;
  
  const userId = UserId.create();
  let customer: Customer;

  beforeEach(() => {
    customer = Customer.create(userId, CustomerType.CONSUMER);
    customerRepository = {
      findById: jest.fn().mockResolvedValue(customer),
      save: jest.fn().mockResolvedValue(undefined),
    } as any;

    addAddressUseCase = new AddAddressUseCase(customerRepository);
    getCustomerAddressesUseCase = new GetCustomerAddressesUseCase(customerRepository);
  });

  it('should add an address and set as default if requested', async () => {
    const response = await addAddressUseCase.execute({
      customerId: customer.id.toString(),
      type: AddressType.HOME,
      street: 'New Street',
      city: 'Cairo',
      country: UserCountry.EG,
      isDefault: true,
    });

    expect(customerRepository.save).toHaveBeenCalled();
    expect(response.isDefault).toBe(true);
    expect(customer.defaultAddress?.id.toString()).toBe(response.id);
  });

  it('should filter addresses by type', async () => {
    // Add two addresses
    await addAddressUseCase.execute({
      customerId: customer.id.toString(),
      type: AddressType.HOME,
      street: 'Street 1',
      city: 'Cairo',
      country: UserCountry.EG,
    });

    await addAddressUseCase.execute({
      customerId: customer.id.toString(),
      type: AddressType.WORK,
      street: 'Street 2',
      city: 'Cairo',
      country: UserCountry.EG,
    });

    const homeAddresses = await getCustomerAddressesUseCase.execute(customer.id.toString(), {
      type: AddressType.HOME,
    });

    expect(homeAddresses).toHaveLength(1);
    expect(homeAddresses[0].type).toBe(AddressType.HOME);
  });
});
