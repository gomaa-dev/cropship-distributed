import { Inject, Injectable } from '@nestjs/common';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { IAdminRepository } from '../../../domain/contracts/admin.repository.interface';
import { ActionType } from '../../../domain/enums/action-type.enum';
import { AdminNotFoundException } from '../../../domain/exceptions/admin.exceptions';

export interface RecordActionCommand {
  adminId: string;
  actionType: ActionType;
  targetType: string;
  targetId: string;
  reason?: string;
  metadata?: any;
  ipAddress?: string;
  userAgent?: string;
  success?: boolean;
  errorMessage?: string;
}

@Injectable()
export class RecordActionUseCase {
  constructor(
    @Inject(IAdminRepository)
    private readonly adminRepository: IAdminRepository,
  ) {}

  async execute(command: RecordActionCommand): Promise<void> {
    const adminId = AdminId.fromString(command.adminId);
    const admin = await this.adminRepository.findById(adminId);

    if (!admin) {
      throw new AdminNotFoundException(command.adminId);
    }

    admin.recordAction({
      actionType: command.actionType,
      targetType: command.targetType,
      targetId: command.targetId,
      reason: command.reason,
      metadata: command.metadata,
      ipAddress: command.ipAddress,
      userAgent: command.userAgent,
      success: command.success,
      errorMessage: command.errorMessage,
    });

    await this.adminRepository.save(admin);
  }
}



