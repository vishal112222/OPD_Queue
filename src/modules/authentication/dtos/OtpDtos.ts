import { IsEmail, IsString, IsNotEmpty } from 'class-validator';

// GenerateOtpRequestDto for handling OTP requests
export class GenerateOtpRequestDto {
  @IsEmail()
  email: string; // Email to which the OTP will be sent

  @IsString()
  @IsNotEmpty()
  action: string; // Action for which the OTP is requested (e.g., signup, password reset)
}

// GenerateOtpResponseDto for handling OTP generation responses
export class GenerateOtpResponseDto {
  isValid: boolean; // Indicates if the OTP generation was successful
  message: string; // Success or error message

  constructor(isValid: boolean, message: string) {
    this.isValid = isValid;
    this.message = message;
  }
}

// ValidateOtpRequestDto for handling OTP validation requests
export class ValidateOtpRequestDto {
  @IsEmail()
  email: string; // Email of the user validating the OTP

  @IsString()
  @IsNotEmpty()
  otp: string; // The OTP that the user received
}

// ValidateOtpResponseDto for handling OTP validation responses
export class ValidateOtpResponseDto {
  isValid: boolean; // Indicates if the OTP is valid
  message: string; // Success or error message

  constructor(isValid: boolean, message: string) {
    this.isValid = isValid;
    this.message = message;
  }
}
