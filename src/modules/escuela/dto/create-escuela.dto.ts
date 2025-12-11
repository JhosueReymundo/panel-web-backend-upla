import { IsString } from "class-validator";

export class CreateEscuelaDto {

    @IsString()
    nombreEscuela:string;
}
