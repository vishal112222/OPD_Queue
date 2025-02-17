
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
console.log("Hello world")
  // To make class-validator work globally in NestJS application, ValidationPipe needs to be added in main.ts file
  // This enables validation for incoming requests.
  // Global validation pipe setup
  // app.useGlobalPipes(new ValidationPipe({
  //   whitelist: true,  // Automatically remove properties not defined in the DTO
  //   forbidNonWhitelisted: true,  // Throw an error if non-whitelisted properties are sent
  //   transform: true,  // Automatically transform payloads to DTO instances
  // }));
  // app.enableCors();
    // Set the global prefix
    app.setGlobalPrefix('api');
    Logger.log(`Backend is running on: http://localhost:8000`);
    console.log('NestJS application started successfully.');
    console.log("process.env display",process.env)
  await app.listen(8000);
}
bootstrap();
