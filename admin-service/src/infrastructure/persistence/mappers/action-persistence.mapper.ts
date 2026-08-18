import { AdminActionSchema } from 'generated/zod';
import { ActionType } from '@shared/domain/enums';

import { AdminId } from '@admin/domain/value-objects/admin-id.vo';
import { AdminAction, AdminActionProps } from '../../../domain/aggregates/admin-action.entity';

export class ActionPersistenceMapper {
  static toDomain(raw: unknown): AdminAction {
    const validated = AdminActionSchema.parse(raw);

    const props: AdminActionProps = {
      id: validated.id,
      adminId: AdminId.fromString(validated.adminId),
      actionType: validated.actionType as ActionType,
      targetType: validated.targetType,
      targetId: validated.targetId,
      reason: validated.reason,
      metadata:
        typeof validated.metadata === 'object' && validated.metadata !== null
          ? (validated.metadata as Record<string, any>)
          : null,
      ipAddress: validated.ipAddress,
      userAgent: validated.userAgent,
      success: (validated as { success?: boolean }).success ?? true,
      errorMessage: (validated as { errorMessage?: string | null }).errorMessage || null,
      createdAt: validated.createdAt,
    };

    return AdminAction.rehydrate(props);
  }

  static toPersistence(action: AdminAction): Record<string, any> {
    return {
      id: action.id,
      adminId: action.adminId.toString(),
      actionType: action.actionType,
      targetType: action.targetType,
      targetId: action.targetId,
      reason: action.reason,
      metadata: action.metadata,
      ipAddress: action.ipAddress,
      userAgent: action.userAgent,
      success: action.success,
      errorMessage: action.errorMessage,
      createdAt: action.createdAt,
    };
  }
}
