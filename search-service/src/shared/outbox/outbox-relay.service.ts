import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class OutboxRelayService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(OutboxRelayService.name);
  private timer: NodeJS.Timeout | null = null;
  private isProcessing = false;

  constructor(
    @InjectModel('OutboxEvent') private readonly outboxModel: Model<any>,
    private readonly kafkaClient: ClientKafka,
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
      const pendingEvents = await this.outboxModel.find({ status: 'PENDING' })
        .sort({ createdAt: 1 })
        .limit(50);

      for (const event of pendingEvents) {
        try {
          await this.kafkaClient.emit(event.eventType, {
            key: event.aggregateId,
            value: event.payload,
          });

          await this.outboxModel.updateOne(
            { _id: event._id },
            { status: 'RELAYED', processedAt: new Date() }
          );
        } catch (err) {
          this.logger.error(`Error relaying MongoDB event ${event._id}: ${err.message}`);
          await this.outboxModel.updateOne(
            { _id: event._id },
            { $inc: { retryCount: 1 }, status: 'FAILED' }
          );
        }
      }
    } catch (err) {
      this.logger.error(`MongoDB outbox relay loop failed: ${err.message}`);
    } finally {
      this.isProcessing = false;
    }
  }
}
