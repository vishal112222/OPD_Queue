import {
    Injectable,
    NotFoundException,
    InternalServerErrorException,
} from '@nestjs/common';
import { UsersService } from 'src/modules/user/services/user.service';
import { JwtService } from '@nestjs/jwt';
import { MailService } from 'src/modules/email/mail.service';
import { UserDto } from 'src/modules/user/dtos/userdto';
import { PasswordResetRequestDto } from '../dtos/LoginDtos';
import * as bcrypt from 'bcrypt';

@Injectable()
export class PasswordResetService {
    constructor(
        private readonly userService: UsersService,
        private readonly jwtService: JwtService,
        private readonly mailService: MailService,
    ) { }

    async resetPassword(
        passwordResetRequestDto: PasswordResetRequestDto,
    ): Promise<{ message: string }> {
        // Step 1: Verify the token
        let email: string;
        try {
            const payload = this.jwtService.verify(passwordResetRequestDto.accessToken);
            email = payload.email;
        } catch (error) {
            throw new InternalServerErrorException('Invalid or expired token');
        }

        // Step 2: Find the user and update the password
        const user: UserDto = await this.userService.findByEmail(email);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        // Step 3: Hash the new password
        const hashedPassword = await bcrypt.hash(passwordResetRequestDto.newPassword, 10);

        // Step 4: Update the user with the new password
        user.password = hashedPassword;
        await this.userService.updateUser(user); // You need to implement this method in UserService

        return { message: 'Password successfully updated.' };
    }
}
