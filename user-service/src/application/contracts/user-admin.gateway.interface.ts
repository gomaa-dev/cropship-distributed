import { AdminRole } from '@shared/domain/enums';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

export abstract class IUserAdminGateway {
  abstract createProfile(
    data: {
      userId?: string;
      email?: string;
      name: string;
      role: AdminRole;
      actorId: string;
    },
    context?: TransactionContext,
  ): Promise<void>;
}

