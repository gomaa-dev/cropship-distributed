import { Injectable } from '@nestjs/common';

import { AdminRole } from '@shared/domain/enums';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { ListAdminsQueryDto } from '../../../api/dtos/requests/admin-list.query.dto';
import { AdminListResponseDto, AdminResponseDto } from '../../../api/dtos/responses/admin.dto';
import { AdminDtoMapper } from '../../../application/mappers/admin-dto.mapper';
import { IAdminReadRepository } from '../../../domain/contracts/admin-read-repository.interface';
import { AdminNotFoundException } from '../../../domain/exceptions/admin.exceptions';

@Injectable()
export class AdminReadRepository implements IAdminReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getById(id: string): Promise<AdminResponseDto> {
    const admin = await this.prisma.adminEntity.findUnique({
      where: { id },
      include: {
        department: true,
        reportsTo: true,
      },
    });

    if (!admin) {
      throw new AdminNotFoundException(id);
    }

    return AdminDtoMapper.toResponse(admin);
  }

  async getByUserId(userId: string): Promise<AdminResponseDto | null> {
    const admin = await this.prisma.adminEntity.findUnique({
      where: { userId },
      include: {
        department: true,
        reportsTo: true,
      },
    });

    if (!admin) return null;

    return AdminDtoMapper.toResponse(admin);
  }

  async list(query: ListAdminsQueryDto): Promise<AdminListResponseDto> {
    const {
      page = 1,
      limit = 10,
      isActive,
      sortBy = 'createdAt',
      orderBy = 'desc',
      role,
      search,
    } = query;
    const skip = (page - 1) * limit;
    const where: any = {};

    if (isActive !== undefined) {
      where.isActive = isActive;
    }

    if (role) {
      where.role = role;
    }

    if (search) {
      where.OR = [
        { displayName: { contains: search, mode: 'insensitive' } },
        { user: { email: { contains: search, mode: 'insensitive' } } },
      ];
    }

    const [admins, total] = await Promise.all([
      this.prisma.adminEntity.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: orderBy },
        include: {
          department: true,
          reportsTo: true,
          user: { select: { email: true } },
        },
      }),
      this.prisma.adminEntity.count({ where }),
    ]);

    return {
      items: admins.map((a) => AdminDtoMapper.toResponse(a)),
      total,
      page,
      limit,
    };
  }

  async findSubordinates(adminId: string): Promise<AdminResponseDto[]> {
    const subordinates = await this.prisma.adminEntity.findMany({
      where: { reportsToId: adminId },
      include: { department: true, reportsTo: true },
    });
    return subordinates.map((s) => AdminDtoMapper.toResponse(s));
  }
}
