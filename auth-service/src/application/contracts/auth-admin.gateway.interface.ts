import { UserIdentityDto } from '@shared/contracts/user';

/**
 * Admin Identity DTO for Auth
 * Includes extra state fields for admins
 */
export interface AdminIdentityDto extends UserIdentityDto {
  isSuspended: boolean;
  adminId: string;
}

/**
 * Admin Gateway Abstract Class
 * Anti-corruption layer between Auth and Admin modules
 */
export abstract class IAuthAdminGateway {
  abstract findByPhoneNumber(phoneNumber: string): Promise<AdminIdentityDto | null>;
}

