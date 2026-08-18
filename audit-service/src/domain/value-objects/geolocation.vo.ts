export class Geolocation {
  constructor(
    public readonly country: string,
    public readonly region: string | null = null,
  ) {
    this.validate(country);
  }

  static create(country: string, region?: string): Geolocation {
    return new Geolocation(country, region || null);
  }

  private validate(country: string): void {
    if (!country || country.length === 0) {
      throw new Error('Country is required for Geolocation');
    }
  }

  toString(): string {
    return this.region ? `${this.country}/${this.region}` : this.country;
  }

  equals(other: Geolocation): boolean {
    return this.country === other.country && this.region === other.region;
  }
}
