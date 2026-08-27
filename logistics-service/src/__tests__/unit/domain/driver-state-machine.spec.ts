import { DriverStatus } from '@shared/domain/enums/prisma-enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { Driver } from '@modules/logistics/domain/models/driver.aggregate';
import { Vehicle } from '@modules/logistics/domain/value-objects/vehicle.vo';

describe('Driver State Machine', () => {
  let driver: Driver;

  beforeEach(() => {
    const vehicle = Vehicle.create({
      type: 'Car',
      number: 'ABC-123',
      licensePlate: 'EG-456',
      maxVolumeLiters: 500,
      maxWeightKg: 200,
      hasRefrigeration: false,
    });
    driver = Driver.create(UserId.fromString('user-123'), vehicle);
  });

  it('should start in AVAILABLE state', () => {
    expect(driver.status).toBe(DriverStatus.AVAILABLE);
  });

  it('should transition to ON_BREAK from AVAILABLE', () => {
    driver.goOnBreak();
    expect(driver.status).toBe(DriverStatus.ON_BREAK);
  });

  it('should throw error when transitioning to ON_BREAK from BUSY', () => {
    driver.assignToDelivery('del-1', 'ord-1');
    expect(() => driver.goOnBreak()).toThrow('Cannot go on break while busy with a delivery');
  });

  it('should transition to OFFLINE from AVAILABLE', () => {
    driver.goOffline();
    expect(driver.status).toBe(DriverStatus.OFFLINE);
  });

  it('should throw error when transitioning to OFFLINE from BUSY', () => {
    driver.assignToDelivery('del-1', 'ord-1');
    expect(() => driver.goOffline()).toThrow('Cannot go offline while busy with a delivery');
  });

  it('should record events on status change', () => {
    driver.goOffline();
    const events = driver.pullEvents();
    expect(events.some((e: any) => e.eventName === 'DriverStatusChanged')).toBeTruthy();
  });
});
