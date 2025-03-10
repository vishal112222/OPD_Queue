import { IsString } from "class-validator";

export class verifyOtpDTO {
  
  @IsString()
  tenantId: string

  @IsString()
  phoneOtp: string
}
