import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { HealthService } from './health.service';

/**
 * Controller for the system health endpoint.
 */
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  async getHealth(@Res() res: Response): Promise<void> {
    const result = await this.healthService.checkHealth();
    
    // HTTP 200 for healthy/degraded, HTTP 503 for unhealthy
    const statusCode = result.status === 'unhealthy' ? 503 : 200;
    
    res.status(statusCode).json(result);
  }
}
