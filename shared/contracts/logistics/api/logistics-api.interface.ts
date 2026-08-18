import { AssignDriverRequestDto, UpdateDriverStatusRequestDto } from './logistics-dtos';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';



export interface CreateDriverRequest {
  userId: string;
}

export abstract class ILogisticsApi {
  abstract createDriver(request: CreateDriverRequest, context?: TransactionContext): Promise<void>;
  abstract assignDriver(command: AssignDriverRequestDto): Promise<void>;
  abstract updateDriverStatus(command: UpdateDriverStatusRequestDto): Promise<void>;
  abstract findUserIdByDriverId(driverId: string): Promise<string | null>;
}

