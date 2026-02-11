import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './logging/logging.interceptor';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // удаляет лишние поля
      forbidNonWhitelisted: true, // ошибка если есть лишние поля
      transform: true, // автоматически преобразует типы
    }),
  );

  app.useGlobalInterceptors(new LoggingInterceptor());

   const config = new DocumentBuilder()
    .setTitle('Tasks API')
    .setDescription('Learning NestJS')
    .setVersion('1.0')
    .addBearerAuth() // для JWT
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
