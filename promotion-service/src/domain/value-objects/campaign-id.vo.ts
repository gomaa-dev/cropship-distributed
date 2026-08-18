import * as crypto from 'crypto';

export class CampaignId {
  private constructor(private readonly _value: string) {}

  static create(): CampaignId {
    return new CampaignId(crypto.randomUUID());
  }

  static fromString(value: string): CampaignId {
    return new CampaignId(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: CampaignId): boolean {
    return this._value === other._value;
  }
}
