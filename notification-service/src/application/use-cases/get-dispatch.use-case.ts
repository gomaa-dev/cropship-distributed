import { Injectable } from '@nestjs/common';
import { NotificationDispatchNotFoundException } from '../../domain/exceptions/notification.exceptions';
import { INotificationDispatchReadRepository } from '../../domain/contracts/notification-dispatch.read.repository.interface';

@Injectable()
export class GetDispatchUseCase {
  constructor(private readonly dispatchReadRepo: INotificationDispatchReadRepository) {}

  async execute(id: string) {
    const dispatch = await this.dispatchReadRepo.findById(id);
    if (!dispatch) {
      throw new NotificationDispatchNotFoundException({ id });
    }

    const attempts = await this.dispatchReadRepo.findAttemptsByDispatchId(id);
    
    return {
      ...dispatch,
      deliveryAttempts: attempts,
    };
  }
}



