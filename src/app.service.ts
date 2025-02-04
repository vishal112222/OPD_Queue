import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from './modules/config/config.service';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(private readonly configService: ConfigService) {
    this.logger.log(`AppService initialized in ${this.configService.getEnvironment()} environment`);
    this.logger.log(`Using database URL: ${this.configService.databaseUrl}`);
  }

  checkHealth(): { status: string; uptime: number } {
    this.logger.log('Health check performed');
    return {
      status: 'UP',
      uptime: process.uptime(),
    };
  }

  getAppSettings() {
    return this.configService.getAppSettings();
  }

}
