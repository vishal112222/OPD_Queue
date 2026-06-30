import { Controller, Get } from "@nestjs/common";
import { QueueService } from "../../queue/services/queue.service";

@Controller("display")
export class DisplayController {
  constructor(private readonly queueService: QueueService) {}

  @Get("live")
  getLiveDisplay() {
    return this.queueService.getDisplayData();
  }
}
