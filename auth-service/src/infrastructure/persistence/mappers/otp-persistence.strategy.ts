import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { OTPType } from '@shared/domain/enums';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { OTP, OTPProps } from '../../../domain/aggregates/otp.aggregate';
import { OTPPersistenceMapper, OTPPersistenceProps } from './otp-persistence.mapper';

@Injectable()
export class OTPPersistenceStrategy extends BasePersistenceStrategy<
  OTP,
  OTPProps,
  OTPPersistenceProps,
  Prisma.OTPEntityCreateInput,
  Prisma.OTPEntityUpdateInput
> {
  toPrismaCreate(domain: OTP): Prisma.OTPEntityCreateInput {
    const props = OTPPersistenceMapper.toPersistence(domain);
    return {
      user: props.userId ? { connect: { id: props.userId } } : undefined,
      code: props.code,
      identifier: props.identifier,
      type: props.type,
      channel: props.channel,
      isValid: props.isValid,
      expiresAt: props.expiresAt,
      verifyAttempts: props.verifyAttempts,
      createdAt: props.createdAt,
      usedAt: props.usedAt,
      ipAddress: props.ipAddress,
      version: props.version,
    };
  }

  toPrismaUpdateWithDiff(domain: OTP, original: OTPPersistenceProps): Prisma.OTPEntityUpdateInput {
    const current = OTPPersistenceMapper.toPersistence(domain);

    const diff = this.computeDiff(original, current, {
      immutableFields: ['id', 'userId', 'code', 'identifier', 'type', 'createdAt', 'version'],
    });

    return diff as Prisma.OTPEntityUpdateInput;
  }
}
