import { IsBoolean, IsNotEmpty, IsOptional } from "class-validator";

export class UpdateMisionDto {
  @IsOptional()
  @IsNotEmpty({ message: 'El contenido no puede estar vacío' })
  contenido?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
