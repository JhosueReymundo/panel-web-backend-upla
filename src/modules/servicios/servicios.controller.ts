// src/modules/servicios/servicios.controller.ts
import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete,
  ParseIntPipe,
  HttpCode,
  HttpStatus
} from '@nestjs/common';
import { ServiciosService } from './servicios.service';
import { CreateServicioDto } from './dto/create-servicio.dto';
import { UpdateServicioDto } from './dto/update-servicio.dto';
import { CreateServicioDetalleDto } from './dto/create-detalleServicio.dto';
import { UpdateServicioDetalleDto } from './dto/update-detalleServicio.dto';

@Controller('servicios')
export class ServiciosController {
  constructor(private readonly serviciosService: ServiciosService) {}

  /**
   * ========================================
   * ENDPOINTS PRINCIPALES - SERVICIOS
   * ========================================
   */

  /**
   * Crear un nuevo servicio con sus detalles
   * POST /api/servicios
   * 
   * Body ejemplo:
   * {
   *   "titulo": "Mantenimiento de Laboratorios",
   *   "descripcion": "Soporte técnico integral...",
   *   "icono": "💻",
   *   "orden": 1,
   *   "detalles": [
   *     { "detalle": "Actualización de software", "orden": 1 },
   *     { "detalle": "Mantenimiento preventivo", "orden": 2 }
   *   ]
   * }
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createServicioDto: CreateServicioDto) {
    return this.serviciosService.create(createServicioDto);
  }

  /**
   * Obtener todos los servicios visibles (para frontend público)
   * GET /api/servicios
   */
  @Get()
  findAll() {
    return this.serviciosService.findAll();
  }

  /**
   * Obtener todos los servicios incluyendo ocultos (para admin)
   * GET /api/servicios/admin
   */
  @Get('admin')
  findAllAdmin() {
    return this.serviciosService.findAllAdmin();
  }

  /**
   * Obtener un servicio por ID con sus detalles
   * GET /api/servicios/:id
   */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.serviciosService.findOne(id);
  }

  /**
   * 🔥 Actualizar un servicio (usa lógica inteligente de detalles)
   * PATCH /api/servicios/:id
   * 
   * Body ejemplo 1 - Solo actualizar servicio:
   * {
   *   "titulo": "Nuevo título",
   *   "orden": 5
   * }
   * 
   * Body ejemplo 2 - Actualizar servicio y detalles:
   * {
   *   "titulo": "Nuevo título",
   *   "detalles": [
   *     { "id": 10, "detalle": "Detalle actualizado" },  // Actualiza ID 10
   *     { "detalle": "Detalle nuevo" },                   // Crea nuevo
   *     { "id": 12, "detalle": "Otro actualizado" }      // Actualiza ID 12
   *   ]
   * }
   * ⚠️ Los detalles que NO vengan en la lista serán eliminados
   */
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateServicioDto: UpdateServicioDto
  ) {
    return this.serviciosService.update(id, updateServicioDto);
  }

  /**
   * Ocultar un servicio (soft delete)
   * DELETE /api/servicios/:id
   */
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.serviciosService.remove(id);
  }

  /**
   * Eliminar permanentemente un servicio y sus detalles
   * DELETE /api/servicios/:id/permanent
   */
  @Delete(':id/permanent')
  removePermanent(@Param('id', ParseIntPipe) id: number) {
    return this.serviciosService.removePermanent(id);
  }

  /**
   * Restaurar un servicio oculto
   * PATCH /api/servicios/:id/restore
   */
  @Patch(':id/restore')
  restore(@Param('id', ParseIntPipe) id: number) {
    return this.serviciosService.restore(id);
  }

  /**
   * ========================================
   * ENDPOINTS PARA DETALLES INDIVIDUALES
   * (Opcional - control granular)
   * ========================================
   */

  /**
   * Obtener todos los detalles de un servicio
   * GET /api/servicios/:id/detalles
   */
  @Get(':id/detalles')
  findAllDetalles(@Param('id', ParseIntPipe) servicioId: number) {
    return this.serviciosService.findAllDetalles(servicioId);
  }

  /**
   * Agregar un detalle nuevo a un servicio existente
   * POST /api/servicios/:id/detalles
   * 
   * Body ejemplo:
   * {
   *   "detalle": "Nuevo detalle adicional",
   *   "orden": 10
   * }
   */
  @Post(':id/detalles')
  @HttpCode(HttpStatus.CREATED)
  addDetalle(
    @Param('id', ParseIntPipe) servicioId: number,
    @Body() createDetalleDto: CreateServicioDetalleDto
  ) {
    return this.serviciosService.addDetalle(servicioId, createDetalleDto);
  }

  /**
   * Actualizar un detalle específico
   * PATCH /api/servicios/:servicioId/detalles/:detalleId
   * 
   * Body ejemplo:
   * {
   *   "detalle": "Detalle modificado",
   *   "orden": 5
   * }
   */
  @Patch(':servicioId/detalles/:detalleId')
  updateDetalle(
    @Param('servicioId', ParseIntPipe) servicioId: number,
    @Param('detalleId', ParseIntPipe) detalleId: number,
    @Body() updateDetalleDto: UpdateServicioDetalleDto
  ) {
    return this.serviciosService.updateDetalle(servicioId, detalleId, updateDetalleDto);
  }

  /**
   * Eliminar un detalle específico
   * DELETE /api/servicios/:servicioId/detalles/:detalleId
   */
  @Delete(':servicioId/detalles/:detalleId')
  removeDetalle(
    @Param('servicioId', ParseIntPipe) servicioId: number,
    @Param('detalleId', ParseIntPipe) detalleId: number
  ) {
    return this.serviciosService.removeDetalle(servicioId, detalleId);
  }
}
