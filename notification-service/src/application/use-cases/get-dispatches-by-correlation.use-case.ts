import { Injectable } from '@nestjs/common';
import { INotificationNotificationDispatchReadRepository, DispatchSummaryDto } from '../../domain/contracts/notification-dispatch.read.repository.interface';

@Injectable()
export class GetDispatchesByCorrelationUseCase {
  constructor(private readonly dispatchReadRepo: INotificationNotificationDispatchReadRepository) {}

  async execute(correlationId: string): Promise<DispatchSummaryDto[]> {
    return this.dispatchReadRepo.findByCorrelationId(correlationId);
  }
}


