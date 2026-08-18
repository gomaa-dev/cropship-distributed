import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { IDepartmentRepository } from '../../domain/contracts/department.repository.interface';
import { DEPARTMENT_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { AdminDepartment } from '../../domain/aggregates/admin-department.entity';
import { v4 as uuidv4 } from 'uuid';
import { DepartmentId } from '@admin/domain/value-objects/admin-id.vo';

@Injectable()
export class CreateDepartmentUseCase {
  constructor(
    @Inject(DEPARTMENT_REPO_TOKEN) private readonly deptRepo: IDepartmentRepository,
  ) {}

  async execute(dto: { name: string; description?: string; escalationTimeoutMinutes?: number }) {
    const dept = AdminDepartment.create({} as any, {
      
      name: dto.name,
      description: dto.description || '',
      escalationTimeoutMinutes: dto.escalationTimeoutMinutes || 60,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await this.deptRepo.save(dept);
    return dept;
  }
}

@Injectable()
export class UpdateDepartmentUseCase {
  constructor(
    @Inject(DEPARTMENT_REPO_TOKEN) private readonly deptRepo: IDepartmentRepository,
  ) {}

  async execute(dto: { id: string; name?: string; description?: string; escalationTimeoutMinutes?: number }) {
    const dept = await this.deptRepo.findById(new DepartmentId(dto.id as any));
    if (!dept) throw new NotFoundException('Department not found');
    if (dto.name !== undefined) (dept as any).name = dto.name;
    if (dto.description !== undefined) (dept as any).description = dto.description;
    if (dto.escalationTimeoutMinutes !== undefined) (dept as any).escalationTimeoutMinutes = dto.escalationTimeoutMinutes;
    (dept as any).updatedAt = new Date();
    await this.deptRepo.save(dept);
    return dept;
  }
}






