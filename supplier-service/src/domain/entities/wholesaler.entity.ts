import { Supplier, SupplierProps } from '../aggregates/supplier.aggregate';
import { SupplierType } from '@shared/domain/enums';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { CreateWholesalerCommand } from '../../application/commands/create-wholesaler.command';
import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';
import { SupplierCreatedEvent } from '../events/supplier-created.event';

export interface WholesalerProps extends SupplierProps {
  warehouseSize: number | null;
  storageCapacity: number | null;
  tradeLicense: string | null;
  taxNumber: string | null;
  deliveryRadius: number | null;
  minOrderQuantity: number | null;
  supplierCount: number | null;
}

export class Wholesaler extends Supplier {
  private constructor(protected override readonly _props: WholesalerProps) {
    super(_props);
    this.validateInvariants();
  }

  override get type(): SupplierType {
    return SupplierType.WHOLESALER;
  }

  get warehouseSize(): number | null {
    return this._props.warehouseSize;
  }

  get storageCapacity(): number | null {
    return this._props.storageCapacity;
  }

  get tradeLicense(): string | null {
    return this._props.tradeLicense;
  }

  get taxNumber(): string | null {
    return this._props.taxNumber;
  }

  get deliveryRadius(): number | null {
    return this._props.deliveryRadius;
  }

  get minOrderQuantity(): number | null {
    return this._props.minOrderQuantity;
  }

  get supplierCount(): number | null {
    return this._props.supplierCount;
  }

  public override toObject(): WholesalerProps {
    return { ...this._props };
  }

  public override getOriginalState(): WholesalerProps {
    return this.toObject();
  }

  public static create(command: CreateWholesalerCommand): Wholesaler {
    const wholesaler = new Wholesaler({
      id: SupplierId.create(),
      userId: UserId.fromString(command.userId),
      type: SupplierType.WHOLESALER,
      businessName: command.businessName,
      location: command.location ?? null,
      contactPhone: command.contactPhone ?? null,
      contactEmail: command.contactEmail ?? null,
      isVerified: false,
      verificationDate: null,
      verificationNotes: null,
      rating: 0,
      totalProducts: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
      version: 1,
      warehouseSize: command.warehouseSize ?? null,
      storageCapacity: command.storageCapacity ?? null,
      tradeLicense: command.tradeLicense ?? null,
      taxNumber: command.taxNumber ?? null,
      deliveryRadius: command.deliveryRadius ?? null,
      minOrderQuantity: command.minOrderQuantity ?? null,
      supplierCount: command.supplierCount ?? null,
    });

    wholesaler.addEvent(
      new SupplierCreatedEvent(
        wholesaler.id.toString(),
        {
          userId: wholesaler.userId.value,
          type: wholesaler.type,
          businessName: wholesaler.businessName,
        }
      ),
    );

    return wholesaler;
  }

  public override updateProfile(props: Partial<WholesalerProps>): void {
    super.updateProfile(props);
    if (props.warehouseSize !== undefined) this._props.warehouseSize = props.warehouseSize;
    if (props.storageCapacity !== undefined) this._props.storageCapacity = props.storageCapacity;
    if (props.tradeLicense !== undefined) this._props.tradeLicense = props.tradeLicense;
    if (props.taxNumber !== undefined) this._props.taxNumber = props.taxNumber;
    if (props.deliveryRadius !== undefined) this._props.deliveryRadius = props.deliveryRadius;
    if (props.minOrderQuantity !== undefined) this._props.minOrderQuantity = props.minOrderQuantity;
    if (props.supplierCount !== undefined) this._props.supplierCount = props.supplierCount;
    
    this.validateInvariants();
  }

  public static rehydrate(props: WholesalerProps): Wholesaler {
    return new Wholesaler(props);
  }

  protected override validateInvariants(): void {
    super.validateInvariants();
    // Add wholesaler specific invariants if any
  }
}

