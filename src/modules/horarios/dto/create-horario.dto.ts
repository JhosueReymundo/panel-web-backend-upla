import { IsNotEmpty, IsString, IsOptional, IsBoolean } from "class-validator";

export class CreateHorarioDto {
  
  @IsNotEmpty()
  @IsString()
  nombre: string;

  @IsOptional()
  @IsBoolean()
  esVisible?: boolean;

  @IsOptional()
  @IsString()
  archivoPdf?: string;  // La ruta del PDF (se llenará en el servicio)
}

