import { Driver } from '@modules/logistics/domain/models/driver.aggregate';
import { Delivery } from '@modules/logistics/domain/models/delivery.entity';
import { createTestDriver } from '@shared/testing/factories/driver.factory';
import { createTestDelivery } from '@shared/testing/factories/delivery.factory';
import { DriverStatus, DeliveryStatus } from '@shared/domain/enums/prisma-enums';

describe('Logistics Aggregates', () => {
  describe('Driver Aggregate', () => {
    it('should create a driver in AVAILABLE status', () => {
      const driver = createTestDriver();
      expect(driver.status).toBe(DriverStatus.AVAILABLE);
    });

    it('should assign driver to delivery', () => {
      const driver = createTestDriver();
      driver.assignToDelivery('del-123', 'ord-456');
      
      expect(driver.status).toBe(DriverStatus.BUSY);
      expect(driver.activeOrders).toBe(1);
    });

    it('should complete a delivery', () => {
      const driver = createTestDriver();
      driver.assignToDelivery('del-123', 'ord-456');
      driver.completeDelivery();
      
      expect(driver.status).toBe(DriverStatus.AVAILABLE);
      expect(driver.activeOrders).toBe(0);
      expect(driver.totalDeliveries).toBe(1);
    });
  });

  describe('Delivery Aggregate', () => {
    it('should create a delivery in PROCESSING status', () => {
      const delivery = createTestDelivery();
      expect(delivery.status).toBe(DeliveryStatus.PROCESSING);
    });

    it('should mark delivery as picked up', () => {
      const delivery = createTestDelivery();
      delivery.markPickedUp();
      
      expect(delivery.status).toBe(DeliveryStatus.PICKED_UP);
      expect(delivery.pickedUpAt).toBeDefined();
    });

    it('should record delivery attempts', () => {
      const delivery = createTestDelivery({ maxAttempts: 3 });
      delivery.recordAttempt('FAILED', 'Customer not home');
      
      expect(delivery.attemptCount).toBe(1);
      expect(delivery.attempts.length).toBe(1);
      expect(delivery.status).toBe(DeliveryStatus.PROCESSING);
    });

    it('should mark as FAILED after max attempts', () => {
      const delivery = createTestDelivery({ maxAttempts: 1 });
      delivery.recordAttempt('FAILED', 'Too many failures');
      
      expect(delivery.status).toBe(DeliveryStatus.FAILED);
    });
  });
});
