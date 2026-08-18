// ================================================================
// INVENTORY LOG ENTITY
// ================================================================
import { InventoryChangeReason } from '@shared/domain/enums';
import { ProductId } from '@product/domain/value-objects/product-id.vo';
import { CreatedByRequiredException, ZeroInventoryChangeException } from '../../domain/exceptions/product.exceptions';

// ================================================================

export interface InventoryLogPersistenceProps {
  id: string;
  productId: string;
  change: number;
  reason: InventoryChangeReason;
  orderId: string | null;
  createdBy: string;
  notes: string | null;
  createdAt: Date;
}

interface InventoryLogProps {
  id: string;
  productId: ProductId;
  change: number;
  reason: InventoryChangeReason;
  orderId: string | null;
  createdBy: string;
  notes: string | null;
  createdAt: Date;
}

export class InventoryLog {
  private readonly id: string;
  private readonly productId: ProductId;
  private readonly change: number;
  private readonly reason: InventoryChangeReason;
  private readonly orderId: string | null;
  private readonly createdBy: string;
  private readonly notes: string | null;
  private readonly createdAt: Date;

  private constructor(data: InventoryLogProps) {
    this.id = data.id;
    this.productId = data.productId;
    this.change = data.change;
    this.reason = data.reason;
    this.orderId = data.orderId;
    this.createdBy = data.createdBy;
    this.notes = data.notes;
    this.createdAt = data.createdAt;

    this.validateInvariants();
  }

  // ==================== FACTORY ====================

  static create(command: {
    productId: ProductId;
    change: number;
    reason: InventoryChangeReason;
    createdBy: string;
    orderId?: string | null;
    notes?: string | null;
  }): InventoryLog {
    if (command.change === 0) {
      throw new ZeroInventoryChangeException({ message: 'Inventory change cannot be zero' });
    }

    if (!command.createdBy || command.createdBy.trim().length === 0) {
      throw new CreatedByRequiredException({ message: 'CreatedBy must be specified' });
    }

    return new InventoryLog({
      id: '', // Will be assigned by database (or use uuid)
      productId: command.productId,
      change: command.change,
      reason: command.reason,
      orderId: command.orderId || null,
      notes: command.notes?.trim() || null,
      createdBy: command.createdBy.trim(),
      createdAt: new Date(),
    });
  }

  static fromPersistence(data: InventoryLogPersistenceProps): InventoryLog {
    return new InventoryLog({
      id: data.id,
      productId: ProductId.fromString(data.productId),
      change: data.change / 1000,
      reason: data.reason,
      orderId: data.orderId,
      createdBy: data.createdBy,
      notes: data.notes,
      createdAt: data.createdAt,
    });
  }

  // ==================== INVARIANTS ====================

  private validateInvariants(): void {
    if (this.change === 0) {
      throw new ZeroInventoryChangeException({ message: 'Inventory change cannot be zero' });
    }

    if (!this.createdBy || this.createdBy.trim().length === 0) {
      throw new CreatedByRequiredException({ message: 'CreatedBy must be specified' });
    }
  }

  // ==================== QUERIES ====================

  getId(): string {
    return this.id;
  }

  getProductId(): ProductId {
    return this.productId;
  }

  getChange(): number {
    return this.change;
  }

  getReason(): InventoryChangeReason {
    return this.reason;
  }

  getOrderId(): string | null {
    return this.orderId;
  }

  getCreatedBy(): string {
    return this.createdBy;
  }

  getNotes(): string | null {
    return this.notes;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  isAddition(): boolean {
    return this.change > 0;
  }

  isRemoval(): boolean {
    return this.change < 0;
  }

  isRelatedToOrder(): boolean {
    return this.orderId !== null;
  }

  // ==================== PERSISTENCE ====================

  toPersistence(): InventoryLogPersistenceProps {
    return {
      id: this.id,
      productId: this.productId.toString(),
      change: Math.round(this.change * 1000),
      reason: this.reason,
      orderId: this.orderId,
      createdBy: this.createdBy,
      notes: this.notes,
      createdAt: this.createdAt,
    };
  }

  toPublic() {
    return {
      id: this.id,
      change: this.change,
      reason: this.reason,
      orderId: this.orderId,
      createdBy: this.createdBy,
      notes: this.notes,
      createdAt: this.createdAt,
    };
  }
}


