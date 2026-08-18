import { AddressType, UserCountry } from '@shared/domain/enums';

export interface UpdateAddressCommand {
  readonly customerId: string;
  readonly addressId: string;
  readonly type?: AddressType;
  readonly label?: string | null;
  readonly street?: string;
  readonly buildingNo?: string | null;
  readonly floor?: string | null;
  readonly landmark?: string | null;
  readonly notes?: string | null;
  readonly city?: string;
  readonly state?: string | null;
  readonly country?: UserCountry;
  readonly postalCode?: string | null;
  readonly latitude?: number | null;
  readonly longitude?: number | null;
}
