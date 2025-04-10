import { MiddlewareConsumer, Module } from "@nestjs/common";
import { DatabaseModule } from "./core/database/database.module";
import { UserModule } from "./modules/user/user.module";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./modules/authentication/AuthModule";
import { ProjectModule } from "./modules/project/project.module";
import { ClientModule } from "./modules/client/client.module";
import { AuthContextMiddleware } from "./core/guards/auth-context.middleware";
import { QuestionnaireModule } from "./modules/questionaire/questionnaire.module";
import { LookupModule } from "./modules/lookup/lookup.module";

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
    QuestionnaireModule,
    LookupModule
  ],
})
export class AppModule {

  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthContextMiddleware)
      .forRoutes('*');  // Apply to all routes
  }
}
 