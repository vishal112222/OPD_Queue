import { Module } from "@nestjs/common";
import { PrismaModule } from "../../core/database/prisma.module";
import { TwilioController } from "./controllers/twilio.controller";
import { TwilioService } from "./services/twilio.service";

@Module({
  imports: [PrismaModule],
  controllers: [TwilioController],
  providers: [TwilioService],
  exports: [TwilioService],
})
export class TwilioModule {}
