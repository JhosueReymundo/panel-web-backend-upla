// src/modules/servicios/dto/create-servicio.dto.ts
import { 
  IsString, 
  IsArray, 
  IsBoolean, 
  IsOptional, 
  IsInt, 
  MinLength, 
  MaxLength,
  ValidateNested,
  ArrayMinSize
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateServicioDetalleDto } from './create-detalleServicio.dto';

export class CreateServicioDto {
  @IsString()
  @MinLength(5, { message: 'El título debe tener al menos 5 caracteres' })
  @MaxLength(200, { message: 'El título no puede exceder 200 caracteres' })
  titulo: string;

  @IsString()
  @MinLength(20, { message: 'La descripción debe tener al menos 20 caracteres' })
  @MaxLength(1000, { message: 'La descripción no puede exceder 1000 caracteres' })
  descripcion: string;

  @IsString()
  @MaxLength(50, { message: 'El ícono no puede exceder 50 caracteres' })
  icono: string;

  @IsArray()
  @ArrayMinSize(1, { message: 'Debe incluir al menos un detalle' })
  @ValidateNested({ each: true })
  @Type(() => CreateServicioDetalleDto)
  detalles: CreateServicioDetalleDto[];

  @IsInt()
  @IsOptional()
  orden?: number;

  @IsBoolean()
  @IsOptional()
  esVisible?: boolean;
}