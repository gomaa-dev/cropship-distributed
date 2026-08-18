import { OTPType } from '@shared/domain/enums';

import { OTP } from '../aggregates/otp.aggregate';
import { OTPId } from '../value-objects/otp-id.vo';

/**
 * OTP Repository Abstract Class
 * Strictly for persistence mapping
 */
export abstract class IOTPRepository {
  abstract findById(id: OTPId): Promise<OTP | null>;
  abstract findByCode(identifier: string, code: string): Promise<OTP | null>;
  abstract findLatestByEmail(email: string, type: OTPType): Promise<OTP | null>;
  abstract findActiveByIdentifier(identifier: string, type: OTPType): Promise<OTP[]>;
  abstract save(otp: OTP): Promise<void>;
  abstract saveMany(otps: OTP[]): Promise<void>;
  abstract deleteExpired(): Promise<number>;
}


