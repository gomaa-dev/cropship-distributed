import { Injectable, Logger } from '@nestjs/common';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { ICacheService } from '@shared/modules/cache/interfaces/cache.service.interface';
import { PhoneVerificationRequestedEvent } from '../../domain/events/phone-verification-requested.event';
import { PhoneNumberAlreadyTakenException } from '../../domain/exceptions/auth.exceptions';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { IOTPService } from '../contracts/otp.service.interface';

@Injectable()
export class InitiatePhoneUpdateUseCase {
  protected readonly logger = new Logger(InitiatePhoneUpdateUseCase.name);

  constructor(
    private readonly userGateway: IAuthUserGateway,
    private readonly cacheService: ICacheService,
    private readonly otpService: IOTPService,
    
  ) {}

  async execute(userId: UserId, phoneNumber: string): Promise<void> {
    // 1. Validate the phone number isn't already taken by another user
    const existingUser = await this.userGateway.findByPhoneNumber(phoneNumber);
    if (existingUser && existingUser.id !== userId.value) {
      throw new PhoneNumberAlreadyTakenException();
    }

    // 2. Generate a 6-digit OTP
    const code = this.otpService.generateOTP();

    // 3. Store it in Redis with a 10-minute TTL
    // Keyed by phone_verification:{userId}
    const cacheKey = `phone_verification:${userId.value}`;
    const data = JSON.stringify({ phoneNumber, code });
    await this.cacheService.set(cacheKey, data, 600); // 10 minutes

    // 4. Emit event to send SMS (Notification module picks this up)
    // removed event publisher

    this.logger.log({ value: userId.value, phoneNumber }, `OTP ${code} verification initiated for user ${userId.value}. OTP sent to ${phoneNumber}`);
  }
}


