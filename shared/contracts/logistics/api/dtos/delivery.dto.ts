export class DeliveryAttemptDto {
  attemptNumber: number;
  timestamp: string;
  outcome: string;
  failureReason?: string | null;
  notes?: string | null;
}

export class DeliveryDto {
  id: string;
  orderId: string;
  driverId?: string | null;
  status: string;
  deliveryLat?: number | null;
  deliveryLng?: number | null;
  estimatedDelivery?: string | null;
  actualDelivery?: string | null;
  attemptCount: number;
  attempts: DeliveryAttemptDto[];
}
