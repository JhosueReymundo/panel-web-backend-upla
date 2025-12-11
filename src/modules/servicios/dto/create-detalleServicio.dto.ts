import { IsString, IsInt, IsOptional, MinLength, MaxLength } from 'class-validator';

export class CreateServicioDetalleDto {
  @IsString()
  @MinLength(5, { message: 'El detalle debe tener al menos 5 caracteres' })
  @MaxLength(500, { message: 'El detalle no puede exceder 500 caracteres' })
  detalle: string;

  @IsInt()
  @IsOptional()
  orden?: number;
}