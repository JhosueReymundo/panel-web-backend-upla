/* import { Module } from '@nestjs/common';
import { SeedsService } from './seeds.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rol } from '../../modules/rol/entities/rol.entity';
import { Usuario } from '../../modules/usuario/entities/usuario.entity';
import { Escuela } from '../../modules/escuela/entities/escuela.entity';
import { Dependencia } from '../../modules/dependencia/entities/dependencia.entity';
import { SeedCommand } from './commands/seed.command';
import { SetupCommand } from './commands/setup.command';

@Module({
  imports:[TypeOrmModule.forFeature([Rol, Usuario, Escuela, Dependencia])],
  providers: [SeedsService, SeedCommand, SetupCommand],
  exports:[SeedsService]
})
export class SeedsModule {}
 */

import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedsService } from './seeds.service';
import { Rol } from '../../modules/rol/entities/rol.entity';
import { Usuario } from '../../modules/usuario/entities/usuario.entity';
import { Escuela } from '../../modules/escuela/entities/escuela.entity';
import { Dependencia } from '../../modules/dependencia/entities/dependencia.entity';
import { SeedCommand } from './commands/seed.command';
import { SetupCommand } from './commands/setup.command';
import databaseConfig from '../../config/database.config';
import appConfig from '../../config/app.config';

@Module({
  imports: [
    // ✅ Importar ConfigModule con la configuración
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
      load: [databaseConfig, appConfig],
      cache: true,
    }),
    
    // ✅ Importar TypeOrmModule con configuración async
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const databaseConfig = configService.get('database');
        if (!databaseConfig) {
          throw new Error('Database configuration not found');
        }
        return databaseConfig;
      },
      inject: [ConfigService],
    }),
    
    // ✅ Importar las entidades específicas
    TypeOrmModule.forFeature([Rol, Usuario, Escuela, Dependencia]),
  ],
  providers: [SeedsService, SeedCommand, SetupCommand],
  exports: [SeedsService],
})
export class SeedsModule {}