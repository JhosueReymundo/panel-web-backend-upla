import {Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, ParseIntPipe,} from '@nestjs/common';
import { EscuelaService } from './escuela.service';
import { CreateEscuelaDto } from './dto/create-escuela.dto';
import { UpdateEscuelaDto } from './dto/update-escuela.dto';

@Controller('escuela')
export class EscuelaController {
  constructor(private readonly escuelaService: EscuelaService) {}

  // CREATE
  @Post()
  create(@Body() createEscuelaDto: CreateEscuelaDto) {
    return this.escuelaService.create(createEscuelaDto);
  }

  // GET ALL
  @Get()
  findAll() {
    return this.escuelaService.findAll();
  }

  // GET ONE
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number, // transforma y valida id
  ) {
    return this.escuelaService.findOne(id);
  }

  // UPDATE
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEscuelaDto: UpdateEscuelaDto,
  ) {
    return this.escuelaService.update(id, updateEscuelaDto);
  }

  // DELETE
  @Delete(':id')
  @HttpCode(204) // 204 No Content (estándar en REST)
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.escuelaService.remove(id);
  }
}

