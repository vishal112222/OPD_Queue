import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { UsersService } from 'src/modules/user/services/user.service';
import { MailService } from 'src/modules/email/mail.service';
import { GenerateOtpRequestDto } from '../dtos/OtpDtos';
import * as crypto from 'crypto'; // For generating random OTP

@Injectable()
export class GenerateOtpService {
  constructor(
    private readonly userService: UsersService,
    private readonly mailService: MailService,
  ) {}

  async generateOtp(generateOtpRequestDto: GenerateOtpRequestDto): Promise<{ message: string }> {
    // Find the user by email
    const user = await this.userService.findByEmail(generateOtpRequestDto.email);
    if (!user) {
      throw new InternalServerErrorException('User not found');
    }

    // Generate a random OTP
    const otp = crypto.randomInt(0, Math.pow(10, length)).toString().padStart(6, '0');

    // Send OTP via email
    try {
      await this.mailService.sendOtpEmail(generateOtpRequestDto.email,otp);
    } catch (error) {
      throw new InternalServerErrorException('Failed to send OTP');
    }

    return { message: 'OTP sent successfully' };
  }
}
