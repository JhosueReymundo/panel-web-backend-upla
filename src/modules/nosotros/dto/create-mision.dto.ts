import { IsNotEmpty } from "class-validator";

export class CreateMisionDto {
  @IsNotEmpty({ message: 'El contenido de la misión es requerido' })
  contenido: string;
}