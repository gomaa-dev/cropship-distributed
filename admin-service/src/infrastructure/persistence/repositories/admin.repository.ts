import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { IAdminRepository } from '../../../domain/contracts/admin-repository.interface';
import { Admin, AdminProps } from '../../../domain/aggregates/admin.aggregate';
import { AdminPersistenceMapper, AdminPersistenceProps } from '../mappers/admin-persistence.mapper';
import { AdminPersistenceStrategy } from '../strategies/admin-persistence.strategy';

@Injectable()
export class AdminRepository
  extends BaseRepository<Admin, AdminProps, AdminPersistenceProps, AdminPersistenceStrategy>
  implements IAdminRepository
{
  constructor(prisma: PrismaService, strategy: AdminPersistenceStrategy) {
    super(prisma, strategy, 'adminEntity');
  }

  protected trackState(admin: Admin): void {
    const snapshot = AdminPersistenceMapper.toPersistence(admin);
    this.snapshots.set(admin, snapshot);
  }

  async findById(id: AdminId): Promise<Admin | null> {
    const raw = await this.prisma.adminEntity.findUnique({
      where: { id: id.toString() },
    });

    if (!raw) return null;

    const admin = AdminPersistenceMapper.toDomain(raw);
    this.trackState(admin);
    return admin;
  }

  async findByUserId(userId: UserId): Promise<Admin | null> {
    const raw = await this.prisma.adminEntity.findUnique({
      where: { userId: userId.value },
    });

    if (!raw) return null;

    const admin = AdminPersistenceMapper.toDomain(raw);
    this.trackState(admin);
    return admin;
  }

  async list(
    options: import('../../../domain/contracts/admin-repository.interface').AdminListOptions,
  ): Promise<{ items: Admin[]; total: number }> {
    const { page, limit, isActive, role, sortBy = 'createdAt', orderBy = 'desc' } = options;
    const skip = (page - 1) * limit;
    const where: any = {};

    if (isActive !== undefined) {
      where.isActive = isActive;
    }

    if (role) {
      where.role = role;
    }

    const [admins, total] = await Promise.all([
      this.prisma.adminEntity.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: orderBy },
      }),
      this.prisma.adminEntity.count({ where }),
    ]);

    return {
      items: admins.map((a) => {
        const domain = AdminPersistenceMapper.toDomain(a);
        this.trackState(domain);
        return domain;
      }),
      total,
    };
  }

  async findSubordinates(adminId: AdminId): Promise<Admin[]> {
    const subordinates = await this.prisma.adminEntity.findMany({
      where: { reportsToId: adminId.toString() },
    });

    return subordinates.map((s) => {
      const domain = AdminPersistenceMapper.toDomain(s);
      this.trackState(domain);
      return domain;
    });
  }

  async delete(id: AdminId, version: number): Promise<void> {
    await this.prisma.adminEntity.delete({
      where: { id: id.toString(), version },
    });
  }

  async exists(id: AdminId): Promise<boolean> {
    const count = await this.prisma.adminEntity.count({
      where: { id: id.toString() },
    });
    return count > 0;
  }
}
