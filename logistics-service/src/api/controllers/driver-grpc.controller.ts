import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UpdateDriverStatusRequestDto } from '@shared/dtos/logistics/requests/update-driver-status.request.dto';
import { UpdateDriverStatusUseCase } from '../../application/use-cases/update-driver-status.use-case';
import { LogisticsQueryService } from '../../application/services/logistics-query.service';
import { DriverDto } from '@shared/api/dtos/driver.dto';

export interface EmptyPayload {}
export interface DriverIdPayload {
  id: string;
}

@Controller()
export class DriverGrpcController {
  constructor(
    private readonly updateDriverStatusUseCase: UpdateDriverStatusUseCase,
    private readonly queryService: LogisticsQueryService,
  ) {}

  @GrpcMethod('LogisticsService', 'DriverListAvailable')
  async listAvailable(_data: EmptyPayload): Promise<DriverDto[]> {
    return this.queryService.listAvailableDrivers();
  }

  @GrpcMethod('LogisticsService', 'DriverGetById')
  async getById(data: DriverIdPayload): Promise<DriverDto> {
    return this.queryService.findDriverById(data.id);
  }

  @GrpcMethod('LogisticsService', 'DriverUpdateStatus')
  async updateStatus(data: UpdateDriverStatusRequestDto & DriverIdPayload): Promise<void> {
    await this.updateDriverStatusUseCase.execute({
      driverId: data.id,
      newStatus: data.status as any,
    });
  }
}
