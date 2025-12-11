// src/modules/servicios/servicios.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Servicio } from './entities/servicio.entity';
import { ServicioDetalle } from './entities/servicio-detalle.entity';
import { CreateServicioDto } from './dto/create-servicio.dto';
import { UpdateServicioDto } from './dto/update-servicio.dto';
import { CreateServicioDetalleDto } from './dto/create-detalleServicio.dto';
import { UpdateServicioDetalleDto } from './dto/update-detalleServicio.dto';


@Injectable()
export class ServiciosService {
  constructor(
    @InjectRepository(Servicio)
    private servicioRepository: Repository<Servicio>,
    @InjectRepository(ServicioDetalle)
    private servicioDetalleRepository: Repository<ServicioDetalle>,
  ) {}

  /**
   * ========================================
   * CRUD PRINCIPAL - SERVICIOS
   * ========================================
   */

  /**
   * Crear un nuevo servicio con sus detalles
   */
  async create(createServicioDto: CreateServicioDto): Promise<Servicio> {
    try {
      // Crear el servicio principal
      const servicio = this.servicioRepository.create({
        titulo: createServicioDto.titulo,
        descripcion: createServicioDto.descripcion,
        icono: createServicioDto.icono,
        orden: createServicioDto.orden || 0,
        esVisible: createServicioDto.esVisible ?? true,
      });

      // Guardar el servicio
      const servicioGuardado = await this.servicioRepository.save(servicio);

      // Crear los detalles
      const detalles = createServicioDto.detalles.map((detalleDto, index) => {
        return this.servicioDetalleRepository.create({
          detalle: detalleDto.detalle,
          orden: detalleDto.orden ?? index,
          servicioId: servicioGuardado.id,
        });
      });

      // Guardar los detalles
      await this.servicioDetalleRepository.save(detalles);

      // Retornar el servicio completo con detalles
      return this.findOne(servicioGuardado.id);
    } catch (error) {
      throw new BadRequestException('Error al crear el servicio: ' + error.message);
    }
  }

  /**
   * Obtener todos los servicios visibles (para frontend público)
   */
  async findAll(): Promise<Servicio[]> {
    return this.servicioRepository.find({
      where: { esVisible: true },
      relations: ['detalles'],
      order: { 
        orden: 'ASC',
        detalles: { orden: 'ASC' }
      },
    });
  }

  /**
   * Obtener todos los servicios (incluyendo no visibles) - para admin
   */
  async findAllAdmin(): Promise<Servicio[]> {
    return this.servicioRepository.find({
      relations: ['detalles'],
      order: { 
        orden: 'ASC',
        detalles: { orden: 'ASC' }
      },
    });
  }

  /**
   * Obtener un servicio por ID
   */
  async findOne(id: number): Promise<Servicio> {
    const servicio = await this.servicioRepository.findOne({
      where: { id },
      relations: ['detalles'],
      order: {
        detalles: { orden: 'ASC' }
      }
    });

    if (!servicio) {
      throw new NotFoundException(`Servicio con ID ${id} no encontrado`);
    }

    return servicio;
  }

  /**
   * 🔥 Actualizar un servicio con lógica INTELIGENTE de detalles
   */
  async update(id: number, updateServicioDto: UpdateServicioDto): Promise<Servicio> {
    // Verificar que el servicio existe
    const servicio = await this.findOne(id);

    try {
      // Actualizar campos del servicio principal
      if (updateServicioDto.titulo !== undefined) {
        servicio.titulo = updateServicioDto.titulo;
      }
      if (updateServicioDto.descripcion !== undefined) {
        servicio.descripcion = updateServicioDto.descripcion;
      }
      if (updateServicioDto.icono !== undefined) {
        servicio.icono = updateServicioDto.icono;
      }
      if (updateServicioDto.orden !== undefined) {
        servicio.orden = updateServicioDto.orden;
      }
      if (updateServicioDto.esVisible !== undefined) {
        servicio.esVisible = updateServicioDto.esVisible;
      }

      // Guardar cambios del servicio
      await this.servicioRepository.save(servicio);

      // Actualizar detalles si vienen en el DTO
      if (updateServicioDto.detalles && updateServicioDto.detalles.length > 0) {
        await this.updateDetallesInteligente(id, updateServicioDto.detalles);
      }

      // Retornar servicio actualizado con detalles
      return this.findOne(id);
    } catch (error) {
      throw new BadRequestException('Error al actualizar el servicio: ' + error.message);
    }
  }

  /**
   * Eliminar un servicio (soft delete - solo ocultar)
   */
  async remove(id: number): Promise<{ message: string }> {
    const servicio = await this.findOne(id);
    
    servicio.esVisible = false;
    await this.servicioRepository.save(servicio);

    return { message: `Servicio "${servicio.titulo}" ocultado exitosamente` };
  }

  /**
   * Eliminar permanentemente un servicio
   */
  async removePermanent(id: number): Promise<{ message: string }> {
    const servicio = await this.findOne(id);
    
    await this.servicioRepository.remove(servicio);

    return { message: `Servicio eliminado permanentemente` };
  }

  /**
   * Restaurar un servicio oculto
   */
  async restore(id: number): Promise<Servicio> {
    const servicio = await this.servicioRepository.findOne({
      where: { id },
      relations: ['detalles']
    });

    if (!servicio) {
      throw new NotFoundException(`Servicio con ID ${id} no encontrado`);
    }

    servicio.esVisible = true;
    return this.servicioRepository.save(servicio);
  }

