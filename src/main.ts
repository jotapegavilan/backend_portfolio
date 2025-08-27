import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS para permitir Angular en localhost:4200
  app.enableCors({
    origin: 'http://localhost:4200', // cambia al puerto/domain de tu front
    credentials: true,
  });

  // Validación global de DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,             // elimina campos no definidos en DTO
      forbidNonWhitelisted: true,  // lanza error si envían campos extra
      transform: true,             // convierte tipos automáticamente (ej: string a number)
    }),
  );

  await app.listen(4001);
}
bootstrap();
