
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Encuesta, EstadoEncuesta } from './entities/encuesta.entity';
import { Pregunta, TipoPregunta } from './entities/pregunta.entity';
import { Opcion } from './entities/opcion.entity';
import { Respuesta } from './entities/respuesta.entity';
import { RespuestaDetalle } from './entities/respuestadetalle.entity';
import { CreateEncuestaDto } from './dto/create-encuesta.dto';
import { UpdateEncuestaDto } from './dto/update-encuesta.dto';
import { CreatePreguntaDto } from './dto/create-pregunta.dto';
import { UpdatePreguntaDto } from './dto/update-pregunta.dto';
import { CreateOpcionDto } from './dto/create-opcion.dto';
import { CreateRespuestaDto } from './dto/create-respuesta.dto';
import { UpdateOpcionDto } from './dto/update.opcion.dto';
import { CreateRespuestaDetalleDto } from './dto/create-respuesta-detalle.dto';

@Injectable()
export class EncuestasService {
  constructor(
    @InjectRepository(Encuesta)
    private encuestaRepo: Repository<Encuesta>,
    @InjectRepository(Pregunta)
    private preguntaRepo: Repository<Pregunta>,
    @InjectRepository(Opcion)
    private opcionRepo: Repository<Opcion>,
    @InjectRepository(Respuesta)
    private respuestaRepo: Repository<Respuesta>,
    @InjectRepository(RespuestaDetalle)
    private respuestaDetalleRepo: Repository<RespuestaDetalle>,
    private dataSource: DataSource
  ) {}

  // ========================================
  // ENCUESTAS
  // ========================================

  async createEncuesta(dto: CreateEncuestaDto): Promise<Encuesta> {
    const encuesta = this.encuestaRepo.create(dto);
    return await this.encuestaRepo.save(encuesta);
  }

  async findAllEncuestas(): Promise<Encuesta[]> {
    return await this.encuestaRepo.find({
      relations: ['preguntas', 'preguntas.opciones'],
      order: { fecha_creacion: 'DESC' },
    });
  }

  async findEncuestaById(id: number): Promise<Encuesta> {
    const encuesta = await this.encuestaRepo.findOne({
      where: { id },
      relations: ['preguntas', 'preguntas.opciones'],
    });

    if (!encuesta) {
      throw new NotFoundException(`Encuesta con id ${id} no encontrada`);
    }

    return encuesta;
  }

  async updateEncuesta(id: number, dto: UpdateEncuestaDto): Promise<Encuesta> {
    const encuesta = await this.findEncuestaById(id);
    Object.assign(encuesta, dto);
    return await this.encuestaRepo.save(encuesta);
  }

  async deleteEncuesta(id: number): Promise<void> {
    const encuesta = await this.findEncuestaById(id);
    await this.encuestaRepo.remove(encuesta);
  }

  async deleteEncuestaSimple(id: number): Promise<void> {
    const encuesta = await this.encuestaRepo.findOne({
      where: { id }
    });

    if (!encuesta) {
      throw new NotFoundException(`Encuesta con id ${id} no encontrada`);
    }

    await this.encuestaRepo.remove(encuesta);
  }

  // ✅ Toggle visibilidad
  async toggleVisibilidad(id: number, esVisible: boolean): Promise<Encuesta> {
    const encuesta = await this.findEncuestaById(id);
    encuesta.esVisible = esVisible;
    return await this.encuestaRepo.save(encuesta);
  }

  // ✅ Cambiar estado
  async cambiarEstado(id: number, estado: EstadoEncuesta): Promise<Encuesta> {
    const encuesta = await this.findEncuestaById(id);
    encuesta.estado = estado;
    return await this.encuestaRepo.save(encuesta);
  }

  // ✅ Obtener encuestas visibles (para público)
  async findEncuestasPublicas(): Promise<Encuesta[]> {
    return await this.encuestaRepo.find({
      where: { esVisible: true, estado: EstadoEncuesta.ACTIVA },
      relations: ['preguntas', 'preguntas.opciones'],
    });
  }

  // ========================================
  // PREGUNTAS
  // ========================================

  async createPregunta(dto: CreatePreguntaDto): Promise<Pregunta> {
    // Verificar que la encuesta existe
    const encuesta = await this.findEncuestaById(dto.encuesta_id);
    
    const pregunta = this.preguntaRepo.create(dto);
    return await this.preguntaRepo.save(pregunta);
  }

