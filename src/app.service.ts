import { Injectable } from '@nestjs/common';

export interface HelloResponse {
  message: string;
}

export interface HealthResponse {
  status: 'ok';
  uptime: number;
  timestamp: string;
}

@Injectable()
export class AppService {
  getHello(): HelloResponse {
    return { message: 'Hello, World!' };
  }

  getHealth(): HealthResponse {
    return {
      status: 'ok',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
