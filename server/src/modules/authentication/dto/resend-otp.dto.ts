import { IsDefined, IsNotEmpty, IsString } from "class-validator";

export class resendOtpDTO {
  
  @IsString()
  @IsNotEmpty()
  tenantId: string

  @IsString()
  @IsNotEmpty()
  @IsDefined({ message: "resendFor is required and cannot be null" })
  resendFor: string
}
