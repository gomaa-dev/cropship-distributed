import { Params } from 'nestjs-pino';

export const loggerConfig: Params = {
  pinoHttp: {
    level: process.env.NODE_ENV === 'development' ? 'info' : 'debug',
    transport:
      process.env.NODE_ENV !== 'production'
        ? {
            target: 'pino-pretty',
            options: {
              colorize: true,
              translateTime: 'SYS:hh:mm:ss.l',
              ignore: 'pid,hostname',
            },
          }
        : undefined,

    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url,
          params: req.params,
          query: req.query,
          body: req.raw.body,
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  },
};
