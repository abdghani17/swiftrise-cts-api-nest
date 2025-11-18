// ...existing code...
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { getCorsConfig } from './config/cors.config';
import { validationPipeConfig } from './config/validation.config';
import { setupSwagger } from './config/swagger.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { logger: false });
  app.setGlobalPrefix('/api');

  const configService = app.get(ConfigService);

  // Cors
  app.enableCors(getCorsConfig(configService));

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe(validationPipeConfig));

  // Winston logger
  const logger = app.get<Logger>(WINSTON_MODULE_NEST_PROVIDER);
  app.useLogger(logger);

  // Swagger
  setupSwagger(app);

  await app.listen(process.env.APP_PORT ?? 3000);
}

bootstrap().catch((error) => {
  console.error('Failed to start the application:', error);
  process.exit(1);
});
