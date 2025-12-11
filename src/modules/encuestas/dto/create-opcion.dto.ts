import { IsInt, IsOptional, IsString } from "class-validator";

export class CreateOpcionDto {
  @IsInt()
  pregunta_id: number;

  @IsString()
  texto: string;

  @IsOptional()
  @IsString()
  valor?: string;

  @IsOptional()
  orden?: number;
}
