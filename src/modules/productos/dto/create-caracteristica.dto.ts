import { IsNotEmpty, IsString, IsNumber, IsOptional, Length } from 'class-validator';

export class CreateCaracteristicaDto {
  @IsNotEmpty({ message: 'La descripción de la característica es requerida' })
  @IsString({ message: 'La descripción debe ser un texto' })
  @Length(1, 500, { message: 'La descripción debe tener entre 1 y 500 caracteres' })
  descripcion: string;

  @IsNumber({}, { message: 'El orden debe ser un número' })
  @IsOptional()
  orden?: number;
}