import { Injectable } from '@nestjs/common';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { AccountLockoutState, UserSecurity } from '../../../domain/aggregates/entities/user-security.entity';
import { IAuthRepository } from '../../../domain/contracts/auth.repository.interface';

@Injectable()
export class AuthRepository implements IAuthRepository {
  async updateLoginInfo(userId: UserId, ipAddress?: string): Promise<void> {
    // To be implemented using Prisma
  }

  async recordFailedLogin(userId: UserId): Promise<AccountLockoutState> {
    // To be implemented using Prisma
    return { locked: false } as unknown as AccountLockoutState;
  }

  async findSecurityByUserId(userId: UserId): Promise<UserSecurity | null> {
    // To be implemented using Prisma
    return null;
  }
}

