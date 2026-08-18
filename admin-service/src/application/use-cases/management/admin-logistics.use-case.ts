import { Injectable, Inject } from '@nestjs/common';
import { DriverStatus } from '@shared/domain/enums';
import { IAdminLogisticsGateway } from '../../contracts/admin-logistics.gateway.interface';

@Injectable()
export class AdminLogisticsUseCase {
  constructor(
    @Inject(IAdminLogisticsGateway)
    private readonly logisticsGateway: IAdminLogisticsGateway,
  ) {}

  async assignDriver(orderId: string): Promise<void> {
    await this.logisticsGateway.assignDriver(orderId);
  }

  async updateDriverStatus(driverId: string, status: DriverStatus): Promise<void> {
    await this.logisticsGateway.updateDriverStatus(driverId, status);
  }
}


