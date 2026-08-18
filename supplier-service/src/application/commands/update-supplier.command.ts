import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';

export interface UpdateSupplierCommand {
  readonly supplierId: SupplierId;
  readonly currentUserId: UserId;
  readonly isAdmin: boolean;
  readonly data: any;
}
