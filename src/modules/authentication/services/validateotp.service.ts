import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/modules/user/services/user.service';
import { OtpService } from './otp.service'; // Import your OTP service to retrieve OTPs
import { ValidateOtpRequestDto } from '../dtos/OtpDtos';


@Injectable()
export class ValidateOtpService {
  constructor(
    private readonly userService: UserService,
    private readonly otpService: OtpService, // Service for handling OTP operations
  ) {}

  async validateOtp(validateOtpRequestDto: ValidateOtpRequestDto): Promise<{ message: string }> {
    const { email, otp } = validateOtpRequestDto;

    // Find the user associated with the provided email
    const user = await this.userService.findUserByEmail(email);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Validate the OTP
    const isValidOtp = await this.otpService.validateOtp(validateOtpRequestDto);
    if (!isValidOtp) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    // Here, you can also mark the OTP as used or delete it from storage if necessary

    return { message: 'OTP validated successfully' };
  }
}
