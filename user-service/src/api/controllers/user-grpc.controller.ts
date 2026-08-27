import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { RegisterDeviceUseCase } from '../../application/use-cases/register-device.use-case';
import { DeactivateDeviceUseCase } from '../../application/use-cases/deactivate-device.use-case';
import { RegisterDeviceRequestDto } from '@shared/dtos/user/requests/register-device.request.dto';

export interface UserUnregisterPayload {
  userId: string;
  deviceId: string;
}

@Controller()
export class UserGrpcController {
  constructor(
    private readonly registerDeviceUseCase: RegisterDeviceUseCase,
    private readonly deactivateDeviceUseCase: DeactivateDeviceUseCase,
  ) {}

  @GrpcMethod('UserService', 'UserRegister')
  async register(data: RegisterDeviceRequestDto & { userId: string }): Promise<void> {
    await this.registerDeviceUseCase.execute({
      userId: data.userId,
      deviceId: data.deviceId,
      deviceToken: data.deviceToken,
      platform: data.platform,
      tokenProvider: data.tokenProvider,
      deviceName: data.deviceName,
      deviceModel: data.deviceModel,
      osVersion: data.osVersion,
      appVersion: data.appVersion,
    });
  }

  @GrpcMethod('UserService', 'UserUnregister')
  async unregister(data: UserUnregisterPayload): Promise<void> {
    await this.deactivateDeviceUseCase.execute(data.userId, data.deviceId);
  }
}
