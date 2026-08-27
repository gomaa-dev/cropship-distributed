import { Delivery } from '../../../modules/logistics/internal/domain/models/delivery.entity';
import { faker } from '../utils/faker';

export const createTestDelivery = (
  overrides: Partial<{
    orderId: string;
    driverId: string;
    maxAttempts: number;
  }> = {},
): Delivery => {
  return Delivery.create(
    overrides.orderId ?? faker.string.uuid(),
    { street: faker.location.streetAddress() }, // deliveryAddressSnapshot
    overrides.maxAttempts ?? 3, // maxAttempts
    overrides.driverId ?? faker.string.uuid(), // driverId
    faker.location.latitude(), // deliveryLat
    faker.location.longitude(), // deliveryLng
    faker.date.future(), // estimatedDelivery
  );
};
