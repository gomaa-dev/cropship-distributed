import { Injectable, Logger } from '@nestjs/common';

import { UserId } from '@shared/domain/value-object/user-id.vo';
import { ICacheService } from '@shared/modules/cache/interfaces/cache.service.interface';

import { InvalidCodeException } from '../../domain/exceptions/auth.exceptions';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';

@Injectable()
export class CompletePhoneUpdateUseCase {
  protected readonly logger = new Logger(CompletePhoneUpdateUseCase.name);

  constructor(
    private readonly userGateway: IAuthUserGateway,
    private readonly cacheService: ICacheService,
  ) {}

  async execute(userId: UserId, code: string): Promise<void> {
    const cacheKey = `phone_verification:${userId.value}`;
    const cachedData = await this.cacheService.get(cacheKey);

    if (!cachedData) {
      this.logger.warn({ value: userId.value }, `Phone verification expired or not found for user ${userId.value}`);
      throw new InvalidCodeException();
    }

    const { phoneNumber, code: storedCode } = JSON.parse(cachedData);

    if (code !== storedCode) {
      this.logger.warn({ value: userId.value }, `Invalid OTP attempt for user ${userId.value}`);
      throw new InvalidCodeException();
    }

    // Update the user's phoneNumber in the database
    await this.userGateway.updatePhoneNumber(userId, phoneNumber);

    // Also mark as verified
    await this.userGateway.markPhoneAsVerified(userId);

    // Delete the OTP record from the store
    await this.cacheService.delete(cacheKey);

    this.logger.log({ value: userId.value, phoneNumber }, `Phone updated and verified for user ${userId.value} to ${phoneNumber}`);
  }
}
