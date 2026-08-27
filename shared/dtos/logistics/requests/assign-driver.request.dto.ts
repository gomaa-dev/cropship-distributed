import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsUUID } from 'class-validator';

export class AssignDriverRequestDto {
  @ApiProperty()
  @IsUUID()
  @IsNotEmpty()
  orderId: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  destinationLat: number;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  destinationLng: number;

  @ApiProperty()
  @IsNotEmpty()
  deliveryAddressSnapshot: any;
}
