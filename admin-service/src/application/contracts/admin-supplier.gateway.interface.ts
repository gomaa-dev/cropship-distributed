export abstract class IAdminSupplierGateway {
  abstract verifySupplier(data: {
    supplierId: string;
    verified: boolean;
    notes?: string;
  }): Promise<void>;

  abstract deleteSupplier(supplierId: string, actorId: string): Promise<void>;
}

