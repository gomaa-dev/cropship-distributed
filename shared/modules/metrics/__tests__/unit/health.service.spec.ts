import { getQueueToken } from '@nestjs/bullmq';
import { Test, TestingModule } from '@nestjs/testing';

import { COMMAND_QUEUES, SYSTEM_QUEUES } from '@shared/config/event-routing.config';
import { REDIS_CLIENT } from '@shared/modules/cache/constants/cache.constants';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { CircuitBreakerService } from '../../../monitoring/services/circut-breaker.service';
import { HealthService } from '../../health.service';

describe('HealthService', () => {
  let service: HealthService;
  let prisma: any;
  let redis: any;
  let notificationQueue: any;
  let auditQueue: any;
  let circuitBreaker: any;

  beforeEach(async () => {
    prisma = {
      $queryRaw: jest.fn().mockResolvedValue([{ 1: 1 }]),
    };
    redis = {
      ping: jest.fn().mockResolvedValue('PONG'),
    };
    notificationQueue = {
      getJobCounts: jest
        .fn()
        .mockResolvedValue({ waiting: 0, active: 0, completed: 0, failed: 0, delayed: 0 }),
    };
    auditQueue = {
      getJobCounts: jest
        .fn()
        .mockResolvedValue({ waiting: 0, active: 0, completed: 0, failed: 0, delayed: 0 }),
    };
    circuitBreaker = {
      getAllStates: jest.fn().mockResolvedValue(new Map()),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HealthService,
        { provide: PrismaService, useValue: prisma },
        { provide: REDIS_CLIENT, useValue: redis },
        {
          provide: getQueueToken(COMMAND_QUEUES.NOTIFICATION_DISPATCH),
          useValue: notificationQueue,
        },
        { provide: getQueueToken(SYSTEM_QUEUES.AUDIT_CRITICAL), useValue: auditQueue },
        { provide: CircuitBreakerService, useValue: circuitBreaker },
      ],
    }).compile();

    service = module.get<HealthService>(HealthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return healthy when all components are up', async () => {
    const result = await service.checkHealth();
    expect(result.status).toBe('healthy');
    expect(result.components.database.status).toBe('up');
    expect(result.components.cache.status).toBe('up');
    expect(result.components.queues.status).toBe('up');
    expect(result.components.circuitBreakers.status).toBe('up');
  });

  it('should return unhealthy when database is down', async () => {
    prisma.$queryRaw.mockRejectedValue(new Error('DB Connection Failed'));
    const result = await service.checkHealth();
    expect(result.status).toBe('unhealthy');
    expect(result.components.database.status).toBe('down');
  });

  it('should return unhealthy when cache is down', async () => {
    redis.ping.mockRejectedValue(new Error('Redis Connection Failed'));
    const result = await service.checkHealth();
    expect(result.status).toBe('unhealthy');
    expect(result.components.cache.status).toBe('down');
  });

  it('should return degraded when queues are down', async () => {
    notificationQueue.getJobCounts.mockRejectedValue(new Error('Queue Error'));
    const result = await service.checkHealth();
    expect(result.status).toBe('degraded');
    expect(result.components.queues.status).toBe('down');
  });

  it('should return degraded when a circuit breaker is open', async () => {
    circuitBreaker.getAllStates.mockResolvedValue(
      new Map([['test-service', { state: 'open', failures: 5 }]]),
    );
    const result = await service.checkHealth();
    expect(result.status).toBe('degraded');
    expect(result.components.circuitBreakers.status).toBe('down');
  });
});
