import { Injectable, Logger } from '@nestjs/common';
import { GeoCoordinate } from '@logistics/domain/value-objects/geo-coordinate.vo';

import { IAssignmentStrategy } from '../../domain/contracts/assignment-strategy.interface';
import { IDeliveryRepository } from '../../domain/contracts/delivery.repository.interface';
import { IDriverRepository } from '../../domain/contracts/driver.repository.interface';
import { DriverNotAvailableException } from '../../domain/exceptions/logistics.exceptions';
import { Delivery } from '../../domain/aggregates/delivery.entity';
import { ProximityBasedStrategy } from '../../domain/strategies/proximity-based.strategy';
import { StrategyDecisionType } from '../../domain/types/assignment.types';
import { LogisticsMetricsService } from '../../infra/services/logistics-metrics.service';
import { AssignDriverCommand } from '../commands/assign-driver.command';

@Injectable()
export class AssignDriverUseCase {
  private readonly assignmentStrategy: IAssignmentStrategy;
  private readonly logger = new Logger(AssignDriverUseCase.name);

  constructor(
    private readonly driverRepo: IDriverRepository,
    private readonly deliveryRepo: IDeliveryRepository,
    private readonly metrics: LogisticsMetricsService,
  ) {
    // Default strategy, could be injected via config
    this.assignmentStrategy = new ProximityBasedStrategy();
  }

  async execute(command: AssignDriverCommand): Promise<void> {
    const destination = GeoCoordinate.create(command.destinationLat, command.destinationLng);

    let attempt = 0;
    const maxRetries = 3;

    while (attempt < maxRetries) {
      try {
        const availableDrivers = await this.driverRepo.findAvailableByProximity(destination, 10000); // 10km radius
        const result = this.assignmentStrategy.selectDriver(availableDrivers, destination);

        if (result.decision !== StrategyDecisionType.SELECTED || !result.driver) {
          throw new DriverNotAvailableException();
        }

        const selectedDriver = result.driver;

        // Atomic assignment logic
        const delivery = Delivery.create(
          command.orderId,
          command.deliveryAddressSnapshot,
          3, // maxAttempts
          selectedDriver.id.toString(), // driverId
          command.destinationLat, // deliveryLat
          command.destinationLng, // deliveryLng
        );

        selectedDriver.assignToDelivery(delivery.id.toString(), command.orderId);

        await this.driverRepo.save(selectedDriver);
        await this.deliveryRepo.save(delivery);

        await this.metrics.incrementAssignmentCount();
        if (attempt > 0) {
          await this.metrics.recordRetryCount(attempt);
        }

        this.logger.log(
          {
            action: 'DRIVER_ASSIGNED',
            driverId: selectedDriver.id.value,
            deliveryId: delivery.id.value,
            orderId: command.orderId,
            strategy: 'ProximityBased',
            attempt: attempt + 1,
          },
          `Driver ${selectedDriver.id.value} assigned to delivery ${delivery.id.value} for order ${command.orderId}`,
        );
        return;
      } catch (error: any) {
        attempt++;
        if (attempt >= maxRetries) {
          this.logger.error(
            {
              action: 'DRIVER_ASSIGNMENT_FAILED',
              orderId: command.orderId,
              attempts: attempt,
              err: error instanceof Error ? error : new Error(String(error)),
            },
            `Failed to assign driver after ${maxRetries} attempts`,
          );
          throw error;
        }
        const backoff = Math.pow(2, attempt) * 1000;
        this.logger.warn(
          {
            action: 'DRIVER_ASSIGNMENT_RETRY',
            orderId: command.orderId,
            attempt,
            backoffMs: backoff,
          },
          `Assignment failed (attempt ${attempt}), retrying in ${backoff}ms...`,
        );
        await new Promise((resolve) => setTimeout(resolve, backoff));
      }
    }
  }
}

