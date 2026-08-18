import { Injectable, Inject } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { IAdminRepository } from '../../../domain/contracts/admin.repository.interface';
import { AdminNotFoundException } from '../../../domain/exceptions/admin.exceptions';

@Injectable()
export class AdminUserUseCase {
  constructor(
    @Inject(IAdminRepository)
    private readonly adminRepository: IAdminRepository,
  ) {}

  async suspendUser(adminUserId: string, targetUserId: string): Promise<void> {
    const admin = await this.adminRepository.findByUserId(UserId.fromString(adminUserId));
    if (!admin) throw new AdminNotFoundException(adminUserId);

    admin.suspendUser(UserId.fromString(targetUserId));
    await this.adminRepository.save(admin);
  }

  async reactivateUser(adminUserId: string, targetUserId: string): Promise<void> {
    const admin = await this.adminRepository.findByUserId(UserId.fromString(adminUserId));
    if (!admin) throw new AdminNotFoundException(adminUserId);

    admin.reactivateUser(UserId.fromString(targetUserId));
    await this.adminRepository.save(admin);
  }
}



