export interface CreateWholesalerCommand {
  readonly userId: string;
  readonly businessName: string;
  readonly location?: string;
  readonly contactPhone?: string;
  readonly contactEmail?: string;
  readonly warehouseSize?: number;
  readonly storageCapacity?: number;
  readonly tradeLicense?: string;
  readonly taxNumber?: string;
  readonly deliveryRadius?: number;
  readonly minOrderQuantity?: number;
  readonly supplierCount?: number;
}
