import { UserId } from '@user/domain/value-objects/user-id.vo';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';
import { User } from '../aggregates/user.aggregate';

export abstract class IUserRepository {
  // ===========================================================================
  // PERSISTENCE
  // ===========================================================================
  abstract save(user: User, context?: TransactionContext): Promise<void>;
  abstract saveMany(users: User[]): Promise<void>;
  abstract delete(id: UserId): Promise<void>;

  // ===========================================================================
  // AGGREGATE LOADING
  // ===========================================================================
  abstract findById(id: UserId, includeDeleted?: boolean): Promise<User | null>;
  abstract findByIds(ids: UserId[]): Promise<User[]>;
  abstract findByEmail(email: string): Promise<User | null>;
  abstract findByPhoneNumber(phoneNumber: string): Promise<User | null>;

  // ===========================================================================
  // EXISTENCE CHECKS
  // ===========================================================================
  abstract exists(id: UserId): Promise<boolean>;
  abstract existsByEmail(email: string): Promise<boolean>;
}


