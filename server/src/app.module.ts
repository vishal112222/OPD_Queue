import { MiddlewareConsumer, Module } from "@nestjs/common";
import { PrismaModule } from "./core/database/prisma.module";
import { UserModule } from "./modules/user/user.module";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./modules/authentication/AuthModule";
import { AuthContextMiddleware } from "./core/guards/auth-context.middleware";
import { RequestContextMiddleware } from "./core/logger/middleware/request-context.middleware";
import { SanitizeMiddleware } from "./core/guards/sanitize.middleware";
import { DepartmentModule } from "./modules/department/department.module";
import { DoctorModule } from "./modules/doctor/doctor.module";
import { PatientModule } from "./modules/patient/patient.module";
import { TriageModule } from "./modules/triage/triage.module";
import { QueueModule } from "./modules/queue/queue.module";
import { DisplayModule } from "./modules/display/display.module";
import { AuditModule } from "./modules/audit/audit.module";
import { TwilioModule } from "./modules/twilio/twilio.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    UserModule,
    AuthModule,
    DepartmentModule,
    DoctorModule,
    PatientModule,
    TriageModule,
    QueueModule,
    DisplayModule,
    AuditModule,
    TwilioModule,
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(RequestContextMiddleware, AuthContextMiddleware, SanitizeMiddleware)
      .forRoutes("*");
  }
}
