import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { KafkaEventEnvelope } from '../kafka/kafka-event.envelope';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class OutboxService {
  private readonly logger = new Logger(OutboxService.name);

  constructor(
    @InjectModel('OutboxEvent') private readonly outboxModel: Model<any>,
  ) {}

  async saveEvent<T>(
    session: any,
    aggregateType: string,
    aggregateId: string,
    eventType: string,
    producerService: string,
    payload: T,
    correlationId?: string,
  ): Promise<void> {
    const eventId = uuidv4();
    const envelope: KafkaEventEnvelope<T> = {
      eventId,
      eventType,
      aggregateId,
      aggregateType,
      producerService,
      timestamp: new Date().toISOString(),
      correlationId,
      version: 1,
      payload,
    };

    try {
      const doc = new this.outboxModel({
        aggregateType,
        aggregateId,
        eventType,
        payload,
        status: 'PENDING',
      });
      await doc.save({ session });
      this.logger.debug(`Saved MongoDB outbox event: ${eventType}`);
    } catch (error) {
      this.logger.error(`Failed to save MongoDB outbox event: ${error.message}`);
      throw error;
    }
  }
}
