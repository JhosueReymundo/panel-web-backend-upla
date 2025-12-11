import { Module } from '@nestjs/common';
import { ComunicadosService } from './comunicados.service';
import { ComunicadosController } from './comunicados.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Comunicado } from './entities/comunicado.entity';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports:[TypeOrmModule.forFeature([Comunicado]),
  ScheduleModule.forRoot(),
],
  controllers: [ComunicadosController],
  providers: [ComunicadosService],
})
export class ComunicadosModule {}
