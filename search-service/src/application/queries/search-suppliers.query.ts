import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

@Injectable()
export class SearchSuppliersQuery {
  constructor(private readonly prisma: PrismaService) {}

  async execute(dto: any) {
    const { q, page = 1, limit = 20 } = dto;
    const offset = (page - 1) * limit;

    const where: any = q ? {
      OR: [
        { businessName: { contains: q, mode: 'insensitive' } },
        { contactEmail: { contains: q, mode: 'insensitive' } },
        { contactPhone: { contains: q, mode: 'insensitive' } },
      ]
    } : {};

    const [data, total] = await Promise.all([
      this.prisma.supplierEntity.findMany({
        where,
        skip: offset,
        take: Number(limit),
      }),
      this.prisma.supplierEntity.count({ where })
    ]);

    return {
      data,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      }
    };
  }
}

