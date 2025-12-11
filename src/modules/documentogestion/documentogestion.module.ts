import { Module } from '@nestjs/common';
import { DocumentogestionService } from './documentogestion.service';
import { DocumentogestionController } from './documentogestion.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Documentogestion } from './entities/documentogestion.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Documentogestion])],
  controllers: [DocumentogestionController],
  providers: [DocumentogestionService],
})
export class DocumentogestionModule {}
