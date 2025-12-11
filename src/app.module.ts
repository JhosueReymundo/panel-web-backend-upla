import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import databaseConfig from './config/database.config';
import appConfig from './config/app.config';
import { validate } from './config/env.validation';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ServiciosModule } from './modules/servicios/servicios.module';
import { ComunicadosModule } from './modules/comunicados/comunicados.module';
import { HorariosModule } from './modules/horarios/horarios.module';
import { DocumentogestionModule } from './modules/documentogestion/documentogestion.module';
import { NosotrosModule } from './modules/nosotros/nosotros.module';
import { ProductosModule } from './modules/productos/productos.module';
import { EncuestasModule } from './modules/encuestas/encuestas.module';
import { HomeModule } from './modules/home/home.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { EscuelaModule } from './modules/escuela/escuela.module';
import { RolModule } from './modules/rol/rol.module';
import { UsuarioModule } from './modules/usuario/usuario.module';
import { DependenciaModule } from './modules/dependencia/dependencia.module';
import { AuthModule } from './modules/auth/auth.module';
import { SeedsModule } from './database/seeds/seeds.module';
import { HealthController } from './health/health.controller';


@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
    envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
    //ignoreEnvFile: true,
    load: [databaseConfig, appConfig],
    cache:true,
    validate,
  }),
  TypeOrmModule.forRootAsync({
    imports:[ConfigModule],
    useFactory:(configService:ConfigService)=>{
      const databaseConfig = configService.get('database');
      if (!databaseConfig) {
          throw new Error('Database configuration not found');
        }
         return databaseConfig;
    },
    inject:[ConfigService],
  }),
  /* ServeStaticModule.forRoot({
    rootPath:join(__dirname, '..', 'uploads'),
    serveRoot:'/uploads',
  }), */
  // ✅ CONFIGURACIÓN CORRECTA
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
      exclude: ['/api*'],
    }),
  ServiciosModule,
  ComunicadosModule,
  HorariosModule,
  DocumentogestionModule,
  NosotrosModule,
  ProductosModule,
  EncuestasModule,
  HomeModule,
  EscuelaModule,
  RolModule,
  UsuarioModule,
  DependenciaModule,
  AuthModule,
  SeedsModule,
],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {
  constructor(private configService:ConfigService){
    const nodeEnv=this.configService.get('app.nodeEnv');
    const port=this.configService.get('app.port');
    const dbhost=this.configService.get('database.host');
  } 
}
