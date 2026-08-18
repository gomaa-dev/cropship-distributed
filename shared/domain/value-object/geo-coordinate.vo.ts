export class GeoCoordinate {
  private constructor(
    public readonly latitude: number,
    public readonly longitude: number,
  ) {
    this.validate(latitude, longitude);
  }

  static create(latitude: number, longitude: number): GeoCoordinate {
    return new GeoCoordinate(latitude, longitude);
  }

  private validate(lat: number, lng: number): void {
    if (lat < -90 || lat > 90) {
      throw new Error('Latitude must be between -90 and 90');
    }
    if (lng < -180 || lng > 180) {
      throw new Error('Longitude must be between -180 and 180');
    }
  }

  /**
   * Calculates the distance between two coordinates using the Haversine formula.
   * @returns Distance in meters.
   */
  distanceTo(other: GeoCoordinate): number {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = (this.latitude * Math.PI) / 180;
    const φ2 = (other.latitude * Math.PI) / 180;
    const Δφ = ((other.latitude - this.latitude) * Math.PI) / 180;
    const Δλ = ((other.longitude - this.longitude) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  equals(other: GeoCoordinate): boolean {
    return this.latitude === other.latitude && this.longitude === other.longitude;
  }
}
