import { Module } from "@nestjs/common";
import { MailService } from "./mail.service";

@Module({
  providers: [MailService],
  exports: [MailService], // Export MailService for use in other modules
})
export class MailModule {}
