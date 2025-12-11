import { IsNotEmpty, IsString, IsNumber, IsBoolean, IsOptional, Length, IsArray, IsEnum } from 'class-validator';

export class CreateProductoDto {
  @IsNotEmpty()
  @Length(1, 255)
  nombre: string;

  @IsNotEmpty()
  descripcion: string;

  @IsEnum(['Activo', 'En Desarrollo', 'En Mantenimiento', 'Descontinuado'])
  @IsOptional()
  estado?: string;

  @IsString()
  @IsOptional()
  version?: string;

  @IsString()
  @IsOptional()
  usuarios?: string;

  @IsString()
  @IsOptional()
  icono?: string;

  @IsOptional()
  enlace: string;

  @IsNumber()
  @IsOptional()
  orden?: number;

  @IsBoolean()
  @IsOptional()
  esVisible?: boolean;

  @IsArray()
  @IsOptional()
  caracteristicas?: string[]; // Array de descripciones de características
}