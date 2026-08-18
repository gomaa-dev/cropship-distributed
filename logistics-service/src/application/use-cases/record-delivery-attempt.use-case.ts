import { Injectable, Logger } from '@nestjs/common';
import { DeliveryId } from '@logistics/domain/value-objects/delivery-id.vo';
import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';

import { IDeliveryRepository } from '../../domain/contracts/delivery.repository.interface';
import { IDriverRepository } from '../../domain/contracts/driver.repository.interface';
import { DeliveryNotFoundException } from '../../domain/exceptions/logistics.exceptions';
import { RecordDeliveryAttemptCommand } from '../commands/record-delivery-attempt.command';

@Injectable()
export class RecordDeliveryAttemptUseCase {
  private readonly logger = new Logger(RecordDeliveryAttemptUseCase.name);

  constructor(
    private readonly deliveryRepo: IDeliveryRepository,
    private readonly driverRepo: IDriverRepository,
  ) {}

  async execute(command: RecordDeliveryAttemptCommand): Promise<void> {
    const deliveryId = DeliveryId.fromString(command.deliveryId);
    const delivery = await this.deliveryRepo.findById(deliveryId);

    if (!delivery) {
      throw new DeliveryNotFoundException({ deliveryId: command.deliveryId });
    }

    // 1. Record the attempt
    delivery.recordAttempt(command.outcome, command.failureReason, command.notes);
    await this.deliveryRepo.save(delivery);

    this.logger.log(
      {
        action: 'DELIVERY_ATTEMPT_RECORDED',
        deliveryId: command.deliveryId,
        orderId: delivery.orderId,
        outcome: command.outcome,
        failureReason: command.failureReason,
      },
      `Delivery attempt recorded for ${command.deliveryId}. Outcome: ${command.outcome}`,
    );

    // 2. If outcome was SUCCESS, also transition driver back to AVAILABLE
    if (command.outcome === 'SUCCESS') {
      if (delivery.driverId) {
        const driverId = DriverId.fromString(delivery.driverId);
        const driver = await this.driverRepo.findById(driverId);

        if (driver) {
          driver.completeDelivery();
          await this.driverRepo.save(driver);
        }
      }
    }
  }
}

