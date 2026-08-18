import { UserId } from '@user/domain/value-objects/user-id.vo';
import { UserRole } from '@shared/domain/enums';

export interface UserIdentityDto {
  id: string;
  email: string | null;
  name: string | null;
  role: UserRole;
}

export abstract class IAdminUserGateway {
  abstract getOrCreateUserByEmail(data: {
    email: string;
    name: string;
    role: UserRole;
  }): Promise<UserIdentityDto>;
}

