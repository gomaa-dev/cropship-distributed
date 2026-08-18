import { Injectable } from '@nestjs/common';

import { PrismaService } from '@shared/modules/database/prisma.service';

import { AdminActionListResponseDto } from '../../../api/dtos/responses/action.dto';
import { ActionDtoMapper } from '../../../application/mappers/action-dto.mapper';
import {
  ActionQueryParams,
  IAdminActionReadRepository,
} from '../../../domain/contracts/action-read-repository.interface';

@Injectable()
export class AdminActionReadRepository implements IAdminActionReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByParams(params: ActionQueryParams): Promise<AdminActionListResponseDto> {
    const { adminId, actionType, from, page = 1, limit = 10 } = params;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (adminId) where.adminId = adminId;
    if (actionType) where.actionType = actionType;
    if (from) where.createdAt = { gte: from };

    const [actions, total] = await Promise.all([
      this.prisma.adminAction.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.adminAction.count({ where }),
    ]);

    return {
      items: actions.map((a) => ActionDtoMapper.toResponse(a)),
      total,
      page,
      limit,
    };
  }
}
