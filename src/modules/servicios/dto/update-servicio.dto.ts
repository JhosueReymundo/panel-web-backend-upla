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
import { UpdateServicioDetalleDto } from './update-detalleServicio.dto';

export class UpdateServicioDto {
  @IsString()
  @MinLength(5, { message: 'El título debe tener al menos 5 caracteres' })
  @MaxLength(200, { message: 'El título no puede exceder 200 caracteres' })
  @IsOptional()
  titulo?: string;

  @IsString()
  @MinLength(20, { message: 'La descripción debe tener al menos 20 caracteres' })
  @MaxLength(1000, { message: 'La descripción no puede exceder 1000 caracteres' })
  @IsOptional()
  descripcion?: string;

  @IsString()
  @MaxLength(50, { message: 'El ícono no puede exceder 50 caracteres' })
  @IsOptional()
  icono?: string;

  @IsArray()
  @ArrayMinSize(1, { message: 'Si envías detalles, debe incluir al menos uno' })
  @ValidateNested({ each: true })
  @Type(() => UpdateServicioDetalleDto)
  @IsOptional()
  detalles?: UpdateServicioDetalleDto[];

  @IsInt()
  @IsOptional()
  orden?: number;

  @IsBoolean()
  @IsOptional()
  esVisible?: boolean;
}