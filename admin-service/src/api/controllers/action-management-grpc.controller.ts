import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AdminQueryService } from '../../application/queries/admin-query.service';
import { ActionListQueryDto } from '@shared/dtos/admin/requests/action-list.query.dto';

@Controller()
export class ActionManagementGrpcController {
  constructor(private readonly adminQueryService: AdminQueryService) {}

  @GrpcMethod('AdminService', 'ActionManagementGetActions')
  async getActions(data: ActionListQueryDto) {
    return this.adminQueryService.getActions(data);
  }
}
