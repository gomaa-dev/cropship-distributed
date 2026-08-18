import { Injectable } from '@nestjs/common';

import { ActionListQueryDto } from '../../application/dtos/requests/action-list.query.dto';
import { ListAdminsQueryDto } from '../../application/dtos/requests/admin-list.query.dto';
import { AdminActionListResponseDto } from '../../application/dtos/responses/action.dto';
import { AdminListResponseDto, AdminResponseDto } from '../../application/dtos/responses/admin.dto';
import {
  ActionQueryParams,
  IAdminActionReadRepository,
} from '../../domain/contracts/action-read-repository.interface';
import { IAdminReadRepository } from '../../domain/contracts/admin-read-repository.interface';
import { ICaseReadRepository } from '../../domain/contracts/case-read-repository.interface';

@Injectable()
export class AdminQueryService {
  constructor(
    private readonly adminReadRepo: IAdminReadRepository,
    private readonly actionReadRepo: IAdminActionReadRepository,
    private readonly caseReadRepo: ICaseReadRepository,
  ) {}

  async getById(id: string): Promise<AdminResponseDto> {
    return this.adminReadRepo.getById(id);
  }

  async getByUserId(userId: string): Promise<AdminResponseDto | null> {
    return this.adminReadRepo.getByUserId(userId);
  }

  async getAdmins(query: ListAdminsQueryDto): Promise<AdminListResponseDto> {
    return this.adminReadRepo.list(query);
  }

  async getSubordinates(adminId: string): Promise<AdminResponseDto[]> {
    return this.adminReadRepo.findSubordinates(adminId);
  }

  async getTeamCases(adminId: string) {
    const subordinates = await this.adminReadRepo.findSubordinates(adminId);
    const ids = [adminId, ...subordinates.map((s) => s.id)];

    return this.caseReadRepo.findActiveByAssigneeIds(ids);
  }

  async getActions(query: ActionListQueryDto): Promise<AdminActionListResponseDto> {
    const params: ActionQueryParams = {
      adminId: query.adminId,
      actionType: query.actionType,
      from: query.from ? new Date(query.from) : undefined,
      page: query.page,
      limit: query.limit,
    };
    return this.actionReadRepo.findByParams(params);
  }

  async getAdminActions(
    adminId: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<AdminActionListResponseDto> {
    return this.actionReadRepo.findByParams({ adminId, page, limit });
  }

  async getCases(adminId: string, page: number = 1, limit: number = 10) {
    return this.caseReadRepo.findByAssigneeId(adminId, page, limit);
  }
}


