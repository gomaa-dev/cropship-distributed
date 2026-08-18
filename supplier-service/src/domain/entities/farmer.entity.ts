import { Supplier, SupplierProps } from '../aggregates/supplier.aggregate';
import { SupplierType } from '@shared/domain/enums';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { SupplierDomainException, InvalidFarmSizeException } from '../exceptions/supplier.exceptions';
import { CreateFarmerCommand } from '../../application/commands/create-farmer.command';
import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';
import { SupplierCreatedEvent } from '../events/supplier-created.event';

export interface FarmerProps extends SupplierProps {
  farmSize: number | null;
  farmType: string | null;
  organicCertified: boolean | null;
  certifications: string[];
  irrigationType: string | null;
  soilType: string | null;
}

export class Farmer extends Supplier {
  private constructor(protected override readonly _props: FarmerProps) {
    super(_props);
    this.validateInvariants();
  }

  override get type(): SupplierType {
    return SupplierType.FARMER;
  }

  get farmSize(): number | null {
    return this._props.farmSize;
  }

  get farmType(): string | null {
    return this._props.farmType;
  }

  get organicCertified(): boolean | null {
    return this._props.organicCertified;
  }

  get certifications(): string[] {
    return this._props.certifications;
  }

  get irrigationType(): string | null {
    return this._props.irrigationType;
  }

  get soilType(): string | null {
    return this._props.soilType;
  }

  public override toObject(): FarmerProps {
    return { ...this._props };
  }

  public override getOriginalState(): FarmerProps {
    return this.toObject();
  }

  public static create(command: CreateFarmerCommand): Farmer {
    const farmer = new Farmer({
      id: SupplierId.create(),
      userId: UserId.fromString(command.userId),
      type: SupplierType.FARMER,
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
      farmSize: command.farmSize ?? null,
      farmType: command.farmType ?? null,
      organicCertified: command.organicCertified ?? null,
      certifications: command.certifications ?? [],
      irrigationType: command.irrigationType ?? null,
      soilType: command.soilType ?? null,
    });

    farmer.addEvent(
      new SupplierCreatedEvent(
        farmer.id.toString(),
        {
          userId: farmer.userId.value,
          type: farmer.type,
          businessName: farmer.businessName,
        }
      ),
    );

    return farmer;
  }

  public override updateProfile(props: Partial<FarmerProps>): void {
    super.updateProfile(props);
    if (props.farmSize !== undefined) this._props.farmSize = props.farmSize;
    if (props.farmType !== undefined) this._props.farmType = props.farmType;
    if (props.organicCertified !== undefined) this._props.organicCertified = props.organicCertified;
    if (props.certifications !== undefined) this._props.certifications = props.certifications;
    if (props.irrigationType !== undefined) this._props.irrigationType = props.irrigationType;
    if (props.soilType !== undefined) this._props.soilType = props.soilType;
    
    this.validateInvariants();
  }

  public static rehydrate(props: FarmerProps): Farmer {
    return new Farmer(props);
  }

  protected override validateInvariants(): void {
    super.validateInvariants();
    if (this._props.farmSize !== null && this._props.farmSize <= 0) {
      throw new InvalidFarmSizeException();
    }
  }
}

