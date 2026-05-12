//AI-start
import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.APP_PORT, 10) || 3000,
  name: process.env.APP_NAME || 'NestJS API',
  version: process.env.APP_VERSION || '1.0.0',
  apiPrefix: process.env.API_PREFIX || 'api',
}));
//AI-end