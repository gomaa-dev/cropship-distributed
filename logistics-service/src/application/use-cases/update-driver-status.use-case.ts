import { Injectable, Logger } from '@nestjs/common';
import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';

import { DriverStatus } from '../../domain/enums/prisma-enums';

import { IDriverRepository } from '../../domain/contracts/driver.repository.interface';
import { UpdateDriverStatusCommand } from '../commands/update-driver-status.command';
import { DriverNotFoundException, InvalidStateTransitionException } from '../../domain/exceptions/logistics.exceptions';

@Injectable()
export class UpdateDriverStatusUseCase {
  private readonly logger = new Logger(UpdateDriverStatusUseCase.name);

  constructor(private readonly driverRepo: IDriverRepository) {}

  async execute(command: UpdateDriverStatusCommand): Promise<void> {
    const driverId = DriverId.fromString(command.driverId);
    const driver = await this.driverRepo.findById(driverId);

    if (!driver) {
      throw new DriverNotFoundException({ driverId: command.driverId });
    }

    const oldStatus = driver.status;

    switch (command.newStatus) {
      case DriverStatus.AVAILABLE:
        driver.goAvailable();
        break;
      case DriverStatus.ON_BREAK:
        driver.goOnBreak();
        break;
      case DriverStatus.OFFLINE:
        driver.goOffline();
        break;
      default:
        throw new InvalidStateTransitionException({ message: `Unsupported status transition to ${command.newStatus}` });
    }

    await this.driverRepo.save(driver);

    this.logger.log(
      {
        action: 'DRIVER_STATUS_CHANGE',
        driverId: command.driverId,
        oldStatus,
        newStatus: command.newStatus,
      },
      `Driver ${command.driverId} status changed from ${oldStatus} to ${command.newStatus}`,
    );
  }
}

