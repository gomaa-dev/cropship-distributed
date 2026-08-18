import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { OTPType, OTPChannel } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { PhoneVerificationRequestedEvent } from '../events/phone-verification-requested.event';
import {
  InvalidCodeException,
  InvalidVerificationAttemptException,
  MissingIdentifierException,
} from '../exceptions/auth.exceptions';
import { OTPId } from '../value-objects/otp-id.vo';

export interface OTPProps {
  id: OTPId;
  userId: UserId | null;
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

export type CreateOTPCommand = Omit<
  OTPProps,
  'id' | 'isValid' | 'verifyAttempts' | 'createdAt' | 'usedAt' | 'version'
>;

export class OTP extends BaseAggregateRoot<OTPProps> {
  private constructor(private readonly _props: OTPProps) {
    super();
    this.hydrateVersion(_props.version);
    this.validateInvariants();
  }

  // ==================== PERSISTENCE PROTOCOL ====================

  getOriginalState(): OTPProps {
    return {
      ...this._props,
    };
  }

  static create(command: CreateOTPCommand): OTP {
    const props: OTPProps = {
      ...command,
      id: OTPId.create(),
      isValid: true,
      verifyAttempts: 0,
      createdAt: new Date(),
      usedAt: null,
      version: 1,
    };
    return new OTP(props);
  }

  /**
   * Named Factory for Phone Verification
   */
  static createPhoneVerification(params: {
    userId: UserId;
    phoneNumber: string;
    code: string;
    expiresAt: Date;
    ipAddress: string | null;
  }): OTP {
    const otp = this.create({
      userId: params.userId,
      code: params.code,
      identifier: params.phoneNumber,
      type: OTPType.PHONE_VERIFICATION,
      channel: null,
      expiresAt: params.expiresAt,
      ipAddress: params.ipAddress,
    });

    const aggregateId = otp.id.toString();
    otp.addEvent(
      new PhoneVerificationRequestedEvent(aggregateId, {
        userId: params.userId.value,
        phoneNumber: params.phoneNumber,
        otpCode: params.code,
      }),
    );

    return otp;
  }

  static rehydrate(props: OTPProps): OTP {
    return new OTP(props);
  }

  private validateInvariants(): void {
    if (!/^\d{6}$/.test(this._props.code)) {
      throw new InvalidCodeException({ code: this._props.code });
    }
    if (!this._props.identifier) {
      throw new MissingIdentifierException();
    }
    if (this._props.verifyAttempts < 0) {
      throw new InvalidVerificationAttemptException();
    }
  }

  toObject(): OTPProps {
    return { ...this._props };
  }

  // Domain Methods
  incrementAttempts(): void {
    this._props.verifyAttempts += 1;
    if (this._props.verifyAttempts >= 3) {
      this.invalidate();
    }
  }

  matchesCode(input: string): boolean {
    return this._props.code === input;
  }

  invalidate(): void {
    this._props.isValid = false;
  }

  markUsed(): void {
    this._props.isValid = false;
    this._props.usedAt = new Date();
  }

  isExpired(): boolean {
    return new Date() > this._props.expiresAt;
  }

  canAttempt(maxAttempts: number): boolean {
    return this._props.verifyAttempts < maxAttempts;
  }

  // Getters
  override get id(): OTPId {
    return this._props.id;
  }
  get code(): string {
    return this._props.code;
  }
  get identifier(): string {
    return this._props.identifier;
  }
  get type(): OTPType {
    return this._props.type;
  }
  get isValid(): boolean {
    return this._props.isValid;
  }
  get expiresAt(): Date {
    return this._props.expiresAt;
  }
  get verifyAttempts(): number {
    return this._props.verifyAttempts;
  }
  get userId(): UserId | null {
    return this._props.userId;
  }
  get createdAt(): Date {
    return this._props.createdAt;
  }
  get usedAt(): Date | null {
    return this._props.usedAt;
  }
  get ipAddress(): string | null {
    return this._props.ipAddress;
  }
  get channel(): OTPChannel | null {
    return this._props.channel;
  }

  updateChannel(channel: OTPChannel): void {
    this._props.channel = channel;
  }
}

