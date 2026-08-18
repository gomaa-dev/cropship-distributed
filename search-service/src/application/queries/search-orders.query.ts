import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { SearchOrdersDto } from '../../application/dtos/search-orders.dto';

@Injectable()
export class SearchOrdersQuery {
  constructor(private readonly prisma: PrismaService) {}

  async execute(dto: SearchOrdersDto, customerId?: string) {
    const { q, status, dateFrom, dateTo, page, limit } = dto;
    const offset = (page - 1) * limit;

    const where: any = {
      AND: [
        customerId ? { customerId } : {},
        status ? { status } : {},
        dateFrom || dateTo ? {
          orderDate: {
            gte: dateFrom,
            lte: dateTo,
          }
        } : {},
        q ? {
          OR: [
            { orderNumber: { contains: q, mode: 'insensitive' } },
            { 
              customer: {
                user: {
                  name: { contains: q, mode: 'insensitive' }
                }
              }
            },
            {
              items: {
                some: {
                  productName: { contains: q, mode: 'insensitive' }
                }
              }
            }
          ]
        } : {}
      ]
    };

    const [data, total] = await Promise.all([
      this.prisma.orderEntity.findMany({
        where,
        include: {
          customer: {
            include: {
              user: {
                select: { name: true }
              }
            }
          }
        },
        orderBy: { orderDate: 'desc' },
        skip: offset,
        take: limit,
      }),
      this.prisma.orderEntity.count({ where })
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      }
    };
  }
}


