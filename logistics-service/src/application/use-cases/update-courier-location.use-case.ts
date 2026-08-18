import { Injectable, Logger } from '@nestjs/common';
import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';

import { IDeliveryRepository } from '../../domain/contracts/delivery.repository.interface';
import { IDriverRepository } from '../../domain/contracts/driver.repository.interface';
import { GeofenceService } from '../../infra/services/geofence.service';
import { LogisticsMetricsService } from '../../infra/services/logistics-metrics.service';
import { UpdateCourierLocationCommand } from '../commands/update-courier-location.command';
import { DriverNotFoundException } from '../../domain/exceptions/logistics.exceptions';

@Injectable()
export class UpdateCourierLocationUseCase {
  private readonly logger = new Logger(UpdateCourierLocationUseCase.name);

  constructor(
    private readonly driverRepo: IDriverRepository,
    private readonly deliveryRepo: IDeliveryRepository,
    private readonly geofenceService: GeofenceService,
    private readonly metrics: LogisticsMetricsService,
  ) {}

  async execute(command: UpdateCourierLocationCommand): Promise<void> {
    const driverId = DriverId.fromString(command.driverId);
    const driver = await this.driverRepo.findById(driverId);

    if (!driver) {
      throw new DriverNotFoundException({ driverId: command.driverId });
    }

    // 1. Update driver's current location
    driver.updateLocation(command.latitude, command.longitude);
    await this.driverRepo.save(driver);

    await this.metrics.incrementGpsUpdateCount();

    this.logger.debug(
      {
        action: 'LOCATION_UPDATED',
        driverId: command.driverId,
        latitude: command.latitude,
        longitude: command.longitude,
      },
      `Location updated for driver ${command.driverId}`,
    );

    // 2. Check for active delivery to evaluate geofence
    const delivery = await this.deliveryRepo.findActiveByDriverId(command.driverId);
    if (!delivery) return;

    delivery.evaluateProximity(command.latitude, command.longitude, 500); // 500m radius

    if (delivery.domainEvents.some((e) => e.eventName === 'ProximityAlert')) {
      this.logger.log(
        {
          action: 'PROXIMITY_ALERT',
          driverId: command.driverId,
          deliveryId: delivery.id.toString(),
          orderId: delivery.orderId,
        },
        `Driver ${command.driverId} is within proximity of delivery ${delivery.id}`,
      );

      await this.deliveryRepo.save(delivery);
    }
  }
}

