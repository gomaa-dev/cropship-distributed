import { DriverStatus } from '@shared/domain/enums';

export abstract class IAdminLogisticsGateway {
  abstract assignDriver(orderId: string): Promise<void>;
  abstract updateDriverStatus(driverId: string, status: DriverStatus): Promise<void>;
}

