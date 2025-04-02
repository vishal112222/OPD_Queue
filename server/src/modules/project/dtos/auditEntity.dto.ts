import { IsEmail, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class AuditEntity {
  @IsEmail()
  @IsNotEmpty()
  pocEmail: string;

  @IsString()
  @IsNotEmpty()
  pocName: string;

  @IsNumber()
  @IsNotEmpty()
  pocPhoneNumber: number;

  @IsString()
  @IsNotEmpty()
  assessedEntityname: String;

  @IsString()
  @IsNotEmpty()
  assessedDba: String;

  @IsString()
  @IsNotEmpty()
  assessedWebsiteLink: String;
}
