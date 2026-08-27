import { IOrderApi } from '@shared/contracts/order/api/order-api.interface';
import { SubmitPaymentDto } from '../../../application/dtos/manual/submit-payment.dto';
import { IPaymentRepository } from '../../../domain/contracts/payment.repository.interface';
import { PaymentTransaction } from '../../../domain/aggregates/entities/payment-transaction.entity';
import { BadRequestException, ForbiddenException, Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PaymentTransactionType, PaymentMethod } from '../../../domain/enums/prisma-enums';
import { IStorageService } from '@shared/infra/storage/contracts/storage-service.interface';

@Injectable()
export class SubmitManualPaymentUseCase {
  private readonly logger = new Logger(SubmitManualPaymentUseCase.name);

  constructor(
    private readonly orderApi: IOrderApi,
    private readonly paymentRepository: IPaymentRepository,
    @Inject(IStorageService)
    private readonly storageService: IStorageService,
  ) {}

  async execute(orderId: string, userId: string, dto: SubmitPaymentDto) {
    this.logger.log({ orderId, userId }, 'Submitting manual deposit payment proof');

    const order = await this.orderApi.getOrderById(orderId);
    if (!order) throw new NotFoundException(`Order ${orderId} not found`);
    if (order.customerId !== userId) throw new ForbiddenException('Order does not belong to user');

    const payment = await this.paymentRepository.findByOrderId(orderId);
    if (!payment) throw new NotFoundException(`Payment record for order ${orderId} not found`);

    // Consolidate all screenshot keys (both single screenshotUrl and screenshotUrls array)
    const sourceKeys: string[] = [];
    if (dto.screenshotUrl) {
      sourceKeys.push(...dto.screenshotUrl.split(',').map((s: string) => s.trim()).filter(Boolean));
    }
    if (dto.screenshotUrls) {
      sourceKeys.push(...dto.screenshotUrls.map((s: string) => s.trim()).filter(Boolean));
    }

    if (sourceKeys.length === 0) {
      throw new BadRequestException('At least one screenshot is required');
    }

    // 1. Promote screenshots in R2 storage first (BEFORE database commit)
    const promotionResults = await Promise.all(
      sourceKeys.map(async (sourceKey) => {
        const isPendingKey = sourceKey.startsWith('payments/pending/');
        const destinationKey = isPendingKey
          ? sourceKey.replace('payments/pending/', `payments/${orderId}/proof/`)
          : sourceKey;

        if (isPendingKey) {
          try {
            await this.storageService.copyPrivate(sourceKey, destinationKey);
            this.logger.log(
              { orderId, sourceKey, destinationKey },
              'Successfully copied payment screenshot proof to permanent folder.'
            );
          } catch (err) {
            this.logger.error(
              { orderId, sourceKey, destinationKey, err },
              'Failed to copy payment screenshot proof from pending to permanent folder!'
            );
            throw err; // fail the Promise.all
          }
        }
        return { sourceKey, destinationKey, isPendingKey };
      })
    );

    const destinationKeys = promotionResults.map(r => r.destinationKey);

    // 2. Create payment transaction entity with destinationKeys
    const transaction = PaymentTransaction.create({
      paymentId: payment.id.toString(),
      type: PaymentTransactionType.DEPOSIT,
      method: dto.method,
      walletPhone: dto.walletPhone,
      instapayAddress: dto.instapayAddress,
      senderName: dto.senderName,
      screenshotUrls: destinationKeys,
      reference: dto.reference,
    });

    // 3. Update payment aggregate
    const isSplit = order.paymentMethod === 'SPLIT_PAYMENT';
    payment.submitManualPayment(transaction, isSplit, userId);

    // 4. Save aggregate (persistence strategy handles details)
    await this.paymentRepository.save(payment);

    // 5. Delete the pending copies (Best-effort, non-blocking)
    for (const res of promotionResults) {
      if (res.isPendingKey) {
        try {
          await this.storageService.deletePrivate(res.sourceKey);
        } catch (err) {
          this.logger.warn(
            { orderId, sourceKey: res.sourceKey, err },
            'Failed to delete temporary pending payment screenshot source key (will be cleaned up by lifecycle rule).'
          );
        }
      }
    }

    return payment.toPersistence();
  }
}





