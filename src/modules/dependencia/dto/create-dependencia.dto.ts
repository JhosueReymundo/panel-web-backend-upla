import { IsNotEmpty, IsString } from "class-validator";

export class CreateDependenciaDto {
    @IsString()
    @IsNotEmpty()
    nombre:string
}
