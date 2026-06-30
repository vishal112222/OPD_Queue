import { Module } from "@nestjs/common";
import { DisplayController } from "./controllers/display.controller";
import { QueueModule } from "../queue/queue.module";

@Module({
  imports: [QueueModule],
  controllers: [DisplayController],
})
export class DisplayModule {}
