// src/moudles/auth/dto/refresh.dto.ts
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class RefreshDto {
  @IsNumber()
  userId: number;

  @IsString()
  refreshToken: string;
}

