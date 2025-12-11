// src/config/env.validation.ts
import { plainToClass } from 'class-transformer';
import { 
  IsEnum, 
  IsNumber, 
  IsString, 
  IsOptional,
  validateSync 
} from 'class-validator';

enum Environment {
  Development = 'development',
  Production = 'production',
  Staging = 'staging',
  Test = 'test',
}

class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV: Environment;

  @IsNumber()
  PORT: number;

  // Database
  @IsString()
  DB_HOST: string;

  @IsNumber()
  DB_PORT: number;

  @IsString()
  DB_USERNAME: string;

  @IsString()
  DB_PASSWORD: string;

  @IsString()
  DB_NAME: string;

  // JWT
  //@IsString()
  //JWT_ACCESS_TOKEN_SECRET: string;

  @IsOptional()
  @IsString()
  JWT_ACCESS_TOKEN_EXPIRATION?: string;

  // CORS (opcional)
  @IsOptional()
  @IsString()
  CORS_ORIGIN?: string;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToClass(
    EnvironmentVariables,
    config,
    { enableImplicitConversion: true },
  );
  
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new Error(
      `❌ Environment validation failed:\n${errors
        .map(error => Object.values(error.constraints || {}).join(', '))
        .join('\n')}`
    );
  }
  
  return validatedConfig;
}