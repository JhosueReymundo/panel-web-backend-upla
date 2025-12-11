import { IsBoolean, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateUsuarioDto {
  
  @IsNotEmpty()
  @IsString()
  nombre: string;

  @IsNotEmpty()
  @IsString()
  apellido: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;

  @IsNumber()
  rolId: number;

  @IsOptional()
  @IsNumber()
  escuelaId?: number;

  @IsOptional()
  @IsNumber()
  dependenciaId?: number;

  @IsOptional()
  @IsString()
  oficina?: string;

  @IsOptional()
  @IsBoolean()
  esActivo?: boolean;
}

