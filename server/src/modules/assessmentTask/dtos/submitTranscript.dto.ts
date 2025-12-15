import { IsString, IsArray, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import { userChatTranscritionDTO } from "./userChatTranscrition.dto";

export class SubmitTranscriptDTO {
  @IsString()
  questionnaireId!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => userChatTranscritionDTO)
  transcript!: userChatTranscritionDTO[];
}

