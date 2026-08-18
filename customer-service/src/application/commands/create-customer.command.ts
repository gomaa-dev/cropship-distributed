import { CustomerType } from '@shared/domain/enums';

/**
 * CreateCustomerCommand
 * Arguments for initializing a customer profile.
 * Contains 'Identity Fragments' to ensure the Customer module can function
 * without constant callbacks to the User module.
 */
export interface CreateCustomerCommand {
  readonly userId: string;
  readonly email: string | null;
  readonly name: string | null;
  readonly type?: CustomerType;
}
