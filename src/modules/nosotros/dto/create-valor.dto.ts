import { IsNotEmpty, IsString, IsNumber, IsBoolean, IsOptional, Length } from 'class-validator';

export class CreateValorDto {
  @IsNotEmpty({ message: 'El título es requerido' })
  @IsString({ message: 'El título debe ser un texto' })
  @Length(1, 255, { message: 'El título debe tener entre 1 y 255 caracteres' })
  titulo: string;

  @IsNotEmpty({ message: 'La descripción es requerida' })
  @IsString({ message: 'La descripción debe ser un texto' })
  descripcion: string;

  @IsNotEmpty({ message: 'El icono es requerido' })
  @IsString({ message: 'El icono debe ser un texto' })
  @Length(1, 50, { message: 'El icono debe tener entre 1 y 50 caracteres' })
  icono: string;

  @IsNumber({}, { message: 'El orden debe ser un número' })
  @IsOptional()
  orden?: number;

  @IsBoolean({ message: 'isVisible debe ser un valor booleano (true/false)' })
  @IsOptional()
  isVisible?: boolean;
}