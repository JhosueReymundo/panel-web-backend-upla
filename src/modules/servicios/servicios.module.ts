import { Module } from '@nestjs/common';
import { ServiciosService } from './servicios.service';
import { ServiciosController } from './servicios.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Servicio } from './entities/servicio.entity';
import { ServicioDetalle } from './entities/servicio-detalle.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Servicio, ServicioDetalle])],
  controllers: [ServiciosController],
  providers: [ServiciosService],
})
export class ServiciosModule {}
