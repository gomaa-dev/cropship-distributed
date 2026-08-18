// monitoring/monitoring.controller.ts
import { getQueueToken } from '@nestjs/bullmq';
import { Controller, Get, Param, Post, Body, BadRequestException, NotFoundException } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Queue } from 'bullmq';

import { COMMAND_QUEUES, getAllQueueNames } from '../../config/event-routing.config';
import { CircuitBreakerService } from './services/circut-breaker.service';

@ApiTags('Monitoring')
@Controller('monitoring')
export class MonitoringController {
  constructor(
    private readonly circuitBreaker: CircuitBreakerService,
    private readonly moduleRef: ModuleRef,
  ) {}

  @Get('circuit-breakers')
  @ApiOperation({ summary: 'Circuit breaker states' })
  async getCircuitBreakers() {
    const states = await this.circuitBreaker.getAllStates();
    return {
      timestamp: new Date().toISOString(),
      circuitBreakers: this.formatCircuitStates(states),
    };
  }

  @Get('circuit-breakers/:serviceName')
  @ApiOperation({ summary: 'Circuit breaker state' })
  async getCircuitBreaker(@Param('serviceName') serviceName: string) {
    const state = await this.circuitBreaker.getState(serviceName);
    return {
      serviceName,
      ...state,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('circuit-breakers/:serviceName/reset')
  @ApiOperation({ summary: 'Reset circuit breaker' })
  async resetCircuitBreaker(@Param('serviceName') serviceName: string) {
    await this.circuitBreaker.reset(serviceName);
    return {
      serviceName,
      status: 'reset',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('queue/stats')
  @ApiOperation({ summary: 'Queue statistics' })
  async getQueueStats() {
    const queueNames = getAllQueueNames();
    const queuesStats: Record<string, any> = {};

    await Promise.all(
      queueNames.map(async (name) => {
        try {
          const queueToken = getQueueToken(name);
          const queue = this.moduleRef.get<Queue>(queueToken, { strict: false });
          if (queue) {
            const counts = await queue.getJobCounts();
            queuesStats[name] = {
              counts,
            };
          }
        } catch (err) {
          // Ignore if queue is not registered or not loaded in DI context
        }
      }),
    );

    // Keep backward compatibility for the legacy structure by extracting notification dispatch stats
    const legacyCounts = queuesStats[COMMAND_QUEUES.NOTIFICATION_DISPATCH]?.counts || {
      waiting: 0,
      active: 0,
      completed: 0,
      failed: 0,
      delayed: 0,
    };

    return {
      timestamp: new Date().toISOString(),
      counts: legacyCounts,
      queues: queuesStats,
    };
  }

  @Post('queue/clean')
  @ApiOperation({ summary: 'Clean completed and failed jobs for a queue' })
  async cleanQueue(@Body('queueName') queueName: string) {
    if (!queueName) {
      throw new BadRequestException('Queue name is required');
    }

    const queueToken = getQueueToken(queueName);
    let queue: Queue | null = null;
    try {
      queue = this.moduleRef.get<Queue>(queueToken, { strict: false });
    } catch (err) {
      throw new NotFoundException(`Queue ${queueName} not found in application DI`);
    }

    if (!queue) {
      throw new NotFoundException(`Queue ${queueName} is null or not found`);
    }

    await queue.clean(3600000, 1, 'completed'); // 1 hour
    await queue.clean(86400000, 1, 'failed'); // 24 hours

    return {
      status: 'cleaned',
      queueName,
      timestamp: new Date().toISOString(),
    };
  }

  private formatCircuitStates(states: Map<string, any>) {
    const formatted: Record<string, any> = {};
    states.forEach((state, service) => {
      formatted[service] = {
        ...state,
        isOpen: state.state === 'open',
        timeSinceLastFailure: state.lastFailureTime ? Date.now() - state.lastFailureTime : null,
      };
    });
    return formatted;
  }

  private formatJob(job: any) {
    return {
      id: job.id,
      data: job.data,
      attemptsMade: job.attemptsMade,
      timestamp: job.timestamp,
      failedReason: job.failedReason,
    };
  }
}
