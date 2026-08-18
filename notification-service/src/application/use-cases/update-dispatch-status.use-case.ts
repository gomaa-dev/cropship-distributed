import { Injectable, Logger } from '@nestjs/common';
import { INotificationDispatchRepository } from '../../domain/contracts/notification-dispatch.repository.interface';
import { DeliveryAttemptStatus } from '@shared/domain/enums';
import { DispatchId } from '../../domain/aggregates/value-objects/dispatch-id.vo';

@Injectable()
export class UpdateDispatchStatusUseCase {
  private readonly logger = new Logger(UpdateDispatchStatusUseCase.name);

  constructor(private readonly dispatchRepo: INotificationDispatchRepository) {}

  async execute(dispatchId: string): Promise<void> {
    const idVO = DispatchId.fromString(dispatchId);
    const dispatch = await this.dispatchRepo.findById(idVO);
    if (!dispatch) return;

    const attempts = await this.dispatchRepo.findAttemptsByDispatchId(idVO);
    
    const allFinished = attempts.every(a => 
      a.status === DeliveryAttemptStatus.DELIVERED || 
      a.status === DeliveryAttemptStatus.FAILED || 
      a.status === DeliveryAttemptStatus.SKIPPED
    );

    if (allFinished && attempts.length > 0) {
      const allFailed = attempts.every(a => a.status === DeliveryAttemptStatus.FAILED);
      if (allFailed) {
        dispatch.fail();
      } else {
        dispatch.complete();
      }
      await this.dispatchRepo.save(dispatch);
      this.logger.log({ dispatchId, status: dispatch.status }, `Dispatch ${dispatchId} marked as ${dispatch.status}`);
    } else if (attempts.length === 0) {
      this.logger.warn({ dispatchId }, `No attempts found for dispatch ${dispatchId}, keeping status as is`);
    }
  }
}

