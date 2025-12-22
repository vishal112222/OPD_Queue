import { IsEmail, IsString, MinLength, Matches } from "class-validator";

export class LoginDto {
  @IsEmail({}, { message: "Invalid email format" })
  @Matches(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, {
    message: "Email contains invalid characters",
  })
  userEmail: string;

  @IsString()
  @MinLength(6)
  password: string;
}
