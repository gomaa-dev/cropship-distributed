import { CustomerAddress } from '../../domain/aggregates/customer/entities/customer-address.entity';

export interface AddressResponseDto {
  id: string;
  type: string;
  label: string | null;
  street: string;
  buildingNo: string | null;
  floor: string | null;
  landmark: string | null;
  notes: string | null;
  city: string;
  state: string | null;
  country: string;
  postalCode: string | null;
  latitude: number | null;
  longitude: number | null;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export class AddressDtoMapper {
  static toResponse(address: CustomerAddress): AddressResponseDto {
    return {
      id: address.id.toString(),
      type: address.type,
      label: address.label,
      street: address.street,
      buildingNo: address.buildingNo,
      floor: address.floor,
      landmark: address.landmark,
      notes: address.notes,
      city: address.city,
      state: address.state,
      country: address.country,
      postalCode: address.postalCode,
      latitude: address.coordinates?.lat ?? null,
      longitude: address.coordinates?.lng ?? null,
      isDefault: address.isDefault,
      createdAt: address.createdAt.toISOString(),
      updatedAt: address.updatedAt.toISOString(),
    };
  }

  static toResponseMany(addresses: ReadonlyArray<CustomerAddress>): AddressResponseDto[] {
    return addresses.map((address) => this.toResponse(address));
  }
}
