import { CustomerType } from '@shared/domain/enums';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

export abstract class IUserCustomerGateway {
  abstract createProfile(
    data: {
      userId: string;
      type: CustomerType;
      email: string;
      name?: string | null;
    },
    context?: TransactionContext,
  ): Promise<void>;
}

