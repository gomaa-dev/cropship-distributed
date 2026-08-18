import { Prisma } from '@prisma/client';
import { CustomerAddressEntitySchema } from 'generated/zod';
import { CustomerId } from '@customer/domain/value-objects/customer-id.vo';

import { AddressType, UserCountry } from '@shared/domain/enums';

import { CustomerAddress } from '../../../domain/aggregates/customer/entities/customer-address.entity';
import { CustomerAddressId } from '../../../../domain/aggregates/customer/value-objects/customer-address-id.vo';
import { CustomerCoordinates } from '../../../../domain/aggregates/customer/value-objects/customer-coordinates.vo';

export class AddressPersistenceMapper {
  /**
   * PERSISTENCE -> DOMAIN
   */
  static toDomain(raw: unknown): CustomerAddress {
    // 1. Validate raw data from DB using Zod
    const validated = CustomerAddressEntitySchema.parse(raw);

    // 2. Map back to Domain Entity using rehydrate
    return CustomerAddress.rehydrate({
      id: CustomerAddressId.fromString(validated.id),
      type: validated.type as AddressType,
      label: validated.label,
      street: validated.street,
      buildingNo: validated.buildingNo,
      floor: validated.floor,
      landmark: validated.landmark,
      notes: validated.notes,
      city: validated.city,
      state: validated.state,
      country: validated.country as UserCountry,
      postalCode: validated.postalCode,
      // Re-construct the Coordinates Value Object
      coordinates:
        validated.latitude !== null && validated.longitude !== null
          ? CustomerCoordinates.create(validated.latitude, validated.longitude)
          : null,
      isDefault: validated.isDefault,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      customerId: CustomerId.fromString(validated.customerId),
    });
  }

  /**
   * DOMAIN -> PERSISTENCE
   */
  static toPersistence(
    address: CustomerAddress,
  ): Prisma.CustomerAddressEntityCreateWithoutCustomerInput {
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
      // Coordinates are now Float in DB, map directly from domain numbers
      latitude: address.coordinates ? address.coordinates.lat : null,
      longitude: address.coordinates ? address.coordinates.lng : null,
      isDefault: address.isDefault,
      createdAt: address.createdAt,
      updatedAt: address.updatedAt,
    };
  }
}


