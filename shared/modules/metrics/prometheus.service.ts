import { Injectable, OnModuleInit } from '@nestjs/common';
import { Registry, collectDefaultMetrics, register } from 'prom-client';

/**
 * Service to manage Prometheus metrics using prom-client.
 * Registers default Node.js metrics and provides the global registry.
 */
@Injectable()
export class PrometheusService implements OnModuleInit {
  private readonly registry: Registry;

  constructor() {
    this.registry = register;
  }

  onModuleInit(): void {
    // Collect default Node.js metrics (CPU, Memory, Event Loop, etc.)
    collectDefaultMetrics({ register: this.registry, prefix: 'cropship_system_' });
  }

  /**
   * Returns the current metrics in Prometheus text exposition format.
   */
  async getMetricsText(): Promise<string> {
    return this.registry.metrics();
  }

  /**
   * Returns the correct Content-Type for Prometheus metrics.
   */
  getContentType(): string {
    return register.contentType;
  }

  /**
   * Provides access to the global registry for other services to register their metrics.
   */
  getRegistry(): Registry {
    return this.registry;
  }
}
