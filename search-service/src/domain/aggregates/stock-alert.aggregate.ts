import { BaseAggregateRoot } from '@shared/domain/base/aggregate-root.base';

import { StockAlertId } from './value-objects/stock-alert-id.vo';

export interface StockAlertProps {
  id: StockAlertId;
  customerId: string;
  productId: string;
  isActive: boolean;
  notifiedAt: Date | null;
  createdAt: Date;
  version: number;
}

export class StockAlert extends BaseAggregateRoot<StockAlertProps> {
  private constructor(private readonly _props: StockAlertProps) {
    super();
    this.hydrateVersion(_props.version);
  }

  public static create(params: { customerId: string; productId: string }): StockAlert {
    return new StockAlert({
      id: StockAlertId.create(),
      customerId: params.customerId,
      productId: params.productId,
      isActive: true,
      notifiedAt: null,
      createdAt: new Date(),
      version: 1,
    });
  }

  public static rehydrate(props: StockAlertProps): StockAlert {
    return new StockAlert(props);
  }

  public trigger(): void {
    if (this._props.isActive) {
      this._props.isActive = false;
      this._props.notifiedAt = new Date();
    }
  }

  public deactivate(): void {
    this._props.isActive = false;
  }

  public get id(): StockAlertId {
    return this._props.id;
  }
  public get customerId(): string {
    return this._props.customerId;
  }
  public get productId(): string {
    return this._props.productId;
  }
  public get isActive(): boolean {
    return this._props.isActive;
  }
  public get notifiedAt(): Date | null {
    return this._props.notifiedAt;
  }
  public get createdAt(): Date {
    return this._props.createdAt;
  }

  public toPersistence(): StockAlertProps {
    return { ...this._props };
  }

  public getOriginalState(): StockAlertProps {
    return { ...this._props };
  }
}

