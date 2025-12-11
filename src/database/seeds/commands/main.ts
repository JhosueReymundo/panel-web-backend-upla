/* import { CommandFactory } from 'nest-commander';
import { SeedsModule } from '../seeds.module';

async function bootstrap() {
  await CommandFactory.run(SeedsModule, {
    logger: ['error', 'warn', 'log'],
  });
}

bootstrap().catch((error) => {
  console.error('❌ Error ejecutando comando:', error);
  process.exit(1);
}); */
import { CommandFactory } from 'nest-commander';
import { SeedsModule } from '../seeds.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('SeedCommand');
  
  try {
    logger.log('🚀 Iniciando comandos de seed...');
    
    await CommandFactory.run(SeedsModule, {
      logger: ['error', 'warn', 'log'],
      errorHandler: (error) => {
        logger.error('❌ Error ejecutando comando:', error.message);
        process.exit(1);
      },
    });
  } catch (error) {
    logger.error('❌ Error fatal:', error);
    process.exit(1);
  }
}

bootstrap();