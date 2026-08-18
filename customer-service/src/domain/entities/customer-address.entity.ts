import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { AddressType, UserCountry } from '@shared/domain/enums';

import { AddressFieldRequiredException } from '../exceptions/customer.exceptions';
import { CustomerAddressId } from '../aggregates/customer/value-objects/customer-address-id.vo';
import { CustomerCoordinates } from '../aggregates/customer/value-objects/customer-coordinates.vo';

export interface CustomerAddressProps {
  id: CustomerAddressId;
  customerId: CustomerId;
  type: AddressType;
  label: string | null;
  street: string;
  buildingNo: string | null;
  floor: string | null;
  landmark: string | null;
  notes: string | null;
  city: string;
  state: string | null;
  country: UserCountry;
  postalCode: string | null;
  coordinates: CustomerCoordinates | null;
  createdAt: Date;
  isDefault: boolean;
  updatedAt: Date;
}

export class CustomerAddress {
  private constructor(private readonly _props: CustomerAddressProps) {
    this.validateAddress();
  }

  // ==================== FACTORIES ====================

  static create(data: {
    type: AddressType;
    label?: string;
    street: string;
    buildingNo?: string;
    floor?: string;
    landmark?: string;
    notes?: string;
    country: UserCountry;
    city: string;
    state?: string;
    postalCode?: string;
    latitude?: number;
    longitude?: number;
    customerId: CustomerId;
  }): CustomerAddress {
    const coordinates =
      data.latitude !== undefined && data.longitude !== undefined
        ? CustomerCoordinates.create(data.latitude, data.longitude)
        : null;
    const city = data.city.trim();
    const street = data.street.trim();
    const buildingNo = data.buildingNo?.trim() || null;
    const floor = data.floor?.trim() || null;
    const landmark = data.landmark?.trim() || null;
    const notes = data.notes?.trim() || null;

    return new CustomerAddress({
      id: CustomerAddressId.create(),
      customerId: data.customerId,
      type: data.type,
      label: data.label || null,
      street,
      buildingNo,
      floor,
      landmark,
      notes,
      city,
      state: data.state || null,
      country: data.country,
      postalCode: data.postalCode || null,
      coordinates,
      createdAt: new Date(),
      isDefault: false,
      updatedAt: new Date(),
    });
  }

  static rehydrate(data: CustomerAddressProps): CustomerAddress {
    return new CustomerAddress(data);
  }

  // ==================== INVARIANTS ====================

  private validateAddress(): void {
    if (!this._props.street) {
      throw new AddressFieldRequiredException({ field: 'street' });
    }
    if (!this._props.city) {
      throw new AddressFieldRequiredException({ field: 'city' });
    }
    if (!this._props.country) {
      throw new AddressFieldRequiredException({ field: 'country' });
    }
  }

  // ==================== COMMANDS ====================

  setAsDefault(): void {
    this._props.isDefault = true;
    this.touch();
  }

  unsetDefault(): void {
    this._props.isDefault = false;
    this.touch();
  }

  update(data: {
    type?: AddressType;
    label?: string | null;
    street?: string;
    buildingNo?: string | null;
    floor?: string | null;
    landmark?: string | null;
    notes?: string | null;
    city?: string;
    state?: string | null;
    country?: UserCountry;
    postalCode?: string | null;
    latitude?: number | null;
    longitude?: number | null;
  }): void {
    if (data.type !== undefined) this._props.type = data.type;
    if (data.label !== undefined) this._props.label = data.label;
    if (data.street !== undefined) this._props.street = data.street.trim();
    if (data.buildingNo !== undefined) this._props.buildingNo = data.buildingNo?.trim() || null;
    if (data.floor !== undefined) this._props.floor = data.floor?.trim() || null;
    if (data.landmark !== undefined) this._props.landmark = data.landmark?.trim() || null;
    if (data.notes !== undefined) this._props.notes = data.notes?.trim() || null;
    if (data.city !== undefined) this._props.city = data.city.trim();
    if (data.state !== undefined) this._props.state = data.state;
    if (data.country !== undefined) this._props.country = data.country;
    if (data.postalCode !== undefined) this._props.postalCode = data.postalCode;

    if (data.latitude !== undefined || data.longitude !== undefined) {
      if (data.latitude === null || data.longitude === null) {
        this._props.coordinates = null;
      } else if (data.latitude !== undefined && data.longitude !== undefined) {
        this._props.coordinates = CustomerCoordinates.create(data.latitude, data.longitude);
      }
    }

    this.validateAddress();
    this.touch();
  }

  private touch(): void {
    this._props.updatedAt = new Date();
  }

  // ==================== QUERIES (GETTERS) ====================

  get id(): CustomerAddressId {
    return this._props.id;
  }

  get customerId(): CustomerId {
    return this._props.customerId;
  }

  get type(): AddressType {
    return this._props.type;
  }

  get label(): string | null {
    return this._props.label;
  }

  get buildingNo(): string | null {
    return this._props.buildingNo;
  }

  get floor(): string | null {
    return this._props.floor;
  }

  get landmark(): string | null {
    return this._props.landmark;
  }

  get notes(): string | null {
    return this._props.notes;
  }

  get coordinates(): CustomerCoordinates | null {
    return this._props.coordinates;
  }

  get country(): UserCountry {
    return this._props.country;
  }

  get city(): string {
    return this._props.city;
  }

  get street(): string {
    return this._props.street;
  }

  get state(): string | null {
    return this._props.state;
  }

  get postalCode(): string | null {
    return this._props.postalCode;
  }

  get isDefault(): boolean {
    return this._props.isDefault;
  }

  get hasCoordinates(): boolean {
    return this._props.coordinates !== null;
  }

  get fullAddress(): string {
    const parts = [
      this._props.street,
      this._props.buildingNo ? `Bldg ${this._props.buildingNo}` : null,
      this._props.floor ? `Floor ${this._props.floor}` : null,
      this._props.landmark,
      this._props.city,
      this._props.state,
      this._props.postalCode,
      this.countryName,
    ].filter(Boolean);

    return parts.join(', ');
  }

  private get countryName(): string {
    const countryMap: Record<UserCountry, string> = {
      [UserCountry.EG]: 'Egypt',
      [UserCountry.SA]: 'Saudi Arabia',
    };
    return countryMap[this._props.country] || this._props.country;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  toObject(): CustomerAddressProps {
    return { ...this._props };
  }
}


