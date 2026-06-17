import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import dns from "node:dns"
import { ValidationPipe } from '@nestjs/common';
async function bootstrap() {
  dns.setServers(['0.0.0.0', '8.8.8.8']); 
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true
  }))
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
