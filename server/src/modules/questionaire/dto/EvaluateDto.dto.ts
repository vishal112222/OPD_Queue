import { IsMongoId, IsObject } from "class-validator";

export class EvaluateDto {
  @IsMongoId()
  questionnaireId: string;

  @IsObject()
  responses: Record<string, any>;

  @IsMongoId()
  currentQuestionId: string;
}