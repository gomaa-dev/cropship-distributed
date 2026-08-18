import { Injectable, Logger, BadRequestException } from '@nestjs/common';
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
    if (!aggregateId || !eventType) {
      throw new BadRequestException('Outbox event requires valid aggregateId and eventType');
    }

    const db = tx || this.prisma;
    const eventId = uuidv4();
    const envelope: KafkaEventEnvelope<T> = {
      eventId,
      eventType,
      aggregateId,
      aggregateType: aggregateType || 'Product',
      producerService: producerService || 'catalog-product-service',
      timestamp: new Date().toISOString(),
      correlationId,
      version: 1,
      payload,
    };

    try {
      await db.outboxEvent.create({
        data: {
          aggregateType: aggregateType || 'Product',
          aggregateId,
          eventType,
          payload: envelope as any,
          status: 'PENDING',
        }
      });
      this.logger.debug(`Saved outbox event: ${eventType}`);
    } catch (error: any) {
      this.logger.error(`Failed to save outbox event: ${error.message}`);
      throw error;
    }
  }

  async persistEvent(event: any, tx?: any): Promise<void> {
    const aggId = event.aggregateId || event.id || 'unknown';
    const eventType = event.eventType || event.constructor?.name || 'DomainEvent';
    await this.saveEvent(
      tx || this.prisma,
      event.aggregateType || 'Product',
      aggId,
      eventType,
      'catalog-product-service',
      event
    );
  }
}
