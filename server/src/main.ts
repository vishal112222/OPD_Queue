import { Logger, ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { AllExceptionsFilter } from "./core/filters/exceptionloggingfilter";
import { HttpErrorFilter } from "./core/filters/httperrorfilter";
import { DatabaseExceptionFilter } from "./core/filters/database-exception.filter";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import compression from "compression";
// import { CryptoInterceptor } from "./utils/crypto.interceptor";


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
 
  const allowedHosts = [
    "all",
    "localhost:8000",
    "localhost:8001",
    "127.0.0.1:8000",
    "127.0.0.1:8001",
    "localhost:5173",
    "127.0.0.1:5173",
  ];
  if (process.env.PORT) {
    allowedHosts.push(`localhost:${process.env.PORT}`);
    allowedHosts.push(`127.0.0.1:${process.env.PORT}`);
  }
  if (process.env.FRONTEND_URL_LOCAL) {
    try {
      const url = new URL(process.env.FRONTEND_URL_LOCAL);
      if (url.host) {
        allowedHosts.push(url.host.toLowerCase());
      }
    } catch (e) {
      // Ignore invalid URLs
    }
  }

  app.use((req, res, next) => {
    const incomingHost = req.headers.host?.toLowerCase();
    const isTunnel = incomingHost && (
      incomingHost.includes("ngrok") ||
      incomingHost.endsWith(".trycloudflare.com") ||
      incomingHost.endsWith(".localtunnel.me") ||
      incomingHost.endsWith(".pinggy.link")
    );

    if (!incomingHost || (!allowedHosts.includes(incomingHost) && !isTunnel)) {
      // Reject the request if host header is not allowed
      res.status(400).send("Invalid Host Header");
    } else {
      next();
    }
  });

  // Global validation pipe setup
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );

  const allowedOrigins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://pi-audit-app.radpretation.ai",
  ];

  if (process.env.FRONTEND_URL_LOCAL) {
    allowedOrigins.push(process.env.FRONTEND_URL_LOCAL);
  }

  app.use((req, res, next) => {
    const origin = req.headers.origin || "";
    const referer = req.headers.referer || "";

    const isTunnelOrigin = origin.includes("ngrok") || origin.includes(".trycloudflare.com") || origin.includes(".localtunnel.me");
    const isTunnelReferer = referer.includes("ngrok") || referer.includes(".trycloudflare.com") || referer.includes(".localtunnel.me");

    const isAllowedOrigin = allowedOrigins.some((allowed) =>
      origin.startsWith(allowed)
    ) || isTunnelOrigin;

    const isAllowedReferer = allowedOrigins.some((allowed) =>
      referer.startsWith(allowed)
    ) || isTunnelReferer;

    if ((origin && !isAllowedOrigin) || (referer && !isAllowedReferer)) {
      console.warn(
        "Blocked request from invalid origin or referer:",
        origin,
        referer
      );
      return res.status(403).send("Forbidden: Invalid Origin or Referer");
    }

    next();
  });

  app.use(cookieParser());
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'"],
          imgSrc: ["'self'", "data:"],
          connectSrc: ["'self'"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          objectSrc: ["'none'"],
          upgradeInsecureRequests: [],
        },
      },
    })
  ); // Security headers
  app.use(compression()); // Response compression
  // app.enableCors();
  app.enableCors({
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }
      const isTunnel = origin.includes("ngrok") || origin.includes(".trycloudflare.com") || origin.includes(".localtunnel.me");
      const isAllowed = allowedOrigins.some((allowed) => origin.startsWith(allowed)) || isTunnel;
      callback(null, isAllowed);
    },
    credentials: true, // Allow cookies (important for authentication)
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"], // Allowed HTTP methods
    allowedHeaders: ["Content-Type", "Authorization"], // Allow necessary headers
  });
  // Set the global prefix
  app.setGlobalPrefix("api");
  app.useGlobalFilters(
    new AllExceptionsFilter(),
    new HttpErrorFilter(),
    new DatabaseExceptionFilter()
  );

  // app.use
  Logger.log(`Backend is running on: http://localhost:${process.env.PORT}`);
  console.log("NestJS application started successfully.");
  console.log("process.env display", process.env);
  await app.listen(process.env.PORT);
}
bootstrap();