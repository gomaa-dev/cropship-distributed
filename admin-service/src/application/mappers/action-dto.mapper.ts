import { AdminAction } from '../../domain/aggregates/admin-action.entity';
import { AdminActionResponseDto } from '../../application/dtos/responses/action.dto';

export class ActionDtoMapper {
  static toResponse(action: any): AdminActionResponseDto {
    const data = action instanceof AdminAction ? action.toObject() : action;

    return {
      id: data.id,
      adminId: data.adminId.toString(),
      actionType: data.actionType,
      targetType: data.targetType,
      targetId: data.targetId,
      reason: data.reason,
      metadata: data.metadata,
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
      success: data.success,
      errorMessage: data.errorMessage,
      createdAt: data.createdAt,
    };
  }
}


