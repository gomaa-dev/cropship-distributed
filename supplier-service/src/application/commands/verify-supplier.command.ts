import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';

export interface VerifySupplierCommand {
  readonly supplierId: SupplierId;
  readonly verified: boolean;
  readonly notes: string;
}
