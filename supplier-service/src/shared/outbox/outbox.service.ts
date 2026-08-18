import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { KafkaEventEnvelope } from '../kafka/kafka-event.envelope';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class OutboxService {
  private readonly logger = new Logger(OutboxService.name);

  constructor(private readonly prisma: PrismaService) {}

  async saveEvent<T>(
    tx: any,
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
      await tx.outboxEvent.create({
        data: {
          aggregateType,
          aggregateId,
          eventType,
          payload: envelope as any,
          status: 'PENDING',
        }
      });
      this.logger.debug(`Saved Postgres outbox event: ${eventType}`);
    } catch (error) {
      this.logger.error(`Failed to save Postgres outbox event: ${error.message}`);
      throw error;
    }
  }
}
