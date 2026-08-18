import { Test, TestingModule } from '@nestjs/testing';
import { PrometheusService } from '../../prometheus.service';
import { register } from 'prom-client';

describe('PrometheusService', () => {
  let service: PrometheusService;

  beforeEach(async () => {
    // Clear registry before each test to avoid "Metric with name X already exists" errors
    register.clear();
    
    const module: TestingModule = await Test.createTestingModule({
      providers: [PrometheusService],
    }).compile();

    service = module.get<PrometheusService>(PrometheusService);
    service.onModuleInit();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return metrics text', async () => {
    const metrics = await service.getMetricsText();
    expect(typeof metrics).toBe('string');
    // Should contain some default metrics
    expect(metrics).toContain('cropship_system_');
  });

  it('should return correct content type', () => {
    const contentType = service.getContentType();
    expect(contentType).toContain('text/plain');
  });

  it('should return the registry', () => {
    const registry = service.getRegistry();
    expect(registry).toBeDefined();
    expect(registry).toBe(register);
  });
});
