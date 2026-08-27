import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { DevicePlatform } from '@shared/domain/enums';
import { TokenProvider } from '@modules/user/domain/enums/token-provider.enum';
import { RegisterDeviceCommand } from '@modules/user/application/use-cases/register-device.use-case';

export class RegisterDeviceRequestDto {
  @ApiProperty({
    example: 'android-id-123',
    description: 'Unique physical device identifier',
    required: false,
  })
  @IsString()
  @IsOptional()
  deviceId?: string;

  @ApiProperty({
    example: 'fcm-token-123',
    description: 'FCM or APNs device token',
  })
  @IsString()
  @IsNotEmpty()
  deviceToken: string;

  @ApiProperty({
    enum: DevicePlatform,
    example: DevicePlatform.ANDROID,
  })
  @IsEnum(DevicePlatform)
  @IsNotEmpty()
  platform: DevicePlatform;

  @ApiProperty({
    enum: TokenProvider,
    example: TokenProvider.FCM,
    required: false,
    default: TokenProvider.FCM,
  })
  @IsEnum(TokenProvider)
  @IsOptional()
  tokenProvider?: TokenProvider;

  @ApiProperty({ example: 'Galaxy S24', required: false })
  @IsString()
  @IsOptional()
  deviceName?: string;

  @ApiProperty({ example: 'SM-G998B', required: false })
  @IsString()
  @IsOptional()
  deviceModel?: string;

  @ApiProperty({ example: 'Android 14', required: false })
  @IsString()
  @IsOptional()
  osVersion?: string;

  @ApiProperty({ example: '1.2.3', required: false })
  @IsString()
  @IsOptional()
  appVersion?: string;

  toCommand(userId: string): RegisterDeviceCommand {
    return {
      userId,
      deviceId: this.deviceId,
      deviceToken: this.deviceToken,
      platform: this.platform,
      tokenProvider: this.tokenProvider,
      deviceName: this.deviceName,
      deviceModel: this.deviceModel,
      osVersion: this.osVersion,
      appVersion: this.appVersion,
    };
  }
}
