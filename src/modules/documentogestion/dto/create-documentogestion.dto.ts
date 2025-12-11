import { IsNotEmpty, IsString, IsNumber, IsBoolean, IsOptional, Length } from 'class-validator';

export class CreateDocumentogestionDto {
    @IsNotEmpty({ message: 'El nombre del documento es requerido' })
    @IsString({ message: 'El nombre debe ser un texto' })
    @Length(1, 255, { message: 'El nombre debe tener entre 1 y 255 caracteres' })
    nombreDoc: string;

    @IsNotEmpty({ message: 'La descripción es requerida' })
    @IsString({ message: 'La descripción debe ser un texto' })
    descripcion: string;

    @IsOptional()
    @IsBoolean()
    esActivo?: boolean;

    @IsOptional()
    @IsNumber()
    orden?: number;
}
