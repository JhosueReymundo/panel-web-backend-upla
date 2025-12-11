import {Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe} from '@nestjs/common';
import { EncuestasService } from './encuestas.service';
import { CreateEncuestaDto } from './dto/create-encuesta.dto';
import { UpdateEncuestaDto } from './dto/update-encuesta.dto';
import { CreatePreguntaDto } from './dto/create-pregunta.dto';
import { UpdatePreguntaDto } from './dto/update-pregunta.dto';
import { CreateOpcionDto } from './dto/create-opcion.dto';
import { CreateRespuestaDto } from './dto/create-respuesta.dto';
import { EstadoEncuesta } from './entities/encuesta.entity';
import { UpdateOpcionDto } from './dto/update.opcion.dto';
import { CreateRespuestaDetalleDto } from './dto/create-respuesta-detalle.dto';

@Controller('encuestas')
export class EncuestasController {
  constructor(private readonly encuestasService: EncuestasService) {}

  // ========================================
  // ENCUESTAS
  // ========================================

  @Post()
  createEncuesta(@Body() dto: CreateEncuestaDto) {
    return this.encuestasService.createEncuesta(dto);
  }

  @Get()
  findAllEncuestas() {
    return this.encuestasService.findAllEncuestas();
  }

  @Get('publicas')
  findEncuestasPublicas() {
    return this.encuestasService.findEncuestasPublicas();
  }

  @Get(':id')
  findEncuestaById(@Param('id', ParseIntPipe) id: number) {
    return this.encuestasService.findEncuestaById(id);
  }

  @Patch(':id')
  updateEncuesta(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEncuestaDto,
  ) {
    return this.encuestasService.updateEncuesta(id, dto);
  }

  /* @Delete(':id')
  deleteEncuesta(@Param('id', ParseIntPipe) id: number) {
    return this.encuestasService.deleteEncuesta(id);
  } */

  @Delete(':id')
  deleteEncuesta(@Param('id', ParseIntPipe) id: number) {
    return this.encuestasService.deleteEncuestaSimple(id);
  }

  @Patch(':id/visibilidad')
  toggleVisibilidad(
    @Param('id', ParseIntPipe) id: number,
    @Body('esVisible') esVisible: boolean,
  ) {
    return this.encuestasService.toggleVisibilidad(id, esVisible);
  }

  @Patch(':id/estado')
  cambiarEstado(
    @Param('id', ParseIntPipe) id: number,
    @Body('estado') estado: EstadoEncuesta,
  ) {
    return this.encuestasService.cambiarEstado(id, estado);
  }

  // ========================================
  // PREGUNTAS
  // ========================================

  @Post('preguntas')
  createPregunta(@Body() dto: CreatePreguntaDto) {
    return this.encuestasService.createPregunta(dto);
  }

  @Get(':encuestaId/preguntas')
  findPreguntasByEncuesta(@Param('encuestaId', ParseIntPipe) encuestaId: number) {
    return this.encuestasService.findPreguntasByEncuesta(encuestaId);
  }

  @Get('preguntas/:id')
  findPreguntaById(@Param('id', ParseIntPipe) id: number) {
    return this.encuestasService.findPreguntaById(id);
  }

  @Patch('preguntas/:id')
  updatePregunta(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePreguntaDto,
  ) {
    return this.encuestasService.updatePregunta(id, dto);
  }

  @Delete('preguntas/:id')
  deletePregunta(@Param('id', ParseIntPipe) id: number) {
    return this.encuestasService.deletePregunta(id);
  }

  // ========================================
  // OPCIONES
  // ========================================

  @Post('opciones')
  createOpcion(@Body() dto: CreateOpcionDto) {
    return this.encuestasService.createOpcion(dto);
  }

  @Get('preguntas/:preguntaId/opciones')
  findOpcionesByPregunta(@Param('preguntaId', ParseIntPipe) preguntaId: number) {
    return this.encuestasService.findOpcionesByPregunta(preguntaId);
  }

  @Get('opciones/:id')
  findOpcionById(@Param('id', ParseIntPipe) id: number) {
    return this.encuestasService.findOpcionById(id);
  }

  @Patch('opciones/:id')
  updateOpcion(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOpcionDto,
  ) {
    return this.encuestasService.updateOpcion(id, dto);
  }

  @Delete('opciones/:id')
  deleteOpcion(@Param('id', ParseIntPipe) id: number) {
    return this.encuestasService.deleteOpcion(id);
  }

  // ========================================
  // RESPUESTAS (Estudiantes)
  // ========================================

  @Post('respuestas/completa')
  crearRespuestaCompleta(
    @Body() body: { respuesta: CreateRespuestaDto; detalles: CreateRespuestaDetalleDto[] },
  ) {
    return this.encuestasService.crearRespuestaCompleta(body.respuesta, body.detalles);
  }

  @Get(':encuestaId/respuestas')
  findRespuestasByEncuesta(@Param('encuestaId', ParseIntPipe) encuestaId: number) {
    return this.encuestasService.findRespuestasByEncuesta(encuestaId);
  }

  @Get('respuestas/:id')
  findRespuestaById(@Param('id', ParseIntPipe) id: number) {
    return this.encuestasService.findRespuestaById(id);
  }

  // ========================================
  // ESTADÍSTICAS
  // ========================================

  @Get(':id/estadisticas')
  obtenerEstadisticas(@Param('id', ParseIntPipe) id: number) {
    return this.encuestasService.obtenerEstadisticas(id);
  } 
 @Post('respuestas')
async createRespuesta(@Body() dto: CreateRespuestaDto) {
  return this.encuestasService.createRespuesta(dto);
}

@Post('respuestas/detalles')
async createRespuestaDetalle(@Body() dto: CreateRespuestaDetalleDto) {
  return this.encuestasService.createRespuestaDetalle(dto);
}
}