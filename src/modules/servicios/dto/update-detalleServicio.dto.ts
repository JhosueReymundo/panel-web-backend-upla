import { PartialType } from '@nestjs/mapped-types';
import { IsInt, IsOptional } from 'class-validator';
import { CreateServicioDetalleDto } from './create-detalleServicio.dto';

export class UpdateServicioDetalleDto extends PartialType(CreateServicioDetalleDto) {
  @IsInt()
  @IsOptional()
  id?: number; // Para identificar qué detalle actualizar
}