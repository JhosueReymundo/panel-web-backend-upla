import { DataSource, DataSourceOptions } from 'typeorm';
import { config as dotenvConfig } from 'dotenv';
import { databaseOptions } from './src/config/database.config';

// Cargar variables de entorno
dotenvConfig({
  path: `.env.${process.env.NODE_ENV || 'development'}`,
});

// ⚠ Obtener opciones desde la config de Nest
// y castearlas a DataSourceOptions
const options = databaseOptions() as DataSourceOptions;
const isProduction = process.env.NODE_ENV === 'production';

export default new DataSource({
  ...options,

  // CLI usa las rutas fuente
  //entities: ['src/**/*.entity.ts'],
  //migrations: ['src/database/migrations/*.ts'],

  entities: isProduction 
    ? ['dist/src/modules/**/*.entity.js']
    : ['src/modules/**/*.entity.ts'],
  
  migrations: isProduction
    ? ['dist/src/database/migrations/*.js']
    : ['src/database/migrations/*.ts'],


  synchronize: false,
  logging: !isProduction,
});





 