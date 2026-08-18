import { OrderStatus } from '../../enums/order-status.enum';

export interface OrderStatusHistoryProps {
  id: number;
  orderId: string;
  status: OrderStatus;
  notes: string | null;
  createdBy: string | null;
  createdAt: Date;
}

export interface OrderStatusHistoryPersistenceProps {
  id: number;
  orderId: string;
  status: OrderStatus;
  notes: string | null;
  createdBy: string | null;
  createdAt: Date;
}

export class OrderStatusHistory {
  private constructor(private readonly _props: OrderStatusHistoryProps) {}

  static rehydrate(props: OrderStatusHistoryProps): OrderStatusHistory {
    return new OrderStatusHistory(props);
  }

  static createEntry(props: {
    orderId: string;
    status: OrderStatus;
    notes: string | null;
    createdBy: string | null;
  }): OrderStatusHistory {
    return new OrderStatusHistory({
      id: 0,
      orderId: props.orderId,
      status: props.status,
      notes: props.notes,
      createdBy: props.createdBy,
      createdAt: new Date(),
    });
  }

  get id(): number { return this._props.id; }
  get orderId(): string { return this._props.orderId; }
  get status(): OrderStatus { return this._props.status; }
  get notes(): string | null { return this._props.notes; }
  get createdBy(): string | null { return this._props.createdBy; }
  get createdAt(): Date { return this._props.createdAt; }

  toObject(): OrderStatusHistoryProps {
    return { 
      ...this._props,
      createdAt: new Date(this._props.createdAt)
    };
  }

  toPersistence(): OrderStatusHistoryPersistenceProps {
    return {
      ...this._props
    };
  }
}
