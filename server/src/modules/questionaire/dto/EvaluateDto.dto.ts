import { IsMongoId, IsObject, IsString } from "class-validator";

export class EvaluateDto {
  @IsString()
  questionnaireId: string;

  @IsObject()
  responses: Record<string, any>;

  @IsString()
  currentQuestionId: string;

  @IsString()
  assesmentId: string;

  @IsString()
  projectId: string;


}