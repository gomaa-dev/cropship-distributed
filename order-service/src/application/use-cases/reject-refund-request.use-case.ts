import { Injectable } from '@nestjs/common';
import { RefundRequestNotFoundException } from '../../domain/exceptions/order.exceptions';
import { RefundRequestId } from '@order/domain/value-objects/refund-request-id.vo';

import { IRefundRequestRepository } from '../../domain/contracts/refund-request.repository.interface';
import { RejectRefundRequestCommand } from '../commands/reject-refund-request.command';

@Injectable()
export class RejectRefundRequestUseCase {
  constructor(private readonly refundRepository: IRefundRequestRepository) {}

  async execute(command: RejectRefundRequestCommand): Promise<void> {
    const refundRequestId = RefundRequestId.fromString(command.refundRequestId);
    const refundRequest = await this.refundRepository.findById(refundRequestId);

    if (!refundRequest) {
      throw new RefundRequestNotFoundException({ id: command.refundRequestId });
    }

    // Domain entity handles validation and events
    refundRequest.reject({
      adminId: command.adminId,
      reason: command.reason,
      notes: command.notes,
    });

    await this.refundRepository.save(refundRequest);
  }
}