  /**
   * ========================================
   * 🔥 LÓGICA INTELIGENTE DE DETALLES
   * ========================================
   */

  /**
   * Actualizar detalles de forma inteligente:
   * - Si el detalle tiene ID y existe: ACTUALIZA
   * - Si el detalle NO tiene ID: CREA nuevo
   * - Los detalles que NO vienen en la lista: ELIMINA
   */
  private async updateDetallesInteligente(
    servicioId: number, 
    detallesDto: UpdateServicioDetalleDto[]
  ): Promise<void> {
    // 1. Obtener IDs de detalles que vienen en la solicitud
    const detallesIdsEnRequest = detallesDto
      .filter(d => d.id)
      .map(d => d.id);

    // 2. Obtener todos los detalles actuales de la base de datos
    const detallesActuales = await this.servicioDetalleRepository.find({
      where: { servicioId }
    });

    // 3. Identificar y ELIMINAR detalles que NO están en la solicitud
    const detallesAEliminar = detallesActuales.filter(
      detalle => !detallesIdsEnRequest.includes(detalle.id)
    );

    if (detallesAEliminar.length > 0) {
      await this.servicioDetalleRepository.remove(detallesAEliminar);
      console.log(`✅ Eliminados ${detallesAEliminar.length} detalles`);
    }

    // 4. ACTUALIZAR o CREAR detalles
    for (let i = 0; i < detallesDto.length; i++) {
      const detalleDto = detallesDto[i];

      if (detalleDto.id) {
        // ✅ ACTUALIZAR detalle existente
        const detalleExistente = await this.servicioDetalleRepository.findOne({
          where: { id: detalleDto.id, servicioId }
        });

        if (detalleExistente) {
          // Solo actualizar si hay cambios
          if (detalleDto.detalle !== undefined) {
            detalleExistente.detalle = detalleDto.detalle;
          }
          if (detalleDto.orden !== undefined) {
            detalleExistente.orden = detalleDto.orden;
          } else {
            detalleExistente.orden = i; // Usar posición en el array
          }
          
          await this.servicioDetalleRepository.save(detalleExistente);
          console.log(`✅ Actualizado detalle ID: ${detalleDto.id}`);
        } else {
          throw new NotFoundException(
            `Detalle con ID ${detalleDto.id} no encontrado en servicio ${servicioId}`
          );
        }
      } else {
        // ✅ CREAR nuevo detalle
        const nuevoDetalle = this.servicioDetalleRepository.create({
          detalle: detalleDto.detalle,
          orden: detalleDto.orden ?? i,
          servicioId,
        });
        
        await this.servicioDetalleRepository.save(nuevoDetalle);
        console.log(`✅ Creado nuevo detalle`);
      }
    }
  }

  /**
   * ========================================
   * OPERACIONES INDIVIDUALES DE DETALLES
   * (Opcional - para control granular)
   * ========================================
   */

  /**
   * Agregar un detalle a un servicio existente
   */
  async addDetalle(
    servicioId: number, 
    createDetalleDto: CreateServicioDetalleDto
  ): Promise<ServicioDetalle> {
    // Verificar que el servicio existe
    await this.findOne(servicioId);

    // Obtener el último orden para asignar el siguiente
    const detalles = await this.servicioDetalleRepository.find({
      where: { servicioId },
      order: { orden: 'DESC' }
    });
    const ultimoOrden = detalles.length > 0 ? detalles[0].orden : 0;

    // Crear el nuevo detalle
    const nuevoDetalle = this.servicioDetalleRepository.create({
      detalle: createDetalleDto.detalle,
      orden: createDetalleDto.orden ?? (ultimoOrden + 1),
      servicioId,
    });

    return this.servicioDetalleRepository.save(nuevoDetalle);
  }

  /**
   * Actualizar un detalle específico
   */
  async updateDetalle(
    servicioId: number,
    detalleId: number,
    updateDetalleDto: UpdateServicioDetalleDto
  ): Promise<ServicioDetalle> {
    const detalle = await this.servicioDetalleRepository.findOne({
      where: { id: detalleId, servicioId }
    });

    if (!detalle) {
      throw new NotFoundException(
        `Detalle con ID ${detalleId} no encontrado en servicio ${servicioId}`
      );
    }

    if (updateDetalleDto.detalle !== undefined) {
      detalle.detalle = updateDetalleDto.detalle;
    }
    if (updateDetalleDto.orden !== undefined) {
      detalle.orden = updateDetalleDto.orden;
    }

    return this.servicioDetalleRepository.save(detalle);
  }

  /**
   * Eliminar un detalle específico
   */
  async removeDetalle(
    servicioId: number, 
    detalleId: number
  ): Promise<{ message: string }> {
    const detalle = await this.servicioDetalleRepository.findOne({
      where: { id: detalleId, servicioId }
    });

    if (!detalle) {
      throw new NotFoundException(
        `Detalle con ID ${detalleId} no encontrado en servicio ${servicioId}`
      );
    }

    await this.servicioDetalleRepository.remove(detalle);

    return { message: 'Detalle eliminado exitosamente' };
  }

  /**
   * Obtener todos los detalles de un servicio
   */
  async findAllDetalles(servicioId: number): Promise<ServicioDetalle[]> {
    // Verificar que el servicio existe
    await this.findOne(servicioId);

    return this.servicioDetalleRepository.find({
      where: { servicioId },
      order: { orden: 'ASC' }
    });
  }
}