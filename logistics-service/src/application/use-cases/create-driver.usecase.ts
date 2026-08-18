import { Injectable } from '@nestjs/common';

import { UserId } from '@user/domain/value-objects/user-id.vo';

import { IDriverRepository } from '../../domain/contracts/driver.repository.interface';
import { DriverAlreadyExistsException } from '../../domain/exceptions/logistics.exceptions';
import { Driver } from '../../domain/aggregates/driver.aggregate';
import { Vehicle } from '../../domain/value-objects/vehicle.vo';

import { TransactionContext } from '@shared/infra/persistence/transaction-context';

export interface CreateDriverCommand {
  userId: string;
  vehicle?: {
    type: string;
    number: string;
    licensePlate: string;
    maxVolumeL: number;
    maxWeightKg: number;
    hasRefrigeration?: boolean;
  };
}

@Injectable()
export class CreateDriverUseCase {
  constructor(private readonly driverRepository: IDriverRepository) {}

  async execute(command: CreateDriverCommand, context?: TransactionContext): Promise<Driver> {
    const userId = UserId.fromString(command.userId);

    const existing = await this.driverRepository.findByUserId(userId);
    if (existing) {
      return existing;
    }

    const vehicle = command.vehicle
      ? Vehicle.create({
          type: command.vehicle.type,
          number: command.vehicle.number,
          licensePlate: command.vehicle.licensePlate,
          maxVolumeLiters: command.vehicle.maxVolumeL,
          maxWeightKg: command.vehicle.maxWeightKg,
          hasRefrigeration: command.vehicle.hasRefrigeration ?? false,
        })
      : undefined;

    const driver = Driver.create(userId, vehicle);

    await this.driverRepository.save(driver, context);

    return driver;
  }
}

