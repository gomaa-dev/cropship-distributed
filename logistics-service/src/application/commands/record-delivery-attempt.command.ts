export interface RecordDeliveryAttemptCommand {
  deliveryId: string;
  outcome: 'SUCCESS' | 'FAILED';
  failureReason?: string | null;
  notes?: string | null;
}
