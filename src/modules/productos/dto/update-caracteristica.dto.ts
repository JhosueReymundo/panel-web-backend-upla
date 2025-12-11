import { IsOptional, IsString, IsNumber, Length, IsInt } from 'class-validator';

export class UpdateCaracteristicaDto {
  
  @IsOptional()
  @IsInt()
  id?: number;  

  @IsOptional()
  @IsString()
  @Length(1, 500)
  descripcion?: string;

  @IsOptional()
  @IsNumber()
  orden?: number;
}
