import { Injectable, OnModuleInit, OnModuleDestroy, Logger, Inject } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OutboxRelayService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(OutboxRelayService.name);
  private timer: NodeJS.Timeout | null = null;
  private isProcessing = false;

  constructor(
    private readonly prisma: PrismaService,
    @Inject('KAFKA_CLIENT') private readonly kafkaClient: ClientKafka,
  ) {}

  onModuleInit() {
    this.startRelayLoop();
  }

  onModuleDestroy() {
    this.stopRelayLoop();
  }

  private startRelayLoop() {
    this.timer = setInterval(() => this.processOutbox(), 1000);
  }

  private stopRelayLoop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private async processOutbox() {
    if (this.isProcessing) return;
    this.isProcessing = true;

    try {
      const pendingEvents = await this.prisma.outboxEvent.findMany({
        where: { status: 'PENDING' },
        orderBy: { createdAt: 'asc' },
        take: 50,
      });

      for (const event of pendingEvents) {
        try {
          await this.kafkaClient.emit(event.eventType, {
            key: event.aggregateId,
            value: event.payload,
          });

          await this.prisma.outboxEvent.update({
            where: { id: event.id },
            data: { status: 'RELAYED', processedAt: new Date() }
          });
        } catch (err) {
          this.logger.error(`Error relaying Postgres event ${event.id}: ${err.message}`);
          await this.prisma.outboxEvent.update({
            where: { id: event.id },
            data: { status: 'FAILED' }
          });
        }
      }
    } catch (err) {
      this.logger.error(`Postgres outbox relay loop failed: ${err.message}`);
    } finally {
      this.isProcessing = false;
    }
  }
}
