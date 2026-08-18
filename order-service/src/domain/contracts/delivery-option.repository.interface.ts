export interface IDeliveryOption {
  id: string;
  name: string;
  price: number;
}

export interface IDeliveryOptionRepository {
  findAll(): Promise<IDeliveryOption[]>;
  findById(id: string): Promise<IDeliveryOption | null>;
}
