import { CustomerType, SupplierType, UserRole, AdminRole } from '@shared/domain/enums';

// Import from Shared Kernel, NOT Prisma

export interface CreateUserCommand {
  readonly email?: string | null;
  readonly passwordHash: string | null; // User module only accepts the processed hash
  readonly role: UserRole;
  readonly name?: string;
  readonly address?: string;
  readonly phoneNumber?: string;

  readonly customerType?: CustomerType;
  readonly supplierType?: SupplierType;
  readonly adminRole?: AdminRole;
}

