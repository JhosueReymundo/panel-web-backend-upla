import { IsNotEmpty, IsString, IsNumber, IsBoolean, IsOptional, Length } from 'class-validator';

export class UpdateValorDto {
  @IsOptional()
  @IsString({ message: 'El título debe ser un texto' })
  @Length(1, 255, { message: 'El título debe tener entre 1 y 255 caracteres' })
  titulo?: string;

  @IsOptional()
  @IsString({ message: 'La descripción debe ser un texto' })
  descripcion?: string;

  @IsOptional()
  @IsString({ message: 'El icono debe ser un texto' })
  @Length(1, 50, { message: 'El icono debe tener entre 1 y 50 caracteres' })
  icono?: string;

  @IsOptional()
  @IsNumber({}, { message: 'El orden debe ser un número' })
  orden?: number;

  @IsOptional()
  @IsBoolean({ message: 'isVisible debe ser un valor booleano (true/false)' })
  isVisible?: boolean;
}