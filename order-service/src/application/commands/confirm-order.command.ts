import { PaymentMethod } from '../../domain/enums/prisma-enums';

export interface ConfirmOrderCommand {
  readonly orderId: string;
  readonly actorId: string | null;
  readonly paymentMethod?: PaymentMethod;
  readonly depositPercentage?: number;
}
