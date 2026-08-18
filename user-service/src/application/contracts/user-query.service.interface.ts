import {
  UserCompleteDto,
  UserIdentityDto,
  UserListDto,
  UserPublicDto,
} from '@shared/contracts/user/api/user-api.interface';
import { PaginatedResult } from '@shared/common/utils/pagination/types/pagination.types';
import { UserRole } from '@shared/domain/enums';

import { UserId } from '@user/domain/value-objects/user-id.vo';

import { NotificationSettingsDto } from '@shared/contracts/notification/notification-settings.read-repository.interface';
import { ListUsersQuery } from '../queries/list-users.query';

export abstract class IUserQueryService {
  abstract findIdentityById(userId: UserId): UserIdentityDto | Promise<UserIdentityDto | null>;
  abstract findCompleteById(userId: UserId): UserCompleteDto | Promise<UserCompleteDto | null>;
  abstract getCompleteById(userId: UserId): Promise<UserCompleteDto>;
  abstract findCompleteByCustomerId(customerId: string): Promise<UserCompleteDto | null>;
  abstract findCompleteBySupplierId(supplierId: string): Promise<UserCompleteDto | null>;
  abstract findCompleteByDriverId(driverId: string): Promise<UserCompleteDto | null>;
  abstract findCompleteByEmail(email: string): Promise<UserCompleteDto | null>;
  abstract findCompleteByPhone(phoneNumber: string): Promise<UserCompleteDto | null>;
  abstract getRole(userId: UserId): Promise<UserRole>;
  abstract getNotificationSettings(userId: UserId): Promise<NotificationSettingsDto>;
  abstract getPublicById(userId: UserId): Promise<UserPublicDto>;
  abstract findPublicByEmail(email: string): Promise<UserPublicDto | null>;
  abstract getPublicByEmail(email: string): Promise<UserPublicDto>;
  abstract findIdentityByEmail(email: string): Promise<UserIdentityDto | null>;
  abstract findIdentityByPhoneNumber(phoneNumber: string): Promise<UserIdentityDto | null>;
  abstract list(query: ListUsersQuery): Promise<PaginatedResult<UserListDto>>;
}





