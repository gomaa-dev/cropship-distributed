import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { RevocationReason } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { TokenFamilyCompromisedEvent } from '../events/token-family-compromised.event';
import { SessionId, TokenFamily } from '../value-objects';
import { InvalidUserTokenStateException } from '../exceptions/auth.exceptions';

export interface UserTokenPersistenceProps {
  id?: number;
  userId: string;
  refreshToken: string;
  tokenFamily: string;
  browserInfo: string | null;
  ipAddress: string | null;
  createdAt: Date;
  lastUsedAt: Date;
  expiresAt: Date;
  revokedAt: Date | null;
  isValid: boolean;
  revocationReason: RevocationReason | null;
  version: number;
}

export interface UserTokenProps {
  id: SessionId;
  userId: UserId;
  refreshToken: string;
  tokenFamily: TokenFamily;
  browserInfo: string | null;
  ipAddress: string | null;
  createdAt: Date;
  lastUsedAt: Date;
  expiresAt: Date;
  revokedAt: Date | null;
  isValid: boolean;
  revocationReason: RevocationReason | null;
  version: number;
}

export type CreateUserTokenCommand = Omit<
  UserTokenProps,
  'id' | 'isValid' | 'createdAt' | 'lastUsedAt' | 'revokedAt' | 'revocationReason' | 'version'
>;

export class UserToken extends BaseAggregateRoot<UserTokenProps> {
  private constructor(private readonly _props: UserTokenProps) {
    super();
    this.hydrateVersion(_props.version);
    this.validateInvariants();
  }

  // ==================== PERSISTENCE PROTOCOL ====================

  getOriginalState(): UserTokenProps {
    return {
      ...this._props,
    };
  }

  static create(command: CreateUserTokenCommand): UserToken {
    const props: UserTokenProps = {
      ...command,
      id: SessionId.create(),
      isValid: true,
      createdAt: new Date(),
      lastUsedAt: new Date(),
      revokedAt: null,
      revocationReason: null,
      version: 1,
    };
    return new UserToken(props);
  }

  static rehydrate(props: UserTokenProps): UserToken {
    return new UserToken(props);
  }

  private validateInvariants(): void {
    if (this._props.isValid && this._props.revokedAt) {
      throw new InvalidUserTokenStateException();
    }
  }

  toObject(): UserTokenProps {
    return { ...this._props };
  }

  // Domain Methods
  revoke(reason: RevocationReason): void {
    this._props.isValid = false;
    this._props.revokedAt = new Date();
    this._props.revocationReason = reason;
  }

  /**
   * Reports that this token family has been compromised
   */
  reportCompromise(reason: RevocationReason, ipAddress: string | null): void {
    this.revoke(reason);
    const aggregateId = this.id.toString();
    this.addEvent(
      new TokenFamilyCompromisedEvent(aggregateId, {
        userId: this.userId.value,
        tokenFamily: this.tokenFamily.toString(),
        detectedAt: new Date(),
        ipAddress,
      }),
    );
  }

  updateLastUsed(): void {
    this._props.lastUsedAt = new Date();
  }

  rotate(newToken: string): void {
    this._props.refreshToken = newToken;
    this._props.lastUsedAt = new Date();
    this._props.version += 1;
  }

  // Getters
  override get id(): SessionId {
    return this._props.id;
  }
  get userId(): UserId {
    return this._props.userId;
  }
  get refreshToken(): string {
    return this._props.refreshToken;
  }
  get tokenFamily(): TokenFamily {
    return this._props.tokenFamily;
  }
  get browserInfo(): string | null {
    return this._props.browserInfo;
  }
  get ipAddress(): string | null {
    return this._props.ipAddress;
  }
  get createdAt(): Date {
    return this._props.createdAt;
  }
  get lastUsedAt(): Date {
    return this._props.lastUsedAt;
  }
  get expiresAt(): Date {
    return this._props.expiresAt;
  }
  get revokedAt(): Date | null {
    return this._props.revokedAt;
  }
  get isValid(): boolean {
    return this._props.isValid;
  }
  get revocationReason(): RevocationReason | null {
    return this._props.revocationReason;
  }
  override get version(): number {
    return this._props.version;
  }
}

