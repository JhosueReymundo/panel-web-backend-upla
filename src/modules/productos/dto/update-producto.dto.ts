import { Type } from 'class-transformer';
import { IsOptional, IsString, IsNumber, IsBoolean, Length, IsEnum, IsArray, ValidateNested } from 'class-validator';
import { UpdateCaracteristicaDto } from './update-caracteristica.dto';

export class UpdateProductoDto {
  @IsOptional()
  @Length(1, 255)
  nombre?: string;

  @IsOptional()
  descripcion?: string;

  @IsOptional()
  @IsEnum(['Activo', 'En Desarrollo', 'En Mantenimiento', 'Descontinuado'])
  estado?: string;

  @IsOptional()
  @IsString()
  version?: string;

  @IsOptional()
  @IsString()
  usuarios?: string;

  @IsOptional()
  @IsString()
  icono?: string;

  @IsOptional()
  enlace: string;

  @IsOptional()
  @IsNumber()
  orden?: number;

  @IsOptional()
  @IsBoolean()
  esVisible?: boolean;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateCaracteristicaDto)
  caracteristicas?: UpdateCaracteristicaDto[];
}