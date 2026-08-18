import { Controller, Get } from '@nestjs/common';
import { OutboxMetricsService } from './outbox-metrics.service';

@Controller('health/outbox')
export class OutboxHealthController {
  constructor(private readonly metrics: OutboxMetricsService) {}

  @Get()
  async getHealth() {
    const queueHealth = await this.metrics.getQueueHealth();
    const runtimeMetrics = this.metrics.getRuntimeMetrics();
    const eventStats = this.metrics.getEventTypeStats();

    return {
      status: this.determineHealthStatus(queueHealth),
      queue: queueHealth,
      runtime: runtimeMetrics,
      eventTypes: eventStats,
    };
  }

  private determineHealthStatus(queueHealth: any): 'healthy' | 'degraded' | 'critical' {
    // Critical: lots of dead letters or processing lag > 5 minutes
    if (queueHealth.deadLetters > 100 || (queueHealth.processingLag && queueHealth.processingLag > 300000)) {
      return 'critical';
    }

    // Degraded: significant pending queue or processing lag > 1 minute
    if (queueHealth.pending > 1000 || (queueHealth.processingLag && queueHealth.processingLag > 60000)) {
      return 'degraded';
    }

    return 'healthy';
  }
}
