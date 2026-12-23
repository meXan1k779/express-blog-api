const env = process.env.NODE_ENV || 'development';
import path from 'node:path';

export default {
  env,
  isProd: env === 'production',
  port: Number(process.env.PORT) || 3000,
  jsonLimit: '1mb',
  uploadsDir: process.env.UPLOADS_DIR || path.join(process.cwd(), 'uploads'),
  logsDir: process.env.LOGS_DIR || path.join(process.cwd(), 'logs'),
  shutdownTimeoutMs: Number(process.env.SHUTDOWN_TIMEOUT_MS) || 8000,
  cors: {
    origins: (process.env.CORS_ORIGINS || 'http://localhost:5173')
      .split(',')
      .map(origin => origin.trim()),
  },
  rateLimit: {
    limit: Number(process.env.RATE_LIMIT_MAX) || 10,
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15000
  },
};