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
  pocCountryCode: number;

  @IsNumber()
  @IsNotEmpty()
  pocPhoneNumber: number;
}
