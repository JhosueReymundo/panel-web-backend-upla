import { Module } from '@nestjs/common';
import { EncuestasService } from './encuestas.service';
import { EncuestasController } from './encuestas.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Encuesta } from './entities/encuesta.entity';
import { Opcion } from './entities/opcion.entity';
import { Pregunta } from './entities/pregunta.entity';
import { Respuesta } from './entities/respuesta.entity';
import { RespuestaDetalle } from './entities/respuestadetalle.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Encuesta,Opcion, Pregunta, Respuesta, RespuestaDetalle])],
  controllers: [EncuestasController],
  providers: [EncuestasService],
})
export class EncuestasModule {}
