import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';

/**
 * Create Cart Request DTO
 * Defines the contract for cart creation
 */
export class CreateCartRequestDto {
  @ApiProperty({
    description: 'The ID of the customer who owns the cart',
    required: false,
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsOptional()
  @IsUUID()
  readonly customerId?: string;
}