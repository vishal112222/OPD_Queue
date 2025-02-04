import { Injectable, UnauthorizedException, InternalServerErrorException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/modules/user/services/user.service';
import { UserDto } from 'src/modules/user/dtos/userdto';
import { LoginRequestDto, LoginResponseDto } from '../dtos/LoginDtos';
import * as bcrypt from 'bcrypt'; // bcrypt for password hashing

@Injectable()
export class LoginService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UsersService, // Inject User Service
  ) {}

  async login(LoginRequestDto: LoginRequestDto): Promise<LoginResponseDto> {
    // Destructure email and password from the DTO
    const { email, password } = LoginRequestDto;

    let user: UserDto;

    try {
      // Validate user credentials
      user = await this.validateUser(email, password);
    } catch (error) {
      // Handle UnauthorizedException from validateUser
      if (error instanceof UnauthorizedException) {
        throw new UnauthorizedException('Invalid email or password'); // Customize error message if needed
      } else {
        // Handle other unexpected errors
        throw new InternalServerErrorException('An unexpected error occurred during sign-in');
      }
    }

    // Generate tokens
    const accessToken = this.jwtService.sign({ id: user.id }, { expiresIn: '1h' });
    const refreshToken = this.jwtService.sign({ id: user.id }, { expiresIn: '7d' });

    // Set expiresIn value
    const expiresIn = 3600; // 1 hour in seconds

    // Return response DTO
    return new LoginResponseDto(accessToken, user, expiresIn, refreshToken);
  }

  private async validateUser(email: string, password: string): Promise<UserDto | null> {
    // Find user by email
    const user = await this.userService.findByEmail(email); // Assumes findByEmail returns a User entity or null

    // Check if user exists and password matches
    if (user && await bcrypt.compare(password, user.password)) { // Compare hashed password
      return user; // Convert User entity to DTO if necessary
    }

    // If user is not found or password does not match, throw an error
    throw new UnauthorizedException('Invalid credentials');
  }
}
