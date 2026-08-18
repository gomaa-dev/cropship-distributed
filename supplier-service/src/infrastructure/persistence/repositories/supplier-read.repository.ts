import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { ISupplierReadRepository, SupplierSearchCriteria } from '../../../application/queries/supplier.queries';
import { SupplierResponseDto } from '../../../application/dtos/responses/supplier.response.dto';
import { SupplierPersistenceMapper } from '../mappers/supplier-persistence.mapper';
import { SupplierDtoMapper } from '../../../application/mappers/supplier-dto.mapper';

@Injectable()
export class SupplierReadRepository implements ISupplierReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async search(criteria: SupplierSearchCriteria): Promise<ListResult<SupplierResponseDto>> {
    const where = this.buildWhere(criteria);
    const orderBy = PrismaUtil.toOrderBy(criteria.sortBy || 'createdAt', criteria.sortOrder || 'desc');

    const [raw, total] = await Promise.all([
      this.prisma.supplierEntity.findMany({
        where,
        orderBy,
        ...PrismaUtil.paginate(criteria.page, criteria.limit),
      }),
      this.prisma.supplierEntity.count({ where }),
    ]);

    // Map through persistence mapper first to get domain entities (for type-specific mapping)
    // and then to response DTOs
    const domainEntities = raw.map(r => SupplierPersistenceMapper.toDomain(r));
    const items = domainEntities.map(d => SupplierDtoMapper.toResponse(d));

    return { items, total };
  }

  async count(criteria: Partial<SupplierSearchCriteria>): Promise<number> {
    const where = this.buildWhere(criteria);
    return this.prisma.supplierEntity.count({ where });
  }

  private buildWhere(criteria: Partial<SupplierSearchCriteria>): Prisma.SupplierEntityWhereInput {
    const where: Prisma.SupplierEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
    };

    if (criteria.type) {
      where.type = criteria.type;
    }

    if (criteria.isVerified !== undefined) {
      where.isVerified = criteria.isVerified;
    }

    if (criteria.query) {
      where.OR = [
        { businessName: PrismaUtil.toSearch(criteria.query) },
        { location: PrismaUtil.toSearch(criteria.query) },
      ];
    }

    return where;
  }
}


