import { Injectable, UnauthorizedException, InternalServerErrorException } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import Redis from 'ioredis';
import { UserService } from 'src/modules/user/services/user.service';
import { MailService } from 'src/modules/email/mail.service';
import { GenerateOtpRequestDto, ValidateOtpRequestDto } from '../dtos/OtpDtos';

@Injectable()
export class OtpService {
  constructor(
    private readonly userService: UserService,
    private readonly mailService: MailService,
    @Inject('REDIS_CLIENT') private readonly redisClient: Redis, // Inject Redis client
  ) {}

  // Generate and send OTP
  async generateAndSendOtp(generateOtpRequestDto: GenerateOtpRequestDto): Promise<{ message: string }> {
    const { email } = generateOtpRequestDto;

    // Find the user by email
    const user = await this.userService.findUserByEmail(email);
    if (!user) {
      throw new InternalServerErrorException('User not found');
    }

    // Generate a random 6-digit OTP and store it in Redis
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await this.redisClient.setex(`otp:${email}`, 600, otp); // Store with 10-minute expiration

    // Send OTP via email
    try {
      await this.mailService.sendOtpEmail(email, otp);
    } catch (error) {
      throw new InternalServerErrorException('Failed to send OTP');
    }

    return { message: 'OTP sent successfully' };
  }

  // Validate OTP
  async validateOtp(validateOtpRequestDto: ValidateOtpRequestDto): Promise<{ message: string }> {
    const { email, otp } = validateOtpRequestDto;

    // Find the user associated with the provided email
    const user = await this.userService.findUserByEmail(email);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Retrieve and validate the OTP from Redis
    const storedOtp = await this.redisClient.get(`otp:${email}`);
    if (!storedOtp || storedOtp !== otp) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    // Optionally, mark the OTP as used by deleting it from Redis
    await this.redisClient.del(`otp:${email}`);

    return { message: 'OTP validated successfully' };
  }
}
