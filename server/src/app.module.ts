import { MiddlewareConsumer, Module } from "@nestjs/common";
import { DatabaseModule } from "./core/database/database.module";
import { UserModule } from "./modules/user/user.module";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./modules/authentication/AuthModule";
import { ProjectModule } from "./modules/project/project.module";
import { ClientModule } from "./modules/client/client.module";
import { AuthContextMiddleware } from "./core/guards/auth-context.middleware";
// Import the LoggerModule and RequestContextMiddleware
import { LoggerModule } from "./core/logger/logger.module";
import { RequestContextMiddleware } from "./core/logger/middleware/request-context.middleware";


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    UserModule,
    AuthModule,
    ProjectModule,
    ClientModule,
  ],
})
export class AppModule {

  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(RequestContextMiddleware, AuthContextMiddleware)
      .forRoutes('*');  // Apply to all routes
  }
}
 