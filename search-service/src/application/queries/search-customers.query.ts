import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';

@Injectable()
export class SearchCustomersQuery {
  constructor(private readonly prisma: PrismaService) {}

  async execute(dto: any) {
    const { q, page = 1, limit = 20 } = dto;
    const offset = (page - 1) * limit;

    const where: any = q ? {
      OR: [
        { user: { name: { contains: q, mode: 'insensitive' } } },
        { user: { email: { contains: q, mode: 'insensitive' } } },
        // Add more fields if necessary, like phone number from user profile
      ]
    } : {};

    const [data, total] = await Promise.all([
      this.prisma.customerEntity.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              name: true,
              isActive: true,
            }
          }
        },
        skip: offset,
        take: Number(limit),
      }),
      this.prisma.customerEntity.count({ where })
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

