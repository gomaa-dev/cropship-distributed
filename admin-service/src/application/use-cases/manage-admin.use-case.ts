import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IAdminRepository } from '../../domain/contracts/admin.repository.interface';
import { ADMIN_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { Admin } from '../../domain/aggregates/admin.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ManageAdminUseCase {
  constructor(
    @Inject(ADMIN_REPO_TOKEN) private readonly adminRepo: IAdminRepository,
  ) {}

  async createAdmin(dto: { userId: string; displayName: string; role: string; departmentId?: string; permissions?: string[] }): Promise<Admin> {
    const admin = Admin.create({
      id: uuidv4(),
      userId: dto.userId as any,
      displayName: dto.displayName,
      role: dto.role || 'ADMIN',
      permissions: dto.permissions || [],
      departmentId: dto.departmentId || 'GENERAL',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await this.adminRepo.save(admin);
    return admin;
  }

  async deactivateAdmin(adminId: string): Promise<void> {
    const admin = await this.adminRepo.findById(adminId);
    if (!admin) throw new NotFoundException('Admin not found');
    admin.deactivate();
    await this.adminRepo.save(admin);
  }

  async updateRole(adminId: string, role: string, permissions?: string[]): Promise<Admin> {
    const admin = await this.adminRepo.findById(adminId);
    if (!admin) throw new NotFoundException('Admin not found');
    (admin as any).role = role;
    if (permissions) (admin as any).permissions = permissions;
    await this.adminRepo.save(admin);
    return admin;
  }
}





