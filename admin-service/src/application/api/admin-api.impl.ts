import { Injectable } from '@nestjs/common';
import { TransactionContext } from '@shared/infra/persistence/transaction-context';
import { ManageAdminUseCase } from '../use-cases/management/manage-admin.use-case';
import { CreateAdminDto, IAdminApi } from '@shared/api/admin-api.interface';
import { IAdminRepository } from '../../domain/contracts/admin.repository.interface';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { PermissionScope } from '../../domain/enums/admin-role.enum';
import { AdminQueryService } from '../queries/admin-query.service';
import { AdminResponseDto } from '../../application/dtos/responses/admin.dto';

@Injectable()
export class AdminApi implements IAdminApi {
  constructor(
    private readonly manageAdminUseCase: ManageAdminUseCase,
    private readonly adminRepository: IAdminRepository,
    private readonly adminQueryService: AdminQueryService,
  ) {}

  async create(dto: CreateAdminDto, context?: TransactionContext): Promise<string> {
    return this.manageAdminUseCase.create(dto, context);
  }

  async hasPermission(userId: string, permission: string): Promise<boolean> {
    const admin = await this.adminRepository.findByUserId(UserId.fromString(userId));
    if (!admin || !admin.isActive) {
      return false;
    }
    return admin.hasPermission(permission as PermissionScope);
  }

  async getScopes(userId: string): Promise<string[]> {
    const admin = await this.adminRepository.findByUserId(UserId.fromString(userId));
    if (!admin || !admin.isActive) {
      return [];
    }
    return admin.permissions;
  }

  async findAdminByUserId(userId: string): Promise<AdminResponseDto | null> {
    return this.adminQueryService.getByUserId(userId);
  }
}




