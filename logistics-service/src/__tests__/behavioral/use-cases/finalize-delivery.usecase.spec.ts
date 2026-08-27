import { FinalizeDeliveryUseCase } from '@modules/logistics/application/use-cases/finalize-delivery.use-case';
import { createTestDelivery } from '@shared/testing/factories/delivery.factory';
import { createTestDriver } from '@shared/testing/factories/driver.factory';
import { DeliveryStatus, DriverStatus } from '@shared/domain/enums/prisma-enums';

describe('FinalizeDeliveryUseCase (Behavioral)', () => {
  let useCase: FinalizeDeliveryUseCase;
  let mockDeliveryRepo: any;
  let mockDriverRepo: any;
  let mockMetrics: any;

  beforeEach(() => {
    mockDeliveryRepo = {
      findById: jest.fn(),
      save: jest.fn(),
    };
    mockDriverRepo = {
      findById: jest.fn(),
      save: jest.fn(),
    };
    mockMetrics = {
      recordDeliveryTime: jest.fn(),
    };

    useCase = new FinalizeDeliveryUseCase(
      mockDeliveryRepo,
      mockDriverRepo,
      mockMetrics,
    );
  });

  it('should successfully finalize a delivery and free the driver', async () => {
    const driver = createTestDriver();
    driver.assignToDelivery('del-123', 'ord-123'); // Set to BUSY
    
    const delivery = createTestDelivery({ driverId: driver.id.toString() });
    
    mockDeliveryRepo.findById.mockResolvedValue(delivery);
    mockDriverRepo.findById.mockResolvedValue(driver);

    const command = { deliveryId: delivery.id.toString() };

    await useCase.execute(command);

    expect(delivery.status).toBe(DeliveryStatus.DELIVERED);
    expect(driver.status).toBe(DriverStatus.AVAILABLE);
    expect(mockDeliveryRepo.save).toHaveBeenCalledWith(delivery);
    expect(mockDriverRepo.save).toHaveBeenCalledWith(driver);
    expect(mockMetrics.recordDeliveryTime).toHaveBeenCalled();
  });

  it('should throw error if delivery not found', async () => {
    mockDeliveryRepo.findById.mockResolvedValue(null);

    const command = { deliveryId: 'del-non-existent' };

    await expect(useCase.execute(command)).rejects.toThrow();
  });
});
