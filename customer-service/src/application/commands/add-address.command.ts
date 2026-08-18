import { AddressType, UserCountry } from '@shared/domain/enums';

export interface AddAddressCommand {
  readonly customerId: string;
  readonly type: AddressType;
  readonly label?: string;
  readonly street: string;
  readonly buildingNo?: string;
  readonly floor?: string;
  readonly landmark?: string;
  readonly notes?: string;
  readonly city: string;
  readonly state?: string;
  readonly country: UserCountry;
  readonly postalCode?: string;
  readonly latitude?: number;
  readonly longitude?: number;
  readonly isDefault?: boolean;
}
