import { Delivery } from '../aggregates/delivery.entity';
import { DeliveryId } from '@logistics/domain/value-objects/delivery-id.vo';

export abstract class IDeliveryRepository {
  abstract save(delivery: Delivery): Promise<void>;
  abstract findById(id: DeliveryId): Promise<Delivery | null>;
  abstract findByOrderId(orderId: string): Promise<Delivery | null>;
  abstract findActiveByDriverId(driverId: string): Promise<Delivery | null>;
}


