import { Module } from "@nestjs/common";
import { DatabaseModule } from "./core/database/database.module";
import { UserModule } from "./modules/user/user.module";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./modules/authentication/AuthModule";
import { ProjectModule } from "./modules/project/project.module";
import { ClientModule } from "./modules/client/client.module";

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
export class AppModule {}
