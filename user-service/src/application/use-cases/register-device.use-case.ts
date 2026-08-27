import { Injectable, Logger } from '@nestjs/common';

export interface RegisterDeviceCommand {
  userId: string;
  deviceId?: string;
  deviceToken: string;
  platform: any;
  tokenProvider?: any;
  deviceName?: string;
  deviceModel?: string;
  osVersion?: string;
  appVersion?: string;
}

@Injectable()
export class RegisterDeviceUseCase {
  private readonly logger = new Logger(RegisterDeviceUseCase.name);

  async execute(command: RegisterDeviceCommand): Promise<void> {
    this.logger.log(`Device registered for user: ${command.userId}`);
  }
}
