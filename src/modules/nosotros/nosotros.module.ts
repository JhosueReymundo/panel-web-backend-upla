import { Module } from '@nestjs/common';
import { NosotrosService } from './nosotros.service';
import { NosotrosController } from './nosotros.controller';
import { Equipo } from './entities/equipo.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mision } from './entities/mision.entity';
import { Vision } from './entities/vision.entity';
import { Valor } from './entities/valor.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Equipo, Mision, Vision, Valor])],
  controllers: [NosotrosController],
  providers: [NosotrosService],
})
export class NosotrosModule {}
