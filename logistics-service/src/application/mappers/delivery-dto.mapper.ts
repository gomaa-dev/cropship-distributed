import { Delivery } from '../../domain/aggregates/delivery.entity';
import { DeliveryDto } from '../../../shared/api/dtos/delivery.dto';

export class DeliveryDtoMapper {
  static toDto(delivery: Delivery): DeliveryDto {
    const props = delivery.toObject();
    return {
      id: props.id.toString(),
      orderId: props.orderId,
      driverId: props.driverId,
      status: props.status,
      deliveryLat: props.deliveryLat,
      deliveryLng: props.deliveryLng,
      estimatedDelivery: props.estimatedDelivery?.toISOString() ?? null,
      actualDelivery: props.actualDelivery?.toISOString() ?? null,
      attemptCount: props.attemptCount,
      attempts: props.attempts.map((a) => {
        const aProps = a.toObject();
        return {
          attemptNumber: aProps.attemptNumber,
          timestamp: aProps.timestamp.toISOString(),
          outcome: aProps.outcome,
          failureReason: aProps.failureReason,
          notes: aProps.notes,
        };
      }),
    };
  }
}
