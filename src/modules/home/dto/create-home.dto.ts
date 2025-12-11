import { IsBoolean, IsOptional, IsString, MaxLength } from "class-validator";

export class CreateHomeDto {
    @IsString()
    @MaxLength(255)
    titulo:string;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    subtitulo?:string;

   /*  @IsOptional()
    @IsString()
    imagenFondo?:string; */

    @IsOptional()
    @IsBoolean()
    esVisible?:boolean;
}
