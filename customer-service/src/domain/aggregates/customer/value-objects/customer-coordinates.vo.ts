import { InvalidCoordinatesException } from '../../../domain/exceptions/customer.exceptions';

export class CustomerCoordinates {
  private constructor(
    private readonly _lat: number,
    private readonly _lng: number,
  ) {
    this.validate();
  }

  static create(lat: number, lng: number): CustomerCoordinates {
    return new CustomerCoordinates(lat, lng);
  }

  private validate(): void {
    if (this._lat < -90 || this._lat > 90) {
      throw new InvalidCoordinatesException({ latitude: this._lat });
    }
    if (this._lng < -180 || this._lng > 180) {
      throw new InvalidCoordinatesException({ longitude: this._lng });
    }
  }

  // ==================== GETTERS ====================

  get lat(): number {
    return this._lat;
  }

  get lng(): number {
    return this._lng;
  }

  // ==================== BEHAVIOR (METHODS) ====================

  /**
   * Remains a method because it requires a parameter and
   * performs a heavy calculation (Haversine formula).
   */
  distanceTo(other: CustomerCoordinates): number {
    const R = 6371; // Earth's radius in km
    const dLat = this.toRad(other.lat - this.lat);
    const dLon = this.toRad(other.lng - this.lng);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(this.lat)) *
        Math.cos(this.toRad(other.lat)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRad(degrees: number): number {
    return (degrees * Math.PI) / 180;
  }
}

