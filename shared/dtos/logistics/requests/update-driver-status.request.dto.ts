import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';
import { DriverStatus } from '@shared/domain/enums/prisma-enums';

export class UpdateDriverStatusRequestDto {
  @ApiProperty({ enum: DriverStatus })
  @IsEnum(DriverStatus)
  @IsNotEmpty()
  status: DriverStatus;
}
