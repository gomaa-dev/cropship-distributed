import { OTPEntitySchema } from 'generated/zod';

import { OTPType, OTPChannel } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { OTP, OTPProps } from '../../../domain/aggregates/otp.aggregate';
import { OTPId } from '../../../domain/value-objects/otp-id.vo';

export interface OTPPersistenceProps {
  id?: number;
  userId: string | null;
  code: string;
  identifier: string;
  type: OTPType;
  channel: OTPChannel | null;
  isValid: boolean;
  expiresAt: Date;
  verifyAttempts: number;
  createdAt: Date;
  usedAt: Date | null;
  ipAddress: string | null;
  version: number;
}

export class OTPPersistenceMapper {
  static toDomain(raw: unknown): OTP {
    const data = OTPEntitySchema.parse(raw);
    const props: OTPProps = {
      id: OTPId.fromNumber(data.id),
      userId: data.userId ? UserId.fromString(data.userId) : null,
      code: data.code,
      identifier: data.identifier,
      type: data.type as OTPType,
      channel: data.channel as OTPChannel | null,
      isValid: data.isValid,
      expiresAt: data.expiresAt,
      verifyAttempts: data.verifyAttempts,
      createdAt: data.createdAt,
      usedAt: data.usedAt ?? null,
      ipAddress: data.ipAddress,
      version: data.version,
    };
    return OTP.rehydrate(props);
  }

  static toPersistence(otp: OTP): OTPPersistenceProps {
    return {
      id: otp.id.toNumber() === 0 ? undefined : otp.id.toNumber(),
      userId: otp.userId ? otp.userId.value : null,
      code: otp.code,
      identifier: otp.identifier,
      type: otp.type,
      channel: otp.channel,
      isValid: otp.isValid,
      expiresAt: otp.expiresAt,
      verifyAttempts: otp.verifyAttempts,
      createdAt: otp.createdAt,
      usedAt: otp.usedAt,
      ipAddress: otp.ipAddress,
      version: otp.version,
    };
  }
}
