import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { IDepartmentReadRepository, DepartmentResponseDto } from '../../../domain/contracts/department-read-repository.interface';

@Injectable()
export class DepartmentReadRepository implements IDepartmentReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async list(): Promise<DepartmentResponseDto[]> {
    const raw = await this.prisma.adminDepartment.findMany();
    return raw.map(r => this.mapToDto(r));
  }

  async getById(id: string): Promise<DepartmentResponseDto | null> {
    const raw = await this.prisma.adminDepartment.findUnique({
      where: { id },
    });
    return raw ? this.mapToDto(raw) : null;
  }

  private mapToDto(raw: any): DepartmentResponseDto {
    return {
      id: raw.id,
      name: raw.name,
      description: raw.description,
      escalationTimeoutMinutes: raw.escalationTimeoutMinutes,
      isActive: raw.isActive,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    };
  }
}
