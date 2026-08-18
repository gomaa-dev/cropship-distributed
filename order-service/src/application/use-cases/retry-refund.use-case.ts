import { Injectable } from '@nestjs/common';
import { RefundRequestId } from '@order/domain/value-objects/refund-request-id.vo';

import { RefundRequestStatus } from '@shared/domain/enums';

import { IRefundRequestRepository } from '../../domain/contracts/refund-request.repository.interface';
import { RefundRequestNotFoundException, RefundRequestStatusException } from '../../domain/exceptions/order.exceptions';

@Injectable()
export class RetryRefundUseCase {
  constructor(private readonly refundRepository: IRefundRequestRepository) {}

  async execute(id: string, adminId: string): Promise<void> {
    const refundRequestId = RefundRequestId.fromString(id);
    const refundRequest = await this.refundRepository.findById(refundRequestId);

    if (!refundRequest) {
      throw new RefundRequestNotFoundException({ id });
    }

    if (refundRequest.status !== RefundRequestStatus.FAILED) {
      throw new RefundRequestStatusException({ status: refundRequest.status });
    }

    // Re-approve to trigger the event flow again
    const props = refundRequest.toObject();
    refundRequest.approve({
      adminId,
      notes: `Retry initiated by admin. Previous notes: ${props.notes || 'None'}`,
      restockingFee: props.restockingFee || undefined,
    });

    await this.refundRepository.save(refundRequest);
  }
}


