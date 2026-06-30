import { Module } from "@nestjs/common";
import { QueueController } from "./controllers/queue.controller";
import { QueueService } from "./services/queue.service";
import { QueueGateway } from "./gateways/queue.gateway";
import { AuditModule } from "../audit/audit.module";
import { JwtModule } from "@nestjs/jwt";
import { AuthModule } from "../authentication/AuthModule";

@Module({
  imports: [AuditModule,AuthModule,  JwtModule],
  controllers: [QueueController],
  providers: [QueueService, QueueGateway],
  exports: [QueueService, QueueGateway],
})
export class QueueModule {}
