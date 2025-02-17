import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { UserService } from 'src/modules/user/services/user.service';
import { MailService } from 'src/modules/email/mail.service';
import { ForgotPasswordRequestDto } from '../dtos/LoginDtos';
import { TokenService } from '../services/token.service'; // Import TokenService
import { UserDto } from 'src/modules/user/dtos/userdto';

@Injectable()
export class ForgotPasswordService {
  constructor(
    private readonly userService: UserService,
    private readonly mailService: MailService, // Inject MailService for sending emails
    private readonly tokenService: TokenService, // Inject TokenService
  ) {}

  async generateNewPassword(forgotPasswordRequestDto: ForgotPasswordRequestDto): Promise<void> {
    const { email } = forgotPasswordRequestDto;

    // Find user by email
    const user: UserDto | null = await this.userService.findUserByEmail(email);
    if (!user) {
      throw new NotFoundException('User not found'); // Do not reveal whether the email is valid for security reasons
    }

    // Generate a password reset token (this could also include an expiration)
    const token = this.tokenService.generateToken(user.id); // Use TokenService to generate token

    // Send email with the reset link (token should be included in the link)
    const resetLink = `https://your-app.com/reset-password?token=${token}`;
    
    try {
      await this.mailService.sendPasswordResetEmail(user.email, resetLink); // Implement this method in MailService
    } catch (error) {
      throw new InternalServerErrorException('Could not send password reset email');
    }
  }
}
