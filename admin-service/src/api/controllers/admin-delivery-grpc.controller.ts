import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AssignDriverDto } from '@shared/dtos/admin/admin-delivery.dtos';
import { DriverStatus } from '@shared/domain/enums/prisma-enums';
import { AdminLogisticsUseCase } from '../../application/use-cases/management/admin-logistics.use-case';
import { LogisticsQueryService } from '../../../../logistics/internal/application/services/logistics-query.service';

export interface UpdateDriverStatusPayload {
  driverId: string;
  status: DriverStatus;
}

export interface EmptyPayload {}

@Controller()
export class AdminDeliveryGrpcController {
  constructor(
    private readonly adminLogisticsUseCase: AdminLogisticsUseCase,
    private readonly logisticsQueryService: LogisticsQueryService,
  ) {}

  @GrpcMethod('AdminService', 'AdminDeliveryAssignDriver')
  async assignDriver(data: AssignDriverDto) {
    await this.adminLogisticsUseCase.assignDriver(data.orderId);
    return { success: true, message: 'Driver assignment triggered' };
  }

  @GrpcMethod('AdminService', 'AdminDeliveryUpdateDriverStatus')
  async updateDriverStatus(data: UpdateDriverStatusPayload) {
    await this.adminLogisticsUseCase.updateDriverStatus(data.driverId, data.status);
    return { success: true, message: 'Driver status updated' };
  }

  @GrpcMethod('AdminService', 'AdminDeliveryGetAllDrivers')
  async getAllDrivers(_data: EmptyPayload) {
    return this.logisticsQueryService.listAllDrivers();
  }
}
