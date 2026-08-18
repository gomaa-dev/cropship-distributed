import { TransactionContext } from '@shared/infra/persistence/transaction-context';

export abstract class IUserLogisticsGateway {
  abstract createDriver(userId: string, context?: TransactionContext): Promise<void>;
}

