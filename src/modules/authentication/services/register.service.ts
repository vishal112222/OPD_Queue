import { Injectable, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { UserService } from 'src/modules/user/services/user.service';
import { UserDto } from 'src/modules/user/dtos/userdto';
import { RegisterRequestDto, RegisterResponseDto } from '../dtos/RegisterDtos';
import * as bcrypt from 'bcrypt'; // bcrypt for password hashing

@Injectable()
export class RegisterService {
  constructor(private readonly userService: UserService) {}

  async register(registerRequestDto: RegisterRequestDto): Promise<RegisterResponseDto> {
    // Destructure email and password from the DTO
    const { email, password } = registerRequestDto;

    // Check if the user already exists
    const existingUser = await this.userService.findUserByEmail(email);
    if (existingUser) {
      throw new ConflictException('User already exists with this email');
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10); // 10 is the salt rounds

    try {
      // Create a new user (you may need to adjust depending on your UserService)
      const newUser = await this.userService.createUser({
        ...registerRequestDto,
        password: hashedPassword, // Store the hashed password
      });

      // Convert the user entity to DTO if necessary
      return new RegisterResponseDto(newUser,"User added"); // Adjust based on your response structure
    } catch (error) {
      // Handle unexpected errors
      throw new InternalServerErrorException('An unexpected error occurred during registration');
    }
  }
}
