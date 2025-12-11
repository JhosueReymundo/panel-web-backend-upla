import { IsString, IsOptional, IsEnum, IsBoolean, IsDateString, IsArray } from 'class-validator';

export class CreateComunicadoDto {
    @IsString()
    titulo: string;

    @IsString()
    contenido: string;

    @IsOptional()
    @IsString()
    imagenPortada?: string;

    @IsOptional()
    @IsArray()
    archivosAdjuntos?: string[];

    @IsOptional()
    @IsDateString()
    fechaPublicacion?: Date | null;

    @IsOptional()
    @IsDateString()
    fechaExpiracion?: Date | null;

    @IsOptional()
    @IsEnum(['borrador', 'publicado', 'archivado'])
    estado?: string;

    @IsOptional()
    @IsBoolean()
    esVisible?: boolean;

    @IsOptional()
    autorId?: number;
}

