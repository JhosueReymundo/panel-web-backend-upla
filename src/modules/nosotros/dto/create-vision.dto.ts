import { IsNotEmpty } from "class-validator";

export class CreateVisionDto {
  @IsNotEmpty({ message: 'El contenido de la vision es requerido' })
  contenido: string;
}