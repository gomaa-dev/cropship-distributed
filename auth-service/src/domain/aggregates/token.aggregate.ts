import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { TokenInitiator, TokenType } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';


import { PasswordResetRequestedEvent } from '../events/password-reset-requested.event';
import { InvalidTokenException, InvalidUserIdException } from '../exceptions/auth.exceptions';
import { TokenId } from '../value-objects/token-id.vo';

export interface TokenProps {
  id: TokenId;
  userId: UserId;
  token: string;
  type: TokenType;
  initiatedBy: TokenInitiator | null;
  isValid: boolean;
  expiresAt: Date;
  ipAddress: string | null;
  createdAt: Date;
  usedAt: Date | null;
  version: number;
}

export type CreateTokenCommand = Omit<
  TokenProps,
  'id' | 'isValid' | 'createdAt' | 'usedAt' | 'version'
>;

export class Token extends BaseAggregateRoot<TokenProps> {
  private constructor(private readonly _props: TokenProps) {
    super();
    this.hydrateVersion(_props.version);
    this.validateInvariants();
  }

  // ==================== PERSISTENCE PROTOCOL ====================

  getOriginalState(): TokenProps {
    return {
      ...this._props,
    };
  }

  static create(command: CreateTokenCommand): Token {
    const props: TokenProps = {
      ...command,
      id: TokenId.create(),
      isValid: true,
      createdAt: new Date(),
      usedAt: null,
      version: 1,
      initiatedBy: command.initiatedBy,
    };
    return new Token(props);
  }

  /**
   * Named Factory for Password Reset
   */
  static createPasswordReset(params: {
    userId: UserId;
    email: string | null;
    token: string;
    expiresAt: Date;
    ipAddress: string | null;
    initiatedBy: TokenInitiator | null;
  }): Token {
    const token = this.create({
      userId: params.userId,
      token: params.token,
      type: TokenType.PASSWORD_RESET,
      expiresAt: params.expiresAt,
      ipAddress: params.ipAddress,
      initiatedBy: params.initiatedBy,
    });

    const aggregateId = token.id.toString();
    token.addEvent(
      new PasswordResetRequestedEvent(aggregateId, {
        userId: params.userId.value,
        email: params.email,
        resetToken: params.token,
      }),
    );

    return token;
  }

  static rehydrate(props: TokenProps): Token {
    const token = new Token(props);
    return token;
  }

  private validateInvariants(): void {
    if (!this._props.token) {
      throw new InvalidTokenException({ token: this._props.token });
    }
    if (!this._props.userId) {
      throw new InvalidUserIdException({ required: true });
    }
  }

  toObject(): TokenProps {
    return { ...this._props };
  }

  // Domain Methods
  invalidate(): void {
    this._props.isValid = false;
  }

  markUsed(): void {
    this._props.isValid = false;
    this._props.usedAt = new Date();
  }

  isExpired(): boolean {
    return this._props.expiresAt < new Date();
  }

  isPasswordToken(): boolean {
    return this._props.type === TokenType.PASSWORD_RESET;
  }

  isEmailVerificationToken(): boolean {
    return this._props.type === TokenType.EMAIL_VERIFICATION;
  }

  isPhoneVerificationToken(): boolean {
    return this._props.type === TokenType.PHONE_VERIFICATION;
  }

  // Getters
  override get id(): TokenId {
    return this._props.id;
  }
  get userId(): UserId {
    return this._props.userId;
  }
  get token(): string {
    return this._props.token;
  }
  get type(): TokenType {
    return this._props.type;
  }
  get expiresAt(): Date {
    return this._props.expiresAt;
  }
  get ipAddress(): string | null {
    return this._props.ipAddress;
  }
  get createdAt(): Date {
    return this._props.createdAt;
  }
  get usedAt(): Date | null {
    return this._props.usedAt;
  }
  get isValid(): boolean {
    return this._props.isValid;
  }
  get initiatedBy(): TokenInitiator | null {
    return this._props.initiatedBy;
  }
}

