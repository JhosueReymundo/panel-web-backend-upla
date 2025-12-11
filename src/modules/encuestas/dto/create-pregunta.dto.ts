import { IsEnum, IsInt, IsNumber, IsOptional, IsString } from "class-validator";
import { TipoPregunta } from "../entities/pregunta.entity";

export class CreatePreguntaDto {
  @IsInt()
  encuesta_id: number;

  @IsString()
  texto: string;

  @IsEnum(TipoPregunta)
  tipo: TipoPregunta;

  @IsOptional()
  @IsNumber()
  orden?: number;
}
