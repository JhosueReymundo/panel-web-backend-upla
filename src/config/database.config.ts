import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const databaseOptions = (): TypeOrmModuleOptions => {

  const required = ['DB_HOST', 'DB_PORT', 'DB_USERNAME', 'DB_NAME'];
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    throw new Error(
      `Faltan variables de entorno: ${missing.join(', ')}. ` +
      `Verifica tu archivo .env.${process.env.NODE_ENV || 'development'}`
    );
  }

  const isProduction = process.env.NODE_ENV === 'production';
  const isDevelopment = process.env.NODE_ENV === 'development';

  return {
    type: 'mysql',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT!, 10),
    username: process.env.DB_USERNAME!,
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME,

    // Para NEST (soporta .ts y .js compilado)
    entities: [__dirname + '/../modules/**/*.entity{.ts,.js}'],
    migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],

    autoLoadEntities: true,
    migrationsRun: false,
    synchronize: false,

    charset: 'utf8mb4',
    timezone: 'Z',

    logging: isDevelopment ? ['query', 'error', 'warn'] : ['error'],
    logger: 'advanced-console',

    poolSize: isProduction ? 10 : 5,
    retryAttempts: isProduction ? 5 : 3,
    retryDelay: 3000,
  };
};

export default registerAs('database', databaseOptions);

