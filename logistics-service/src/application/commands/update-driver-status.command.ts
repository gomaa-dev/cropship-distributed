import { DriverStatus } from '../../domain/enums/prisma-enums';

export interface UpdateDriverStatusCommand {
  driverId: string;
  newStatus: DriverStatus;
}
