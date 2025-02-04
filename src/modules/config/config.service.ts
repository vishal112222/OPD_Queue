import { Injectable } from '@nestjs/common';

@Injectable()
export class ConfigService {
  private readonly environment: string;

  constructor() {
    this.environment = process.env.NODE_ENV || 'development'; // Default to development
  }

  public getEnvironment(): string {
    return this.environment; // Getter method
  }

  get isDevelopment(): boolean {
    return this.environment === 'development';
  }

  get isProduction(): boolean {
    return this.environment === 'production';
  }

  get databaseUrl(): string {
    return this.isProduction
      ? process.env.DATABASE_URL // Production database URL
      : 'mongodb://localhost:27017/dev_db'; // Development database URL
  }

  get jwtSecret(): string {
    // Retrieve the JWT secret from environment variables
    return process.env.JWT_SECRET || 'default_jwt_secret'; // Provide a default secret if none is set
  }

  get jwtExpiresIn(): string {
    // Retrieve the JWT expiration time from environment variables
    return process.env.JWT_EXPIRES_IN || '1h'; // Provide a default expiration time if none is set
  }

  getAppSettings() {
    return {
      appName: 'MyEnterpriseApp',
      version: '1.0.0',
      environment: this.environment,
    };
  }
}
