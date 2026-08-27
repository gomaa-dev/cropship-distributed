import { UserId } from '@shared/domain/value-object/user-id.vo';

export interface UserSecurityProps {
  id: string;
  userId: UserId;
  lastLoginAt: Date | null;
  loginCount: number;
  lastIp: string | null;
  passwordChangedAt: Date | null;
  failedLoginAttempts: number;
  lockedUntil: Date | null;
  lockoutCount: number;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AccountLockoutState {
  wasLocked: boolean;
  lockedUntil: Date | null;
}

export class UserSecurity {
  private constructor(private readonly _props: UserSecurityProps) {}

  static create(command: { userId: UserId; ipAddress?: string }): UserSecurity {
    const now = new Date();
    return new UserSecurity({
      id: crypto.randomUUID(),
      userId: command.userId,
      lastLoginAt: now,
      loginCount: 1,
      lastIp: command.ipAddress ?? null,
      passwordChangedAt: null,
      failedLoginAttempts: 0,
      lockedUntil: null,
      lockoutCount: 0,
      version: 1,
      createdAt: now,
      updatedAt: now,
    });
  }

  static rehydrate(props: UserSecurityProps): UserSecurity {
    return new UserSecurity(props);
  }

  recordLogin(ipAddress?: string): void {
    this.recordSuccessfulLogin(ipAddress);
    this._props.lastLoginAt = new Date();
    this._props.loginCount += 1;
    this._props.lastIp = ipAddress ?? this._props.lastIp;
    this._props.updatedAt = new Date();
  }

  recordSuccessfulLogin(ipAddress?: string): void {
    this._props.failedLoginAttempts = 0;
    this._props.lockedUntil = null;
    this._props.lastIp = ipAddress ?? this._props.lastIp;
    this._props.updatedAt = new Date();
  }

  recordFailedLogin(maxAttempts: number = 5, baseLockDurationMinutes: number = 30): AccountLockoutState {
    this._props.failedLoginAttempts += 1;
    this._props.updatedAt = new Date();

    if (this._props.failedLoginAttempts >= maxAttempts) {
      this.lock(baseLockDurationMinutes);
      return { wasLocked: true, lockedUntil: this.lockedUntil };
    }

    return { wasLocked: false, lockedUntil: null };
  }

  private lock(baseDurationMinutes: number): void {
    this._props.lockoutCount += 1;
    const durationMs = this.getLockDuration(baseDurationMinutes) * 60 * 1000;
    this._props.lockedUntil = new Date(Date.now() + durationMs);
    this._props.updatedAt = new Date();
  }

  private getLockDuration(baseDurationMinutes: number): number {
    // Progressive lockout: base * 2^(lockoutCount - 1)
    // 1st lock: 30m, 2nd: 60m, 3rd: 120m, etc.
    const duration = baseDurationMinutes * Math.pow(2, this._props.lockoutCount - 1);
    return Math.min(duration, 1440); // Cap at 24 hours (1440 minutes)
  }

  isLocked(): boolean {
    if (!this._props.lockedUntil) return false;
    return this._props.lockedUntil > new Date();
  }

  getRemainingLockTime(): number {
    if (!this._props.lockedUntil) return 0;
    const remaining = this._props.lockedUntil.getTime() - Date.now();
    return Math.max(0, remaining);
  }

  unlock(): void {
    this._props.failedLoginAttempts = 0;
    this._props.lockedUntil = null;
    this._props.lockoutCount = 0;
    this._props.updatedAt = new Date();
  }

  incrementVersion(): void {
    this._props.version += 1;
  }

  recordPasswordChange(): void {
    this._props.passwordChangedAt = new Date();
    this._props.updatedAt = new Date();
  }

  get id(): string {
    return this._props.id;
  }

  get userId(): UserId {
    return this._props.userId;
  }

  get lastLoginAt(): Date | null {
    return this._props.lastLoginAt ? new Date(this._props.lastLoginAt) : null;
  }

  get loginCount(): number {
    return this._props.loginCount;
  }

  get lastIp(): string | null {
    return this._props.lastIp;
  }

  get passwordChangedAt(): Date | null {
    return this._props.passwordChangedAt ? new Date(this._props.passwordChangedAt) : null;
  }

  get failedLoginAttempts(): number {
    return this._props.failedLoginAttempts;
  }

  get lockedUntil(): Date | null {
    return this._props.lockedUntil ? new Date(this._props.lockedUntil) : null;
  }

  get lockoutCount(): number {
    return this._props.lockoutCount;
  }

  get version(): number {
    return this._props.version;
  }

  get createdAt(): Date {
    return new Date(this._props.createdAt);
  }

  get updatedAt(): Date {
    return new Date(this._props.updatedAt);
  }

  toObject(): UserSecurityProps {
    return {
      ...this._props,
      lastLoginAt: this.lastLoginAt,
      passwordChangedAt: this.passwordChangedAt,
      lockedUntil: this.lockedUntil,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

