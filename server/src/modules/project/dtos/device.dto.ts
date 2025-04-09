import { IsArray, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { UserDTO } from "src/modules/user/dtos/User.dto";

export class device {
  @IsString()
  @IsNotEmpty()
  deviceRefName: string;

  @IsString()
  @IsNotEmpty()
  deviceType: string;

  @IsString()
  @IsNotEmpty()
  questionnaire: string;

  @IsString()
  @IsNotEmpty()
  department: string;

  @IsArray()
  @IsOptional()
  primaryAEStakeholder?: string[] | UserDTO[];
  
  @IsString()
  @IsOptional()
  ipAddress: string;
}
