import { Logger, ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { AllExceptionsFilter } from "./core/filters/exceptionloggingfilter";
import { HttpErrorFilter } from "./core/filters/httperrorfilter";
import { DatabaseExceptionFilter } from "./core/filters/database-exception.filter";
import cookieParser from "cookie-parser";
import helmet from 'helmet';
import compression from 'compression';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Global validation pipe setup
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  app.use(cookieParser());
  app.use(helmet());  // Security headers
  app.use(compression());  // Response compression
  // app.enableCors();
  app.enableCors({
    origin: ["http://localhost:5173","https://pi-audit-app.radpretation.ai/"], // Allow requests from React frontend
    // origin: "https://df37-13-126-133-4.ngrok-free.app",
    // origin: ['http://localhost:5173','https://df37-13-126-133-4.ngrok-free.app','https://8614-13-126-133-4.ngrok-free.app','http://13.126.133.4','http://13.126.133.4:8000'],
    credentials: true, // Allow cookies (important for authentication)
    methods: ["GET", "POST", "PUT", "DELETE","PATCH"], // Allowed HTTP methods
    allowedHeaders: ["Content-Type", "Authorization"], // Allow necessary headers
  });
  // Set the global prefix
  app.setGlobalPrefix("api");
  app.useGlobalFilters(
    new AllExceptionsFilter(),
    new HttpErrorFilter(),
    new DatabaseExceptionFilter(),
  );
  
  // app.use
  Logger.log(`Backend is running on: http://localhost:${process.env.PORT}`);
  console.log("NestJS application started successfully.");
  console.log("process.env display", process.env);
  await app.listen(process.env.PORT);
}
bootstrap();
