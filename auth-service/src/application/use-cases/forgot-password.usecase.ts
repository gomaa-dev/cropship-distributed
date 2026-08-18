import { Injectable, Logger } from '@nestjs/common';

import { ICacheService } from '@shared/modules/cache/interfaces/cache.service.interface';

import {
  IdentifierNotRegisteredException,
  TooManyOtpRequestsException,
} from '../../domain/exceptions/auth.exceptions';
import { ForgotPasswordCommand } from '../commands/forgot-password.command';
import { IAuthUserGateway } from '../contracts/auth-user.gateway.interface';
import { IAkedlyService } from '../contracts/akedly.service.interface';

@Injectable()
export class ForgotPasswordUseCase {
  protected readonly logger = new Logger(ForgotPasswordUseCase.name);

  constructor(
    private readonly userGateway: IAuthUserGateway,
    private readonly cacheService: ICacheService,
    private readonly akedlyService: IAkedlyService,
  ) {}

  async execute(command: ForgotPasswordCommand, ipAddress?: string): Promise<{ message: string; transactionReqID: string }> {
    const { phoneNumber, powSolution, turnstileToken } = command;

    let formattedPhone = phoneNumber.trim();
    const cleaned = formattedPhone.replace(/[^\d+]/g, '');
    if (cleaned.startsWith('+')) {
      formattedPhone = cleaned;
    } else {
      if (cleaned.startsWith('1555')) {
        formattedPhone = '+' + cleaned;
      } else if (cleaned.startsWith('0')) {
        formattedPhone = '+20' + cleaned.substring(1);
      } else if (cleaned.startsWith('20')) {
        formattedPhone = '+' + cleaned;
      } else if (cleaned.length === 10 && (cleaned.startsWith('10') || cleaned.startsWith('11') || cleaned.startsWith('12') || cleaned.startsWith('15'))) {
        formattedPhone = '+20' + cleaned;
      } else {
        formattedPhone = '+' + cleaned;
      }
    }

    const user = await this.userGateway.findByPhoneNumber(formattedPhone);

    if (!user) {
      this.logger.log({ phoneNumber: formattedPhone }, `User with phone ${formattedPhone} not found`);
      throw new IdentifierNotRegisteredException({ phoneNumber: formattedPhone });
    }

    // Enforce per-phone-number OTP request rate limit (max 3 requests per hour)
    const requestKey = `forgot_password_requests:${formattedPhone}`;
    const requestCountStr = await this.cacheService.get(requestKey);
    const requestCount = requestCountStr ? parseInt(requestCountStr, 10) : 0;

    if (requestCount >= 3) {
      this.logger.warn({ phoneNumber: formattedPhone, requestCount }, `OTP request limit exceeded for phone ${formattedPhone}`);
      throw new TooManyOtpRequestsException({ phoneNumber: formattedPhone });
    }

    // Call Akedly to send OTP
    const akedlyData = await this.akedlyService.sendOtp(
      formattedPhone,
      powSolution,
      turnstileToken || '',
      ipAddress,
    );

    const { transactionReqID } = akedlyData;

    // Cache the forgot password transaction data (3 mins TTL)
    const dataKey = `forgot_password_data:${formattedPhone}`;
    await this.cacheService.set(
      dataKey,
      JSON.stringify({
        phoneNumber: formattedPhone,
        transactionReqID,
      }),
      180, // 3 minutes TTL
    );

    // Update the request counter (1 hour TTL)
    await this.cacheService.set(requestKey, (requestCount + 1).toString(), 3600);

    this.logger.log({ phoneNumber: formattedPhone, transactionReqID }, `Verification code sent via Akedly for password reset`);

    return { message: 'Verification code sent successfully', transactionReqID };
  }
}

