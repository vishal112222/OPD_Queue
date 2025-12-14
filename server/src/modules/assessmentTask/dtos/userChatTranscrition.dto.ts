// src/project/dto/agent-message.dto.ts
import { IsIn, IsOptional, IsString, IsDateString } from "class-validator";

export class userChatTranscritionDTO {
  @IsString()
  @IsIn(["assistant", "user", "system"])
  speaker!: "assistant" | "user" | "system";

  @IsString()
  text!: string;

  @IsString()
  @IsIn(["question", "chat", "system"])
  type!: "question" | "chat" | "system";

  @IsDateString()
  @IsOptional()
  timestamp?: string;
}
