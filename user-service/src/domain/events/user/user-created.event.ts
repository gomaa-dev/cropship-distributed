import { DomainEvent } from '@shared/domain/base/domain-event.base';
import { AdminRole, CustomerType, SupplierType, UserRole } from '@shared/domain/enums';

/**
 * UserCreated Domain Event
 * Represents user creation occurrence in the domain
 * Follows DDD principles - framework agnostic
 */
// 🛠️ Shared fields every role has
interface UserCreatedBaseFields {
  email: string;
  name?: string;
  preferredLanguage: string;
  timezone: string;
}

// 🛠️ Discriminated union — role is the discriminator
export type UserCreatedPayload = UserCreatedBaseFields &
  (
    | { role: UserRole.CUSTOMER; customerType: CustomerType }
    | { role: UserRole.SUPPLIER; supplierType: SupplierType }
    | { role: UserRole.DRIVER }
    | { role: UserRole.ADMIN; adminRole: AdminRole }
  );

export class UserCreatedEvent extends DomainEvent<UserCreatedPayload> {
  readonly eventName = 'UserCreated';

  override isLoggable(): boolean {
    return true;
  }
}

