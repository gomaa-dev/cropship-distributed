import { ActionType } from '../enums/action-type.enum';

import { AdminActionListResponseDto } from '../../api/dtos/responses/action.dto';

export interface ActionQueryParams {
  adminId?: string;
  actionType?: ActionType;
  from?: Date;
  page?: number;
  limit?: number;
}

export abstract class IAdminActionReadRepository {
  abstract findByParams(params: ActionQueryParams): Promise<AdminActionListResponseDto>;
}




