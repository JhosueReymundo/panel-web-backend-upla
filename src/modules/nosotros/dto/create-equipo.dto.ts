// create-equipo.dto.ts
import { IsEmail, IsNotEmpty, IsNumber, IsBoolean, IsOptional, Length } from 'class-validator';

export class CreateEquipoDto {
  @IsNotEmpty({ message: 'El nombre es requerido' })
  @Length(1, 255, { message: 'El nombre debe tener entre 1 y 255 caracteres' })
  nombre: string;

  @IsNotEmpty({ message: 'El cargo es requerido' })
  @Length(1, 255, { message: 'El cargo debe tener entre 1 y 255 caracteres' })
  cargo: string;

  @IsEmail({}, { message: 'El email debe ser válido' })
  @Length(1, 255, { message: 'El email debe tener entre 1 y 255 caracteres' })
  email: string;

  @IsNumber({}, { message: 'El orden debe ser un número' })
  @IsOptional()
  orden?: number;

  @IsBoolean({ message: 'esVisible debe ser un valor booleano' })
  @IsOptional()
  esVisible?: boolean;
}