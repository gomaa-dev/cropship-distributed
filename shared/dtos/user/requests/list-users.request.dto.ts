import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { ToLowerCase } from '@shared/common/transformers/to-lower.transformer';
import { PaginationDto } from '@shared/common/utils/pagination/dtos/pagination.dto';
import { UserRole } from '@shared/domain/enums';

import { ToBoolean } from '@shared/common/transformers/to-boolean.transformer';

import { ListUsersQuery } from '@modules/user/application/queries/list-users.query';

export class ListUsersRequestDto extends PaginationDto {
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @ApiPropertyOptional({ description: 'Filter by email verification status' })
  @IsOptional()
  @ToBoolean()
  @IsBoolean()
  emailVerified?: boolean;

  @ApiPropertyOptional({ description: 'Filter by active status' })
  @IsOptional()
  @ToBoolean()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsString()
  @MinLength(2)
  search?: string;

  @IsOptional()
  @IsDateString()
  createdAfter?: string;

  @IsOptional()
  @IsDateString()
  createdBefore?: string;

  @ApiPropertyOptional({
    description: 'Sort field',
    enum: ['createdAt', 'email', 'name'],
  })
  @IsOptional()
  @IsEnum(['createdAt', 'updatedAt', 'email', 'name'])
  sortBy?: string = 'createdAt';

  @ApiPropertyOptional({
    description: 'Sort order',
    enum: ['asc', 'desc'],
  })
  @IsOptional()
  @ToLowerCase()
  @IsEnum(['asc', 'desc'])
  orderBy?: 'asc' | 'desc' = 'desc';

  toQuery(): ListUsersQuery {
    return {
      page: this.page,
      limit: this.limit,
      role: this.role,
      isActive: this.isActive,
      emailVerified: this.emailVerified,
      search: this.search,
      createdAfter: this.createdAfter,
      createdBefore: this.createdBefore,
      sortBy: this.sortBy,
      orderBy: this.orderBy,
    };
  }
}
