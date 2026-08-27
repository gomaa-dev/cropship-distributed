import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DeliveryType } from '@shared/domain/enums/prisma-enums';

export class DeliveryOptionResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty({ enum: DeliveryType })
  type: DeliveryType;

  @ApiProperty()
  displayNameEn: string;

  @ApiProperty()
  displayNameAr: string;

  @ApiProperty()
  feeCents: number;

  @ApiPropertyOptional({ nullable: true })
  minimumOrderCents: number | null;

  @ApiPropertyOptional({ nullable: true })
  etaHours: number | null;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  displayOrder: number;

  static fromEntity(entity: any): DeliveryOptionResponseDto {
    return {
      id: entity.id,
      type: entity.type as DeliveryType,
      displayNameEn: entity.displayNameEn,
      displayNameAr: entity.displayNameAr,
      feeCents: Number(entity.feeCents),
      minimumOrderCents: entity.minimumOrderCents !== null ? Number(entity.minimumOrderCents) : null,
      etaHours: entity.etaHours,
      isActive: entity.isActive,
      displayOrder: entity.displayOrder,
    };
  }
}
