import { UserCountry } from '../../enums/prisma-enums';

import { InvalidAddressException } from '../../domain/exceptions/order.exceptions';

export interface ShippingAddressProps {
  street: string;
  buildingNo?: string | null;
  floor?: string | null;
  landmark?: string | null;
  notes?: string | null;
  city: string;
  state?: string | null;
  country: UserCountry;
  postalCode?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  recipientName?: string | null;
  recipientPhone?: string | null;
}

export class ShippingAddressSnapshot {
  private constructor(private readonly props: ShippingAddressProps) {
    if (!props.street) throw new InvalidAddressException({ field: 'street' });
    if (!props.city) throw new InvalidAddressException({ field: 'city' });
    if (!props.country) throw new InvalidAddressException({ field: 'country' });
  }

  static create(props: ShippingAddressProps): ShippingAddressSnapshot {
    return new ShippingAddressSnapshot(props);
  }

  static fromJson(json: any): ShippingAddressSnapshot {
    return new ShippingAddressSnapshot({
      street: json.street,
      buildingNo: json.buildingNo,
      floor: json.floor,
      landmark: json.landmark,
      notes: json.notes,
      city: json.city,
      state: json.state,
      country: json.country as UserCountry,
      postalCode: json.postalCode,
      latitude: json.latitude ?? null,
      longitude: json.longitude ?? null,
      recipientName: json.recipientName,
      recipientPhone: json.recipientPhone,
    });
  }

  toJson(): any {
    return {
      street: this.props.street,
      buildingNo: this.props.buildingNo,
      floor: this.props.floor,
      landmark: this.props.landmark,
      notes: this.props.notes,
      city: this.props.city,
      state: this.props.state,
      country: this.props.country,
      postalCode: this.props.postalCode,
      latitude: this.props.latitude,
      longitude: this.props.longitude,
      recipientName: this.props.recipientName,
      recipientPhone: this.props.recipientPhone,
    };
  }

  get street(): string { return this.props.street; }
  get buildingNo(): string | null | undefined { return this.props.buildingNo; }
  get floor(): string | null | undefined { return this.props.floor; }
  get landmark(): string | null | undefined { return this.props.landmark; }
  get notes(): string | null | undefined { return this.props.notes; }
  get city(): string { return this.props.city; }
  get state(): string | null | undefined { return this.props.state; }
  get country(): UserCountry { return this.props.country; }
  get postalCode(): string | null | undefined { return this.props.postalCode; }
  get latitude(): number | null | undefined { return this.props.latitude; }
  get longitude(): number | null | undefined { return this.props.longitude; }
  get recipientName(): string | null | undefined { return this.props.recipientName; }
  get recipientPhone(): string | null | undefined { return this.props.recipientPhone; }
}

