import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class DeactivateDeviceUseCase {
  private readonly logger = new Logger(DeactivateDeviceUseCase.name);

  async execute(userId: string, deviceId: string): Promise<void> {
    this.logger.log(`Device deactivated for user: ${userId}, deviceId: ${deviceId}`);
  }
}
