import { Injectable, Logger } from '@nestjs/common';
import { DeliveryId } from '@logistics/domain/value-objects/delivery-id.vo';
import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';

import { IDeliveryRepository } from '../../domain/contracts/delivery.repository.interface';
import { IDriverRepository } from '../../domain/contracts/driver.repository.interface';
import { DeliveryNotFoundException } from '../../domain/exceptions/logistics.exceptions';
import { LogisticsMetricsService } from '../../infra/services/logistics-metrics.service';
import { FinalizeDeliveryCommand } from '../commands/finalize-delivery.command';

@Injectable()
export class FinalizeDeliveryUseCase {
  private readonly logger = new Logger(FinalizeDeliveryUseCase.name);

  constructor(
    private readonly deliveryRepo: IDeliveryRepository,
    private readonly driverRepo: IDriverRepository,
    private readonly metrics: LogisticsMetricsService,
  ) {}

  async execute(command: FinalizeDeliveryCommand): Promise<void> {
    const deliveryId = DeliveryId.fromString(command.deliveryId);
    const delivery = await this.deliveryRepo.findById(deliveryId);

    if (!delivery) {
      throw new DeliveryNotFoundException({ deliveryId: command.deliveryId });
    }

    // 1. Finalize delivery (outcome SUCCESS)
    delivery.recordAttempt('SUCCESS');
    await this.deliveryRepo.save(delivery);

    // Record metrics
    const durationSeconds = (new Date().getTime() - delivery.createdAt.getTime()) / 1000;
    await this.metrics.recordDeliveryTime(durationSeconds);

    // 2. Transition driver back to AVAILABLE
    if (delivery.driverId) {
      const driverId = DriverId.fromString(delivery.driverId);
      const driver = await this.driverRepo.findById(driverId);

      if (driver) {
        driver.completeDelivery();
        await this.driverRepo.save(driver);
      }
    }

    this.logger.log(
      {
        action: 'DELIVERY_COMPLETED',
        deliveryId: command.deliveryId,
        orderId: delivery.orderId,
        driverId: delivery.driverId,
        timestamp: new Date().toISOString(),
      },
      `Delivery ${command.deliveryId} finalized successfully`,
    );
  }
}

