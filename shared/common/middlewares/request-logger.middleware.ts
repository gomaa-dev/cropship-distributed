import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { Logger } from 'nestjs-pino';
import { AccessTokenContent } from '../../domain/types/access-token-content';

@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  constructor(private readonly logger: Logger) {}

  use(req: Request, res: Response, next: NextFunction) {
    const user = req.user as AccessTokenContent; // assuming JWT auth added user to req

    if (user) {
      req.log = req.log.child({
        userId: user.userId,
      });
    }

    next();
  }
}
