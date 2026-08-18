import { Injectable } from '@nestjs/common';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';
import { CreateDriverRequest, ILogisticsApi } from '@shared/api/logistics-api.interface';
import { AssignDriverUseCase } from '../use-cases/assign-driver.use-case';
import { UpdateDriverStatusUseCase } from '../use-cases/update-driver-status.use-case';
import { AssignDriverRequestDto as AssignDriverCommand, UpdateDriverStatusRequestDto as UpdateDriverStatusCommand } from '@shared/contracts/logistics/api/logistics-dtos';

import { CreateDriverUseCase } from '../use-cases/create-driver.usecase';

import { IDriverRepository } from '../../domain/contracts/driver.repository.interface';
import { DriverId } from '@logistics/domain/value-objects/driver-id.vo';

@Injectable()
export class LogisticsApi implements ILogisticsApi {
  constructor(
    private readonly assignDriverUseCase: AssignDriverUseCase,
    private readonly updateDriverStatusUseCase: UpdateDriverStatusUseCase,
    private readonly createDriverUseCase: CreateDriverUseCase,
    private readonly driverRepo: IDriverRepository,
  ) {}

  async createDriver(request: CreateDriverRequest, context?: TransactionContext): Promise<void> {
    await this.createDriverUseCase.execute({ userId: request.userId }, context);
  }

  async assignDriver(command: AssignDriverCommand): Promise<void> {
    await this.assignDriverUseCase.execute(command);
  }

  async updateDriverStatus(command: UpdateDriverStatusCommand): Promise<void> {
    await this.updateDriverStatusUseCase.execute(command);
  }

  async findUserIdByDriverId(driverId: string): Promise<string | null> {
    const driver = await this.driverRepo.findById(DriverId.fromString(driverId));
    return driver ? driver.userId.toString() : null;
  }
}


