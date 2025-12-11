import { IsInt, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateRespuestaDetalleDto {
  @IsInt()
  respuesta_id: number;

  @IsInt()
  pregunta_id: number;

  @IsOptional()
  @IsInt()
  opcion_id?: number;

  @IsOptional()
  @IsString()
  texto?: string;

  @IsOptional()
  @IsNumber()
  valor_numerico?: number | null;
}
