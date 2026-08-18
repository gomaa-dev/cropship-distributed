/**
 * Customer API Abstract Class
 * Public API contract for Customer module
 * Exported to other modules for cross-module communication
 *
 * Using abstract class for DI - no @Inject() needed
 */

import { CustomerType } from 'src/shared/domain/enums';
import { TransactionContext } from 'src/shared/infra/persistence/transaction-context';

export interface CreateCustomerRequest {
  userId: string;
  type: CustomerType;
  email?: string | null;
  name?: string | null;
}

export interface CreatedCustomerDto {
  customerId: string;
  userId: string;
  status: 'SUCCESS' | 'ALREADY_EXISTS';
}

export interface AddressDto {
  id: string;
  customerId: string;
  street: string;
  buildingNo?: string | null;
  floor?: string | null;
  landmark?: string | null;
  notes?: string | null;
  city: string;
  state?: string | null;
  country: string;
  postalCode?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  recipientName?: string | null;
  recipientPhone?: string | null;
}

export interface CustomerDto {
  id: string;
  userId: string;
  gatewayCustomerId?: string | null;
  paymentGateway?: string | null;
  email: string | null;
  name?: string | null;
  phoneNumber?: string | null;
  isActive: boolean;
  emailVerified: boolean;
  phoneVerified: boolean;
  isDeleted: boolean;
}

export abstract class ICustomerApi {
  abstract createProfile(request: CreateCustomerRequest, context?: TransactionContext): Promise<CreatedCustomerDto>;
  abstract getAddress(addressId: string): Promise<AddressDto | null>;
  abstract findByUserId(userId: string): Promise<{ customerId: string } | null>;
  abstract findById(customerId: string): Promise<CustomerDto | null>;
  abstract updateGatewayCustomerId(customerId: string, gateway: string, gatewayCustomerId: string): Promise<void>;
}
