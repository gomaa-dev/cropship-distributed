import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { CustomerType } from '@shared/domain/enums';
import {
  AwardLoyaltyPointsCommand,
  DeductLoyaltyPointsCommand,
  ChangeSubscriptionCommand,
  ChangeCustomerTypeCommand,
  CancelSubscriptionCommand,
} from '@modules/admin/application/commands/management/admin-customer.commands';

export class AwardLoyaltyPointsDto {
  @ApiProperty({ example: 500 })
  @IsInt()
  @Min(1)
  points: number;

  @ApiProperty({ example: 'Bonus for referring a friend' })
  @IsString()
  @IsNotEmpty()
  reason: string;

  @ApiPropertyOptional({ example: 'ORDER-123' })
  @IsString()
  @IsOptional()
  orderId?: string;

  toCommand(customerId: string): AwardLoyaltyPointsCommand {
    return {
      customerId,
      points: this.points,
      reason: this.reason,
      orderId: this.orderId,
    };
  }
}

export class DeductLoyaltyPointsDto {
  @ApiProperty({ example: 200 })
  @IsInt()
  @Min(1)
  points: number;

  @ApiProperty({ example: 'Reward redemption for discount' })
  @IsString()
  @IsNotEmpty()
  reason: string;

  toCommand(customerId: string): DeductLoyaltyPointsCommand {
    return {
      customerId,
      points: this.points,
      reason: this.reason,
    };
  }
}

export class ChangeSubscriptionDto {
  @ApiProperty({ example: 2 })
  @IsInt()
  @Min(1)
  newPlanId: number;

  toCommand(customerId: string): ChangeSubscriptionCommand {
    return {
      customerId,
      newPlanId: this.newPlanId,
    };
  }
}

export class ChangeCustomerTypeDto {
  @ApiProperty({ enum: CustomerType, example: 'BUSINESS' })
  @IsEnum(CustomerType)
  type: CustomerType;

  toCommand(customerId: string): ChangeCustomerTypeCommand {
    return {
      customerId,
      type: this.type,
    };
  }
}

export class CancelSubscriptionDto {
  @ApiPropertyOptional({ example: 'Customer requested cancellation' })
  @IsString()
  @IsOptional()
  reason?: string;

  toCommand(customerId: string): CancelSubscriptionCommand {
    return {
      customerId,
      reason: this.reason,
    };
  }
}