import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { AdminDepartment } from '../../../domain/aggregates/admin-department.entity';
import { DepartmentId } from '../../../domain/value-objects/department-id.vo';
import { DepartmentPersistenceMapper } from '../mappers/department-persistence.mapper';
import { IDepartmentRepository } from '../../../domain/contracts/department-repository.interface';

@Injectable()
export class DepartmentRepository implements IDepartmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(department: AdminDepartment): Promise<void> {
    const data = DepartmentPersistenceMapper.toPersistence(department);
    const { id, version: _, ...updateData } = data;

    await this.prisma.adminDepartment.upsert({
      where: { id },
      update: {
        ...updateData,
        version: { increment: 1 }
      },
      create: {
        ...data,
        version: 1
      }
    });
  }

  async findById(id: DepartmentId): Promise<AdminDepartment | null> {
    const raw = await this.prisma.adminDepartment.findUnique({
      where: { id: id.toString() }
    });

    if (!raw) return null;

    return DepartmentPersistenceMapper.toDomain(raw);
  }

  async exists(id: DepartmentId): Promise<boolean> {
    const count = await this.prisma.adminDepartment.count({
      where: { id: id.toString() }
    });
    return count > 0;
  }
}
