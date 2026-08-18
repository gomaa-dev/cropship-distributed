export type SupplierId = string & { readonly __brand: 'SupplierId' };
export interface CreateSupplierRequest {
  userId: string;
  type: string;
  businessName: string;
}

export interface VerifySupplierRequest {
  supplierId: SupplierId;
  verified: boolean;
  notes?: string;
}

export abstract class ISupplierApi {
  abstract createProfile(request: CreateSupplierRequest): Promise<void>;
  abstract verifySupplier(request: VerifySupplierRequest): Promise<void>;
  abstract deleteSupplier(supplierId: SupplierId, actorId: string, isAdmin: boolean): Promise<void>;
}

