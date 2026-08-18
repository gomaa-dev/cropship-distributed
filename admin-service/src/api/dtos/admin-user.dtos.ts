import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class SuspendUserDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsUUID()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ example: 'Policy violation: repeated late cancellations' })
  @IsString()
  @IsNotEmpty()
  reason: string;

  @ApiProperty({ example: 'See investigation report #456', required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}

export class ReactivateUserDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsUUID()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ example: 'Suspension period ended', required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}

export class VerifySupplierDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsUUID()
  @IsNotEmpty()
  supplierId: string;

  @ApiProperty({ example: 'Documents verified and farm visit completed', required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}
