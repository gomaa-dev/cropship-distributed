import { UserId } from '@user/domain/value-objects/user-id.vo';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';

import { AdminRole } from '@shared/domain/enums';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { Admin } from '../aggregates/admin.aggregate';

export interface AdminListOptions {
  page: number;
  limit: number;
  isActive?: boolean;
  role?: AdminRole;
  sortBy?: string;
  orderBy?: 'asc' | 'desc';
}

export abstract class IAdminRepository {
  abstract save(admin: Admin, context?: TransactionContext): Promise<void>;
  abstract findById(id: AdminId): Promise<Admin | null>;
  abstract findByUserId(userId: UserId): Promise<Admin | null>;
  abstract list(options: AdminListOptions): Promise<{ items: Admin[]; total: number }>;
  abstract findSubordinates(adminId: AdminId): Promise<Admin[]>;
  abstract delete(id: AdminId, version: number): Promise<void>;
  abstract exists(id: AdminId): Promise<boolean>;
}




