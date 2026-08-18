import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';

import { Public } from '../../common/decorators/is-public.decorator';
import { PrometheusService } from './prometheus.service';

/**
 * Controller for the Prometheus metrics endpoint.
 */
@Public()
@Controller('metrics')
export class MetricsController {
  constructor(private readonly prometheusService: PrometheusService) {}

  @Get()
  async getMetrics(@Res() res: Response): Promise<void> {
    const metricsText = await this.prometheusService.getMetricsText();
    res.set('Content-Type', this.prometheusService.getContentType());
    res.end(metricsText);
  }
}
