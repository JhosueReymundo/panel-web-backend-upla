import { IsEmail, IsOptional } from "class-validator";

export class UpdateEquipoDto {
  @IsOptional()
  nombre?: string;
  
  @IsOptional()
  cargo?: string;
  
  @IsOptional()
  @IsEmail()
  email?: string;
  
  @IsOptional()
  orden?: number;
  
  @IsOptional()
  esVisible?: boolean;
}