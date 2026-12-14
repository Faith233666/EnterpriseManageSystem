import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { Request, Response } from 'express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 统一 API 前缀
  app.setGlobalPrefix('api');

  // Render HTTP 健康检查不经过 Nest 全局鉴权守卫。
  app.getHttpAdapter()
    .getInstance()
    .get('/healthz', (_request: Request, response: Response) => {
      response.status(200).json({ status: 'ok' });
    });

  // 全局参数校验
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const configuredOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  // CORS（本地开发地址 + 线上前端地址）
  app.enableCors({
    origin: [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      ...configuredOrigins,
    ],
    credentials: true,
  });

  const port = process.env.PORT ? Number(process.env.PORT) : 3000;
  await app.listen(port, '0.0.0.0');
  const address = app.getHttpServer().address();
  const boundAddress =
    typeof address === 'string'
      ? address
      : address
        ? `${address.address}:${address.port}`
        : 'unknown';
  // eslint-disable-next-line no-console
  console.log(`🚀 Backend listening on ${boundAddress}; API prefix: /api`);
}

bootstrap();
