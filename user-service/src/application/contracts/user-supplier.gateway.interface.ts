import { SupplierType } from '@shared/domain/enums';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

export abstract class IUserSupplierGateway {
  abstract createProfile(
    data: {
      userId: string;
      type: SupplierType;
      businessName: string;
    },
    context?: TransactionContext,
  ): Promise<void>;
}

