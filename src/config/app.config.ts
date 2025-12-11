// src/config/app.config.ts
import { registerAs } from '@nestjs/config';

function parseJwtExpiration(expiration: string): number {
  if (!expiration) return 604800;
  
  if (!isNaN(Number(expiration))) {
    return parseInt(expiration);
  }
  
  const match = expiration.match(/^(\d+)([smhd])$/);
  if (match) {
    const value = parseInt(match[1]);
    const unit = match[2];
    
    switch (unit) {
      case 's': return value; 
      case 'm': return value * 60; 
      case 'h': return value * 60 * 60;
      case 'd': return value * 60 * 60 * 24; 
      default: return value;
    }
  }
  
  return 604800; 
}

export default registerAs('app', () => {
  const nodeEnv = process.env.NODE_ENV || 'development';
  
  return {
    nodeEnv,
    port: parseInt(process.env.PORT ?? '3000', 10) || 3000,
    isProduction: nodeEnv === 'production',
    isDevelopment: nodeEnv === 'development',
    isStaging: nodeEnv === 'staging',
    
    apiPrefix: process.env.API_PREFIX || 'api',
    
      jwt: {
      accessSecret: process.env.JWT_ACCESS_TOKEN_SECRET,
      refreshSecret: process.env.JWT_REFRESH_TOKEN_SECRET,
      accessExpiration: process.env.JWT_ACCESS_TOKEN_EXPIRATION 
        ? parseInt(process.env.JWT_ACCESS_TOKEN_EXPIRATION) 
        : 900,
      refreshExpiration: process.env.JWT_REFRESH_TOKEN_EXPIRATION 
        ? parseJwtExpiration(process.env.JWT_REFRESH_TOKEN_EXPIRATION)
        : 604800, 
    },
    
    cors: {
      origin: process.env.CORS_ORIGIN || true,
      credentials: true,
    },
    
     rateLimit: {
      ttl: parseInt(process.env.RATE_LIMIT_TTL ?? '60', 10) || 60,
      limit: parseInt(process.env.RATE_LIMIT_MAX ?? '100', 10) || 100,
    }, 
  };
});