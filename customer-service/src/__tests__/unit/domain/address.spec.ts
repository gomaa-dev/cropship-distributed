import { AddressType, UserCountry } from '@shared/domain/enums';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';
import { faker } from '@shared/testing/utils/faker';

import { CustomerAddress } from '../../../domain/models/customer/entities/customer-address.entity';

describe('CustomerAddress Entity', () => {
  // Use a shared ID for the suite
  const customerId = CustomerId.create();

  it('should create a valid address with randomized data', () => {
    // Arrange
    const props = {
      customerId,
      type: AddressType.HOME,
      street: faker.location.streetAddress(),
      city: faker.location.city(),
      country: UserCountry.EG,
      label: 'Home',
    };

    // Act
    const address = CustomerAddress.create(props);

    // Assert
    expect(address.id).toBeDefined();
    expect(address.street).toBe(props.street);
    expect(address.isDefault).toBe(false);
  });

  // Example of a "Negative Constraint" test
  it('should trim whitespace from street and city', () => {
    // Arrange & Act
    const address = CustomerAddress.create({
      customerId,
      type: AddressType.WORK,
      street: '   Dirty Street Name   ',
      city: '  Cairo  ',
      country: UserCountry.EG,
    });

    // Assert
    expect(address.street).toBe('Dirty Street Name');
    expect(address.city).toBe('Cairo');
  });

  it('should format Egypt addresses correctly in fullAddress', () => {
    // Arrange
    const address = CustomerAddress.create({
      customerId,
      type: AddressType.HOME,
      street: '9 El-Tahrir St',
      city: 'Cairo',
      country: UserCountry.EG,
      postalCode: '11511',
    });

    // Act & Assert
    // Verify that UserCountry.EG correctly maps to the string 'Egypt'
    expect(address.fullAddress).toContain('Egypt');
    expect(address.fullAddress).toBe('9 El-Tahrir St, Cairo, 11511, Egypt');
  });
});
