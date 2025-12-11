import { IsBoolean, IsEnum, IsOptional, IsString } from "class-validator";
import { EstadoEncuesta } from "../entities/encuesta.entity";

export class CreateEncuestaDto {
  @IsString()
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsOptional()
  fecha_inicio?: Date;

  @IsOptional()
  fecha_fin?: Date;

  @IsBoolean()
  esVisible: boolean;

  @IsEnum(EstadoEncuesta)
  @IsOptional()
  estado?: EstadoEncuesta;
}

