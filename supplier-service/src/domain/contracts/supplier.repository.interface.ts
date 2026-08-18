import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { Supplier } from '../aggregates/supplier.aggregate';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

export abstract class ISupplierRepository {
  /**
   * Save supplier (create or update)
   */
  abstract save(supplier: Supplier, context?: TransactionContext): Promise<void>;

  /**
   * Find supplier by ID for modification
   */
  abstract findById(id: SupplierId): Promise<Supplier | null>;

  /**
   * Find supplier by user ID
   */
  abstract findByUserId(userId: UserId): Promise<Supplier | null>;

  /**
   * Delete supplier (soft delete)
   */
  abstract delete(id: SupplierId, version: number): Promise<void>;

  /**
   * Check if supplier exists
   */
  abstract exists(id: SupplierId): Promise<boolean>;

  /**
   * Find multiple suppliers by IDs
   */
  abstract findByIds(ids: Array<SupplierId>): Promise<ListResult<Supplier>>;

  /**
   * Save multiple suppliers in transaction
   */
  abstract saveMany(suppliers: Supplier[]): Promise<void>;
}


