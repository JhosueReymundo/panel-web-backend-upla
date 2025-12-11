import { IsEmail, IsEnum, IsInt, IsString } from "class-validator";
import { CicloEnum } from "../entities/respuesta.entity";

export class CreateRespuestaDto {
  @IsInt()
  encuesta_id: number;

  @IsEmail()
  email: string;

  @IsString()
  codigo_estudiante: string;

  @IsInt()
  escuelaId: number;

  @IsEnum(CicloEnum)
  ciclo: CicloEnum;
}