  async findPreguntasByEncuesta(encuestaId: number): Promise<Pregunta[]> {
    return await this.preguntaRepo.find({
      where: { encuesta_id: encuestaId },
      relations: ['opciones'],
      order: { orden: 'ASC' },
    });
  }

  async findPreguntaById(id: number): Promise<Pregunta> {
    const pregunta = await this.preguntaRepo.findOne({
      where: { id },
      relations: ['opciones', 'encuesta'],
    });

    if (!pregunta) {
      throw new NotFoundException(`Pregunta con id ${id} no encontrada`);
    }

    return pregunta;
  }

  async updatePregunta(id: number, dto: UpdatePreguntaDto): Promise<Pregunta> {
    const pregunta = await this.findPreguntaById(id);
    Object.assign(pregunta, dto);
    return await this.preguntaRepo.save(pregunta);
  }

  async deletePregunta(id: number): Promise<void> {
    const pregunta = await this.findPreguntaById(id);
    await this.preguntaRepo.remove(pregunta);
  }

  // ========================================
  // OPCIONES
  // ========================================

  async createOpcion(dto: CreateOpcionDto): Promise<Opcion> {
    // Verificar que la pregunta existe y es de tipo OPCION
    const pregunta = await this.findPreguntaById(dto.pregunta_id);
    
    if (pregunta.tipo !== TipoPregunta.OPCION) {
      throw new BadRequestException('Solo se pueden agregar opciones a preguntas de tipo OPCION');
    }

    const opcion = this.opcionRepo.create(dto);
    return await this.opcionRepo.save(opcion);
  }

  async findOpcionesByPregunta(preguntaId: number): Promise<Opcion[]> {
    return await this.opcionRepo.find({
      where: { pregunta_id: preguntaId },
      order: { orden: 'ASC' },
    });
  }

  async findOpcionById(id: number): Promise<Opcion> {
    const opcion = await this.opcionRepo.findOne({
      where: { id },
      relations: ['pregunta'],
    });

    if (!opcion) {
      throw new NotFoundException(`Opción con id ${id} no encontrada`);
    }

    return opcion;
  }

  async updateOpcion(id: number, dto: UpdateOpcionDto): Promise<Opcion> {
    const opcion = await this.findOpcionById(id);
    Object.assign(opcion, dto);
    return await this.opcionRepo.save(opcion);
  }

  async deleteOpcion(id: number): Promise<void> {
    const opcion = await this.findOpcionById(id);
    await this.opcionRepo.remove(opcion);
  }

  // ========================================
  // RESPUESTAS (Envío de encuesta por estudiantes)
  // ========================================

  async createRespuesta(dto: CreateRespuestaDto): Promise<Respuesta> {
    // Verificar que la encuesta existe y está activa
    const encuesta = await this.findEncuestaById(dto.encuesta_id);
    
    if (!encuesta.esVisible || encuesta.estado !== EstadoEncuesta.ACTIVA) {
      throw new BadRequestException('La encuesta no está disponible');
    }

    // Verificar si el estudiante ya respondió
    const yaRespondio = await this.respuestaRepo.findOne({
      where: {
        encuesta_id: dto.encuesta_id,
        email: dto.email,
      },
    });

    if (yaRespondio) {
      throw new BadRequestException('Ya has respondido esta encuesta');
    }

    const respuesta = this.respuestaRepo.create(dto);
    return await this.respuestaRepo.save(respuesta);
  }

  async findRespuestasByEncuesta(encuestaId: number): Promise<Respuesta[]> {
    return await this.respuestaRepo.find({
      where: { encuesta_id: encuestaId },
      relations: ['detalles', 'detalles.pregunta', 'detalles.opcion', 'escuela'],
      order: { creado_en: 'DESC' },
    });
  }

  async findRespuestaById(id: number): Promise<Respuesta> {
    const respuesta = await this.respuestaRepo.findOne({
      where: { id },
      relations: ['detalles', 'detalles.pregunta', 'detalles.opcion', 'encuesta', 'escuela'],
    });

    if (!respuesta) {
      throw new NotFoundException(`Respuesta con id ${id} no encontrada`);
    }

    return respuesta;
  }

  // ========================================
  // RESPUESTA DETALLE
  // ========================================

