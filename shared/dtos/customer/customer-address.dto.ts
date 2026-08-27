import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { AddressType, UserCountry } from '@shared/domain/enums';
import { AddAddressCommand } from '@modules/customer/application/commands/add-address.command';
import { UpdateAddressCommand } from '@modules/customer/application/commands/update-address.command';

export class CreateAddressDto {
  @ApiProperty({ enum: AddressType })
  @IsEnum(AddressType)
  type: AddressType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  label?: string;

  @ApiProperty()
  @IsString()
  street: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  buildingNo?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  floor?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  landmark?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty()
  @IsString()
  city: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  state?: string;

  @ApiProperty({ enum: UserCountry })
  @IsEnum(UserCountry)
  country: UserCountry;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  postalCode?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  latitude?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  longitude?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;

  toCommand(customerId: string): AddAddressCommand {
    return {
      customerId,
      type: this.type,
      label: this.label,
      street: this.street,
      buildingNo: this.buildingNo,
      floor: this.floor,
      landmark: this.landmark,
      notes: this.notes,
      city: this.city,
      state: this.state,
      country: this.country,
      postalCode: this.postalCode,
      latitude: this.latitude,
      longitude: this.longitude,
      isDefault: this.isDefault,
    };
  }
}

export class UpdateAddressDto {
  @ApiPropertyOptional({ enum: AddressType })
  @IsOptional()
  @IsEnum(AddressType)
  type?: AddressType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  label?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  street?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  buildingNo?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  floor?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  landmark?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  city?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  state?: string | null;

  @ApiPropertyOptional({ enum: UserCountry })
  @IsOptional()
  @IsEnum(UserCountry)
  country?: UserCountry;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  postalCode?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  latitude?: number | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  longitude?: number | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;

  toCommand(customerId: string, addressId: string): UpdateAddressCommand {
    return {
      customerId,
      addressId,
      type: this.type,
      label: this.label,
      street: this.street,
      buildingNo: this.buildingNo,
      floor: this.floor,
      landmark: this.landmark,
      notes: this.notes,
      city: this.city,
      state: this.state,
      country: this.country,
      postalCode: this.postalCode,
      latitude: this.latitude,
      longitude: this.longitude,
    };
  }
}
