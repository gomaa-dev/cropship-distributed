import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ICaseReadRepository } from '../../../domain/contracts/case-read-repository.interface';
import { CaseDtoMapper } from '../../../application/mappers/case-dto.mapper';
import { CaseResponseDto, CaseListResponseDto } from '../../../api/dtos/responses/case.dto';
import { CaseSearchCriteria } from '../../../application/queries/case-query.service';

@Injectable()
export class CaseReadRepository implements ICaseReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByAssigneeId(
    adminId: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<CaseListResponseDto> {
    const skip = (page - 1) * limit;
    const where = { assignedToId: adminId };

    const [cases, total] = await Promise.all([
      this.prisma.adminCase.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { assignedTo: true, department: true },
      }),
      this.prisma.adminCase.count({ where }),
    ]);

    return {
      items: cases.map((c) => CaseDtoMapper.toResponse(c)),
      total,
      page,
      limit,
    };
  }

  async findActiveByAssigneeIds(ids: string[]): Promise<CaseResponseDto[]> {
    const cases = await this.prisma.adminCase.findMany({
      where: {
        assignedToId: { in: ids },
        status: { notIn: ['CLOSED', 'CANCELLED'] },
      },
      orderBy: { priority: 'desc' },
      include: { assignedTo: true, department: true },
    });

    return cases.map((c) => CaseDtoMapper.toResponse(c));
  }

  async getById(id: string): Promise<CaseResponseDto | null> {
    const adminCase = await this.prisma.adminCase.findUnique({
      where: { id },
      include: {
        department: true,
        assignedTo: true,
        createdBy: true,
        comments: true,
        statusHistory: true,
      },
    });
    return adminCase ? CaseDtoMapper.toResponse(adminCase) : null;
  }

  async search(criteria: CaseSearchCriteria): Promise<CaseListResponseDto> {
    const { status, type, assignedToId, departmentId, query: textQuery, page = 1, limit = 10 } = criteria;
    const skip = (page - 1) * limit;
    
    const where: any = {};
    if (status) where.status = status;
    if (type) where.type = type;
    if (assignedToId) where.assignedToId = assignedToId;
    if (departmentId) where.departmentId = departmentId;
    if (textQuery) {
      where.OR = [
        { title: { contains: textQuery, mode: 'insensitive' } },
        { caseNumber: { contains: textQuery, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.adminCase.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { assignedTo: true, department: true },
      }),
      this.prisma.adminCase.count({ where }),
    ]);

    return {
      items: items.map((i) => CaseDtoMapper.toResponse(i)),
      total,
      page,
      limit,
    };
  }
}
