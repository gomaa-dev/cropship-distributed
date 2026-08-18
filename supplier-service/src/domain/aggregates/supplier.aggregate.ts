import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';
import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { SupplierType } from '@shared/domain/enums';
import { SupplierDomainException, InvalidBusinessNameException, InvalidRatingException, InvalidTotalProductsException } from '../exceptions/supplier.exceptions';
import { SupplierVerifiedEvent } from '../events/supplier-verified.event';
import { SupplierUpdatedEvent } from '../events/supplier-updated.event';

export interface SupplierProps {
  id: SupplierId;
  userId: UserId;
  type: SupplierType;
  businessName: string;
  location: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
  isVerified: boolean;
  verificationDate: Date | null;
  verificationNotes: string | null;
  rating: number;
  totalProducts: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;
}

export abstract class Supplier extends BaseAggregateRoot<SupplierProps> {
  protected constructor(protected readonly _props: SupplierProps) {
    super();
  }

  // ==================== GETTERS ====================

  override get id(): SupplierId {
    return this._props.id;
  }

  get userId(): UserId {
    return this._props.userId;
  }

  abstract get type(): SupplierType;

  get businessName(): string {
    return this._props.businessName;
  }

  get location(): string | null {
    return this._props.location;
  }

  get contactPhone(): string | null {
    return this._props.contactPhone;
  }

  get contactEmail(): string | null {
    return this._props.contactEmail;
  }

  get isVerified(): boolean {
    return this._props.isVerified;
  }

  get verificationDate(): Date | null {
    return this._props.verificationDate;
  }

  get verificationNotes(): string | null {
    return this._props.verificationNotes;
  }

  get rating(): number {
    return this._props.rating;
  }

  get totalProducts(): number {
    return this._props.totalProducts;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

  get updatedAt(): Date {
    return this._props.updatedAt;
  }

  get deletedAt(): Date | null {
    return this._props.deletedAt;
  }

  override get version(): number {
    return this._props.version;
  }

  public toObject(): SupplierProps {
    return { ...this._props };
  }

  public override getOriginalState(): SupplierProps {
    return this.toObject();
  }

  // ==================== DOMAIN LOGIC ====================

  public verify(notes: string): void {
    this._props.isVerified = true;
    this._props.verificationDate = new Date();
    this._props.verificationNotes = notes;
    this.touch();
    
    this.addEvent(
      new SupplierVerifiedEvent(
        this.id.toString(),
        {
          isVerified: true,
          verificationDate: this._props.verificationDate,
          notes: notes,
        }
      ),
    );
  }

  public revokeVerification(notes: string): void {
    this._props.isVerified = false;
    this._props.verificationDate = null;
    this._props.verificationNotes = notes;
    this.touch();

    this.addEvent(
      new SupplierVerifiedEvent(
        this.id.toString(),
        {
          isVerified: false,
          verificationDate: null,
          notes: notes,
        }
      ),
    );
  }

  protected validateInvariants(): void {
    if (!this._props.businessName || this._props.businessName.trim().length === 0) {
      throw new InvalidBusinessNameException();
    }

    if (this._props.rating < 0 || this._props.rating > 5) {
      throw new InvalidRatingException();
    }

    if (this._props.totalProducts < 0) {
      throw new InvalidTotalProductsException();
    }
  }

  public touch(): void {
    this._props.updatedAt = new Date();
  }

  public softDelete(): void {
    this._props.deletedAt = new Date();
    this.touch();
  }

  public restore(): void {
    this._props.deletedAt = null;
    this.touch();
  }

  public updateProfile(props: Partial<SupplierProps>): void {
    if (props.businessName !== undefined) this._props.businessName = props.businessName;
    if (props.location !== undefined) this._props.location = props.location;
    if (props.contactPhone !== undefined) this._props.contactPhone = props.contactPhone;
    if (props.contactEmail !== undefined) this._props.contactEmail = props.contactEmail;
    
    this.touch();
    this.validateInvariants();

    this.addEvent(
      new SupplierUpdatedEvent(
        this.id.toString(),
        {
          businessName: this._props.businessName,
          location: this._props.location ?? undefined,
          contactPhone: this._props.contactPhone ?? undefined,
          contactEmail: this._props.contactEmail ?? undefined,
        }
      ),
    );
  }

  get isActive(): boolean {
    return this._props.deletedAt === null;
  }

  get isDeleted(): boolean {
    return this._props.deletedAt !== null;
  }
}

