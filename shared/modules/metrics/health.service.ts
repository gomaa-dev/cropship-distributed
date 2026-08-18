import { InjectQueue } from '@nestjs/bullmq';
import { Inject, Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import Redis from 'ioredis';

import { COMMAND_QUEUES, SYSTEM_QUEUES } from '@shared/config/event-routing.config';
import { REDIS_CLIENT } from '@shared/modules/cache/constants/cache.constants';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { CircuitBreakerService } from '../monitoring/services/circut-breaker.service';

export interface HealthResult {
  status: 'healthy' | 'degraded' | 'unhealthy' | 'starting';
  uptime: number;
  timestamp: string;
  components: {
    database: { status: 'up' | 'down'; message?: string };
    cache: { status: 'up' | 'down'; message?: string };
    queues: { status: 'up' | 'down' | 'degraded'; message?: string; details?: any };
    circuitBreakers: { status: 'up' | 'down'; details?: any };
  };
}

@Injectable()
export class HealthService {
  private readonly startTime: number;

  constructor(
    private readonly prisma: PrismaService,
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
    @InjectQueue(COMMAND_QUEUES.NOTIFICATION_DISPATCH) private readonly notificationQueue: Queue,
    @InjectQueue(SYSTEM_QUEUES.AUDIT_CRITICAL) private readonly auditQueue: Queue,
    private readonly circuitBreaker: CircuitBreakerService,
  ) {
    this.startTime = Date.now();
  }

  async checkHealth(): Promise<HealthResult> {
    const uptime = Math.floor((Date.now() - this.startTime) / 1000);

    const [dbHealth, cacheHealth, queueHealth, cbHealth] = await Promise.allSettled([
      this.checkDatabase(),
      this.checkCache(),
      this.checkQueues(),
      this.checkCircuitBreakers(),
    ]);

    const components = {
      database:
        dbHealth.status === 'fulfilled'
          ? dbHealth.value
          : { status: 'down' as const, message: String(dbHealth.reason) },
      cache:
        cacheHealth.status === 'fulfilled'
          ? cacheHealth.value
          : { status: 'down' as const, message: String(cacheHealth.reason) },
      queues:
        queueHealth.status === 'fulfilled'
          ? queueHealth.value
          : { status: 'down' as const, message: String(queueHealth.reason) },
      circuitBreakers:
        cbHealth.status === 'fulfilled'
          ? cbHealth.value
          : { status: 'down' as const, details: { error: String(cbHealth.reason) } },
    };

    let status: HealthResult['status'] = 'healthy';

    if (components.database.status === 'down' || components.cache.status === 'down') {
      status = 'unhealthy';
    } else if (
      components.queues.status === 'down' ||
      components.queues.status === 'degraded' ||
      components.circuitBreakers.status === 'down'
    ) {
      status = 'degraded';
    }

    return {
      status,
      uptime,
      timestamp: new Date().toISOString(),
      components,
    };
  }

  private async checkDatabase(): Promise<{ status: 'up' | 'down'; message?: string }> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { status: 'up' };
    } catch (error: any) {
      return { status: 'down', message: error.message };
    }
  }

  private async checkCache(): Promise<{ status: 'up' | 'down'; message?: string }> {
    try {
      const ping = await this.redis.ping();
      if (ping === 'PONG') return { status: 'up' };
      return { status: 'down', message: `Unexpected Redis response: ${ping}` };
    } catch (error: any) {
      return { status: 'down', message: error.message };
    }
  }

  private async checkQueues(): Promise<{
    status: 'up' | 'down' | 'degraded';
    message?: string;
    details?: any;
  }> {
    try {
      const [notificationCounts, auditCounts] = await Promise.all([
        this.notificationQueue.getJobCounts(),
        this.auditQueue.getJobCounts(),
      ]);

      const failed = (notificationCounts.failed || 0) + (auditCounts.failed || 0);
      const waiting = (notificationCounts.waiting || 0) + (auditCounts.waiting || 0);

      let status: 'up' | 'down' | 'degraded' = 'up';
      let message: string | undefined;

      if (failed > 100) {
        status = 'down';
        message = `Too many failed jobs: ${failed}`;
      } else if (waiting > 1000) {
        status = 'degraded';
        message = `Queue backlog: ${waiting} waiting`;
      }

      return {
        status,
        message,
        details: {
          notification: notificationCounts,
          audit: auditCounts,
        },
      };
    } catch (error: any) {
      return { status: 'down', message: error.message };
    }
  }

  private async checkCircuitBreakers(): Promise<{ status: 'up' | 'down'; details?: any }> {
    try {
      const states = await this.circuitBreaker.getAllStates();
      const statesObj: Record<string, any> = {};
      let hasOpen = false;

      states.forEach((state, service) => {
        statesObj[service] = {
          state: state.state,
          failures: state.failures,
          lastFailureTime: state.lastFailureTime,
          isOpen: state.state === 'open',
        };
        if (state.state === 'open') hasOpen = true;
      });

      return {
        status: hasOpen ? 'down' : 'up',
        details: statesObj,
      };
    } catch (error: any) {
      return { status: 'down', details: { error: error.message } };
    }
  }
}
