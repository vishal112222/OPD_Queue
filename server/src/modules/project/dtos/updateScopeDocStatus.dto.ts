import { IsEnum } from "class-validator";
import { BaseDTO } from "src/core/dto/base-dto";

export class UpdateScopeDocStatusDto extends BaseDTO {
   @IsEnum(["pending", "approved", "rejected", "draft"]) 
  scopeDocStatus: "pending" | "approved" | "rejected" | "draft";
}