import { Module, NestModule, MiddlewareConsumer } from "@nestjs/common";
import { DatabaseModule } from "./core/database/database.module";
import { UserModule } from "./modules/user/user.module";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./modules/authentication/AuthModule";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Make the configuration globally available
    }),
    DatabaseModule,
    UserModule,
    AuthModule,
  ],
})
export class AppModule {}
