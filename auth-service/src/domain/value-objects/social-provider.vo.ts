import { SocialProviderType as PrismaSocialProviderType } from '@prisma/client';

export class SocialProviderType {
  private constructor(private readonly _value: PrismaSocialProviderType) {}

  static fromString(value: string): SocialProviderType {
    const type = value.toUpperCase() as PrismaSocialProviderType;
    if (!Object.values(PrismaSocialProviderType).includes(type)) {
      throw new Error(`Invalid social provider type: ${value}`);
    }
    return new SocialProviderType(type);
  }

  static fromEnum(value: PrismaSocialProviderType): SocialProviderType {
    return new SocialProviderType(value);
  }

  static fromFirebaseProviderId(providerId: string): SocialProviderType {
    if (providerId === 'google.com') return SocialProviderType.GOOGLE;
    if (providerId === 'facebook.com') return SocialProviderType.FACEBOOK;
    throw new Error(`Unsupported Firebase provider: ${providerId}`);
  }

  get value(): PrismaSocialProviderType {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: SocialProviderType): boolean {
    return this._value === other._value;
  }

  static get GOOGLE(): SocialProviderType {
    return new SocialProviderType(PrismaSocialProviderType.GOOGLE);
  }

  static get FACEBOOK(): SocialProviderType {
    return new SocialProviderType(PrismaSocialProviderType.FACEBOOK);
  }
}

export class SocialProviderId {
  private constructor(private readonly _value: string) {}

  static fromString(value: string): SocialProviderId {
    if (!value || value.trim().length === 0) {
      throw new Error('SocialProviderId cannot be empty');
    }
    return new SocialProviderId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: SocialProviderId): boolean {
    return this._value === other._value;
  }
}

export class SocialProviderLinkId {
  private constructor(private readonly _value: string) {}

  static create(): SocialProviderLinkId {
    return new SocialProviderLinkId(crypto.randomUUID());
  }

  static fromString(value: string): SocialProviderLinkId {
    return new SocialProviderLinkId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: SocialProviderLinkId): boolean {
    return this._value === other._value;
  }
}






