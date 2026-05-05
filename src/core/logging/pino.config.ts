import { Params } from 'nestjs-pino';

interface SerializableRequestLike {
  id?: string;
  method?: string;
  url?: string;
  query?: unknown;
  params?: unknown;
}

interface SerializableResponseLike {
  statusCode?: number;
}

function isDevelopmentEnvironment() {
  return process.env.NODE_ENV !== 'production';
}

export function createPinoLoggerOptions(): Params {
  return {
    pinoHttp: {
      level: isDevelopmentEnvironment() ? 'debug' : 'info',
      transport: isDevelopmentEnvironment()
        ? {
            target: 'pino-pretty',
            options: {
              singleLine: true,
              colorize: true,
              translateTime: 'SYS:standard',
              ignore: 'pid,hostname',
            },
          }
        : undefined,
      autoLogging: {
        ignore: (req) => {
          const url = req.url ?? '';

          return (
            url === '/docs' || url.startsWith('/docs/') || url === '/docs-json'
          );
        },
      },
      redact: {
        paths: [
          'req.headers.authorization',
          'req.headers.cookie',
          'req.body.password',
          'req.body.accessToken',
          'res.headers["set-cookie"]',
        ],
        censor: '[REDACTED]',
      },
      customProps: (req) => ({
        service: 'cms-unipi-backend',
        requestId: req.id,
      }),
      customSuccessMessage: (req, res) =>
        `${req.method} ${req.url} completed with status ${res.statusCode}`,
      customErrorMessage: (req, res, error) =>
        `${req.method} ${req.url} failed with status ${res.statusCode}: ${error.message}`,
      serializers: {
        req(req) {
          const request = req as SerializableRequestLike;

          return {
            id: request.id,
            method: request.method,
            url: request.url,
            query: request.query,
            params: request.params,
          };
        },
        res(res) {
          const response = res as SerializableResponseLike;

          return {
            statusCode: response.statusCode,
          };
        },
      },
    },
    renameContext: 'context',
  };
}
