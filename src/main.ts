import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { error } from 'console';

async function  bootstrap() {
  const logger =new Logger('Bootstrap');

  // Crear la aplicación
  const app= await NestFactory.create(AppModule, {
    logger: process.env.NODE_ENV=='production'
    ? ['error', 'warn', 'log'] 
    : ['error', 'warn', 'log', 'debug', 'verbose'],
  });

  // Obtener ConfigService
  const configService=app.get(ConfigService);

  // Prefijo global de API
  const apiPrefix=configService.get('app.apiPrefix');
  app.setGlobalPrefix(apiPrefix);

    // Global Validation Pipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist:true,
    forbidNonWhitelisted:true,
    transform:true,
    transformOptions:{
      enableImplicitConversion:true,
    },
  }));

  // CORS
  const corsOrigen= configService.get('app.cors.origin');
  app.enableCors({
    origin:corsOrigen,
    credentials:true,
    methods:['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders:['Content-Type', 'Authorization', 'Accept',]
  });

   // Graceful shutdown
  app.enableShutdownHooks();

   // Iniciar servidor
  const port=configService.get('app.port');
  const nodeEnv=configService.get('app.nodeEnv');


  await app.listen(port, '0.0.0.0');

  // Handler de errores no capturados

  process.on('unhandledRejection', (reason, promise)=>{
    logger.error('Unhandled Reajection at:', promise, 'reason:', reason);
  });

  process.on('uncaughtException', (error)=>{
    logger.error('Uncaugh Exception:', error);
    process.exit(1);
  });
}

bootstrap();