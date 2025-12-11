import { Controller, Get } from '@nestjs/common';

@Controller('api/health')
export class HealthController {
     @Get()
  getHealth() {
    return {
      status: 'OK',
      service: 'Panel Web API',
      timestamp: new Date().toISOString(),
    };
  }
}
