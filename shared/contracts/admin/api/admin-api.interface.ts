import { AdminRole } from '@shared/domain/enums';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';
import { AdminResponseDto } from './admin-dtos';

export interface CreateAdminDto {
  userId?: string;
  email?: string;
  name: string;
  role: AdminRole;
  departmentId?: string;
  actorId: string;
}

export abstract class IAdminApi {
  abstract create(dto: CreateAdminDto, context?: TransactionContext): Promise<string>;
  abstract hasPermission(userId: string, permission: string): Promise<boolean>;
  abstract getScopes(userId: string): Promise<string[]>;
  abstract findAdminByUserId(userId: string): Promise<AdminResponseDto | null>;
}

