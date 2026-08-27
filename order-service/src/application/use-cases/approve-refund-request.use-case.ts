import { Injectable } from '@nestjs/common';
import { Money } from '@shared/domain/value-object/money.vo';
import { RefundRequestId } from '@shared/domain/value-object/refund-request-id.vo';

import { IRefundRequestRepository } from '../../domain/contracts/refund-request.repository.interface';
import { RefundRequestNotFoundException } from '../../domain/exceptions/order.exceptions';
import { ApproveRefundRequestCommand } from '../commands/approve-refund-request.command';

@Injectable()
export class ApproveRefundRequestUseCase {
  constructor(private readonly refundRepository: IRefundRequestRepository) {}

  async execute(command: ApproveRefundRequestCommand): Promise<void> {
    const refundRequestId = RefundRequestId.fromString(command.refundRequestId);
    const refundRequest = await this.refundRepository.findById(refundRequestId);

    if (!refundRequest) {
      throw new RefundRequestNotFoundException({ id: command.refundRequestId });
    }

    const restockingFee =
      command.restockingFee !== undefined
        ? Money.fromCents(command.restockingFee, refundRequest.toObject().amount.currency)
        : undefined;

    // The domain entity handles status validation and invariant checks (like fee < amount)
    refundRequest.approve({
      adminId: command.adminId,
      notes: command.notes,
      restockingFee,
    });

    await this.refundRepository.save(refundRequest);
  }
}


