import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { INotificationDispatchRepository } from '../../domain/contracts/notification-dispatch.repository.interface';
import { INotificationDispatchReadRepository } from '../../domain/contracts/dispatch-read.repository.interface';
import { DISPATCH_REPO_TOKEN, DISPATCH_READ_REPO_TOKEN } from '../../domain/contracts/repository-tokens';
import { NotificationDispatch } from '../../domain/aggregates/notification-dispatch.aggregate';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CreateNotificationDispatchUseCase {
  constructor(
    @Inject(DISPATCH_REPO_TOKEN) private readonly repo: INotificationDispatchRepository,
  ) {}

  async execute(dto: {
    templateId: string;
    userId: string;
    eventId: string;
    aggregateId: string;
    idempotencyKey: string;
    correlationId: string;
    eventPayload: any;
    priority?: string;
  }) {
    const dispatch = new NotificationDispatch({
      id: uuidv4(),
      templateId: dto.templateId,
      userId: dto.userId,
      eventId: dto.eventId,
      aggregateId: dto.aggregateId,
      idempotencyKey: dto.idempotencyKey,
      correlationId: dto.correlationId,
      eventPayload: dto.eventPayload,
      status: 'PENDING',
      priority: dto.priority || 'MEDIUM',
      deliveryAttempts: [],
      createdAt: new Date(),
    });
    await this.repo.save(dispatch);
    return dispatch;
  }
}

@Injectable()
export class UpdateDispatchStatusUseCase {
  constructor(
    @Inject(DISPATCH_REPO_TOKEN) private readonly repo: INotificationDispatchRepository,
  ) {}

  async execute(dto: { id: string; status: string }) {
    const dispatch = await this.repo.findById(dto.id as any);
    if (!dispatch) throw new NotFoundException('Dispatch not found');
    dispatch.status = dto.status;
    if (dto.status === 'COMPLETED') {
      dispatch.complete();
    } else if (dto.status === 'FAILED') {
      dispatch.fail();
    }
    await this.repo.save(dispatch);
    return dispatch;
  }
}

@Injectable()
export class GetDispatchUseCase {
  constructor(
    @Inject(DISPATCH_READ_REPO_TOKEN) private readonly readRepo: INotificationDispatchReadRepository,
  ) {}

  async execute(id: string) {
    return this.readRepo.findById(id);
  }
}

@Injectable()
export class GetDispatchesByCorrelationUseCase {
  constructor(
    @Inject(DISPATCH_READ_REPO_TOKEN) private readonly readRepo: INotificationDispatchReadRepository,
  ) {}

  async execute(correlationId: string) {
    return this.readRepo.findByCorrelation(correlationId);
  }
}


