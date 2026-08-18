import { InvalidQuotaLimitException } from '../../../domain/exceptions/customer.exceptions';

export interface QuotaConfig {
  maxOrdersPerMonth: number;
  maxApiCallsPerDay: number;
  storageLimitMB: number;
  maxTeamMembers: number;
  supportPriority: 'standard' | 'priority' | 'enterprise';
  customBranding: boolean;
  analyticsAccess: boolean;
  [key: string]: number | boolean | string; // Allow for extensibility
}

/**
 * Value Object: QuotaLimits
 * Handles typed access to subscription plan thresholds.
 */
export class QuotaLimits {
  private readonly limits: Readonly<QuotaConfig>;

  private constructor(limits: Partial<QuotaConfig>) {
    this.validate(limits);
    // Deep freeze to ensure immutability
    this.limits = Object.freeze({ ...this.getDefaults(), ...limits }) as QuotaConfig;
  }

  private getDefaults(): Partial<QuotaConfig> {
    return {
      maxOrdersPerMonth: 0,
      maxApiCallsPerDay: 0,
      storageLimitMB: 0,
      maxTeamMembers: 0,
      supportPriority: 'standard',
      customBranding: false,
      analyticsAccess: false,
    };
  }

  // ==================== FACTORY METHODS ====================

  static fromObject(limits: Record<string, any>): QuotaLimits {
    return new QuotaLimits(limits as Partial<QuotaConfig>);
  }

  static empty(): QuotaLimits {
    return new QuotaLimits({});
  }

  static free(): QuotaLimits {
    return new QuotaLimits({
      maxOrdersPerMonth: 5,
      maxApiCallsPerDay: 100,
      storageLimitMB: 100,
      maxTeamMembers: 1,
      supportPriority: 'standard',
      customBranding: false,
      analyticsAccess: false,
    });
  }

  static premium(): QuotaLimits {
    return new QuotaLimits({
      maxOrdersPerMonth: -1, // Unlimited
      maxApiCallsPerDay: 10000,
      storageLimitMB: 10000,
      maxTeamMembers: 20,
      supportPriority: 'priority',
      customBranding: true,
      analyticsAccess: true,
    });
  }

  // ==================== VALIDATION ====================

  private validate(limits: Partial<QuotaConfig>): void {
    if (!limits || typeof limits !== 'object' || Array.isArray(limits)) {
      throw new InvalidQuotaLimitException({ type: typeof limits });
    }

    for (const [key, value] of Object.entries(limits)) {
      if (!key.trim()) throw new InvalidQuotaLimitException({ key: 'EMPTY' });
      if (value === null || value === undefined) {
        throw new InvalidQuotaLimitException({ key, missing: true });
      }

      const valueType = typeof value;
      if (!['number', 'boolean', 'string'].includes(valueType)) {
        throw new InvalidQuotaLimitException({ key, type: valueType });
      }

      if (typeof value === 'number' && (!Number.isFinite(value) || value < -1)) {
        throw new InvalidQuotaLimitException({ key, value });
      }
    }
  }

  // ==================== QUERIES (REFACTORED) ====================

  /**
   * Refactored to satisfy sonarjs/function-return-type.
   * Internal generic access normalized to string for consistency.
   */
  getRaw(key: keyof QuotaConfig): string {
    return String(this.limits[key] ?? '');
  }

  /**
   * Type-safe numeric access.
   * Returns 0 if key is missing or not a number.
   */
  getNumber(key: keyof QuotaConfig): number {
    const val = this.limits[key];
    return typeof val === 'number' ? val : 0;
  }

  /**
   * Type-safe boolean access.
   */
  getBoolean(key: keyof QuotaConfig): boolean {
    const val = this.limits[key];
    return typeof val === 'boolean' ? val : false;
  }

  getRemainingQuota(key: keyof QuotaConfig, currentUsage: number): number {
    const limit = this.getNumber(key);
    if (limit === -1) return Infinity;
    return Math.max(0, limit - currentUsage);
  }

  isUnlimited(key: keyof QuotaConfig): boolean {
    return this.getNumber(key) === -1;
  }

  hasReachedLimit(key: keyof QuotaConfig, currentUsage: number): boolean {
    const limit = this.getNumber(key);
    if (limit === -1) return false;
    return currentUsage >= limit;
  }

  // ==================== IMMUTABLE MODIFICATIONS ====================

  setLimit(key: keyof QuotaConfig, value: number | boolean | string): QuotaLimits {
    return new QuotaLimits({ ...this.limits, [key]: value });
  }

  merge(other: QuotaLimits): QuotaLimits {
    return new QuotaLimits({ ...this.limits, ...other.toJSON() });
  }

  // ==================== CONVERSION ====================

  toJSON(): QuotaConfig {
    return { ...this.limits };
  }

  toSummary(): string {
    return Object.entries(this.limits)
      .map(([k, v]) => `${k}: ${v === -1 ? 'Unlimited' : v}`)
      .join(', ');
  }
}

