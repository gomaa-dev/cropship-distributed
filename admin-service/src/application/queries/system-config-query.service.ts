import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { ListConfigQueryDto } from '../../application/dtos/requests/list-config.query.dto';
import { ConfigEntryResponseDto } from '../../application/dtos/responses/config-entry.response.dto';
import { UserCountry, SystemConfigValueType } from '@shared/domain/enums';

@Injectable()
export class SystemConfigQueryService {
  constructor(private readonly prisma: PrismaService) {}

  async list(query: ListConfigQueryDto): Promise<ListResult<ConfigEntryResponseDto>> {
    const where: Prisma.SystemConfigEntityWhereInput = {};

    if (query.key) {
      where.key = {
        startsWith: query.key,
        mode: 'insensitive',
      };
    }

    if (query.country !== undefined) {
      where.country = query.country;
    }

    if (query.isActive !== undefined) {
      where.isActive = query.isActive;
    }

    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;

    const sortBy = query.sortBy ?? 'key';
    const sortOrder = query.sortOrder ?? 'asc';

    const [items, total] = await Promise.all([
      this.prisma.systemConfigEntity.findMany({
        where,
        ...PrismaUtil.paginate(page, pageSize),
        orderBy: { [sortBy]: sortOrder },
      }),
      this.prisma.systemConfigEntity.count({ where }),
    ]);

    return {
      items: items.map((item) => ({
        id: item.id,
        key: item.key,
        country: item.country as UserCountry | null,
        description: item.description,
        valueType: item.valueType as SystemConfigValueType,
        valueAmountCents: item.valueAmountCents !== null ? item.valueAmountCents.toString() : null,
        valueInt: item.valueInt,
        valueBoolean: item.valueBoolean,
        valueJson: item.valueJson,
        isActive: item.isActive,
        createdAt: item.createdAt.toISOString(),
        updatedAt: item.updatedAt.toISOString(),
        version: item.version,
      })),
      total,
    };
  }

  async findById(id: string): Promise<ConfigEntryResponseDto | null> {
    const item = await this.prisma.systemConfigEntity.findUnique({
      where: { id },
    });

    if (!item) return null;

    return {
      id: item.id,
      key: item.key,
      country: item.country as UserCountry | null,
      description: item.description,
      valueType: item.valueType as SystemConfigValueType,
      valueAmountCents: item.valueAmountCents !== null ? item.valueAmountCents.toString() : null,
      valueInt: item.valueInt,
      valueBoolean: item.valueBoolean,
      valueJson: item.valueJson,
      isActive: item.isActive,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
      version: item.version,
    };
  }

  async getPublicConfig(country?: UserCountry | null): Promise<Record<string, unknown>> {
    const publicKeys = ['MINIMUM_ORDER_AMOUNT'];

    const items = await this.prisma.systemConfigEntity.findMany({
      where: {
        key: { in: publicKeys },
        isActive: true,
      },
    });

    const result: Record<string, unknown> = {};

    for (const key of publicKeys) {
      let match = items.find(
        (item) =>
          item.key === key &&
          item.country === country &&
          country !== undefined &&
          country !== null,
      );
      if (!match) {
        match = items.find((item) => item.key === key && item.country === null);
      }

      if (match) {
        if (match.valueType === 'AMOUNT_CENTS') {
          result[key] = match.valueAmountCents !== null ? match.valueAmountCents.toString() : null;
        } else if (match.valueType === 'INTEGER') {
          result[key] = match.valueInt;
        } else if (match.valueType === 'BOOLEAN') {
          result[key] = match.valueBoolean;
        } else if (match.valueType === 'JSON') {
          result[key] = match.valueJson;
        }
      }
    }

    return result;
  }
}