  async createRespuestaDetalle(dto: CreateRespuestaDetalleDto): Promise<RespuestaDetalle> {
    const pregunta = await this.findPreguntaById(dto.pregunta_id);

    // Validar según el tipo de pregunta
    /* if (pregunta.tipo === TipoPregunta.ABIERTA && !dto.texto) {
      throw new BadRequestException('Las preguntas abiertas requieren texto');
    }

    if (pregunta.tipo === TipoPregunta.OPCION && !dto.opcion_id) {
      throw new BadRequestException('Las preguntas de opción requieren opcion_id');
    }

    if (pregunta.tipo === TipoPregunta.NUMERICA && dto.valor_numerico === undefined) {
      throw new BadRequestException('Las preguntas numéricas requieren valor_numerico');
    } */
   if (pregunta.tipo === TipoPregunta.ABIERTA) {
    // Para preguntas abiertas, aceptar texto vacío pero no undefined
    if (dto.texto === undefined) {
      throw new BadRequestException('Las preguntas abiertas requieren texto');
    }
  } else if (pregunta.tipo === TipoPregunta.OPCION) {
    // Para preguntas de opción, validar opcion_id
    if (dto.opcion_id === undefined) {
      throw new BadRequestException('Las preguntas de opción requieren opcion_id');
    }
  } else if (pregunta.tipo === TipoPregunta.NUMERICA) {
    // Para preguntas numéricas, aceptar null/undefined pero convertirlos a null
    if (dto.valor_numerico === undefined) {
      dto.valor_numerico = null;
    }
  }

    const detalle = this.respuestaDetalleRepo.create(dto);
    return await this.respuestaDetalleRepo.save(detalle);
  }

  // ✅ Crear respuesta completa (respuesta + detalles)
  async crearRespuestaCompleta(
    respuestaDto: CreateRespuestaDto,
    detalles: CreateRespuestaDetalleDto[],
  ): Promise<Respuesta> {
    // 1. Crear la respuesta principal
    const respuesta = await this.createRespuesta(respuestaDto);

    // 2. Crear todos los detalles
    for (const detalleDto of detalles) {
      detalleDto.respuesta_id = respuesta.id;
      await this.createRespuestaDetalle(detalleDto);
    }

    // 3. Retornar la respuesta completa con detalles
    return await this.findRespuestaById(respuesta.id);
  }

  // ========================================
  // ESTADÍSTICAS
  // ========================================

   async obtenerEstadisticas(encuestaId: number): Promise<any> {
    const encuesta = await this.findEncuestaById(encuestaId);
    const respuestas = await this.findRespuestasByEncuesta(encuestaId);

    const totalRespuestas = respuestas.length;
    //const estadisticasPorPregunta = [];
    const estadisticasPorPregunta: any[] = [];

    for (const pregunta of encuesta.preguntas) {
      const detalles = await this.respuestaDetalleRepo.find({
        where: { pregunta_id: pregunta.id },
        relations: ['opcion'],
      });

      let estadistica: any = {
        pregunta_id: pregunta.id,
        texto: pregunta.texto,
        tipo: pregunta.tipo,
        total_respuestas: detalles.length,
      };

      if (pregunta.tipo === TipoPregunta.OPCION) {
        // Contar respuestas por opción
        const conteo = {};
        for (const detalle of detalles) {
          const opcionId = detalle.opcion_id;
          //conteo[opcionId] = (conteo[opcionId] || 0) + 1;
          if (opcionId != null) {
            conteo[opcionId] = (conteo[opcionId] || 0) + 1;
          }
        }

        estadistica.distribucion = pregunta.opciones.map(opcion => ({
          opcion_id: opcion.id,
          texto: opcion.texto,
          cantidad: conteo[opcion.id] || 0,
          porcentaje: totalRespuestas > 0 
            ? ((conteo[opcion.id] || 0) / totalRespuestas * 100).toFixed(2) 
            : 0,
        }));
      } else if (pregunta.tipo === TipoPregunta.NUMERICA) {
        // Calcular promedio, mín, máx
        const valores = detalles
          .map(d => d.valor_numerico)
          .filter(v => v !== null && v !== undefined);

        if (valores.length > 0) {
          estadistica.promedio = (valores.reduce((a, b) => a + b, 0) / valores.length).toFixed(2);
          estadistica.minimo = Math.min(...valores);
          estadistica.maximo = Math.max(...valores);
        }
      } else if (pregunta.tipo === TipoPregunta.ABIERTA) {
        // Listar todas las respuestas de texto
        estadistica.respuestas_texto = detalles
          .map(d => d.texto)
          .filter(t => t !== null);
      }

      estadisticasPorPregunta.push(estadistica);
    }

    return {
      encuesta_id: encuesta.id,
      nombre: encuesta.nombre,
      total_respuestas: totalRespuestas,
      preguntas: estadisticasPorPregunta,
    };
  } 
}