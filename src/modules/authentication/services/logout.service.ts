import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LogoutRequestDto } from '../dtos/LoginDtos';

@Injectable()
export class LogOutService {
  constructor(private readonly jwtService: JwtService) {}

  async logOut(logoutRequestDto: LogoutRequestDto): Promise<{ message: string }> {
    // Invalidate the token (implement your logic here)
    // This could involve adding the token to a blacklist or marking it as invalid
    // For example, if using a blacklist strategy, you might save the token in a database
    // or cache with an expiration time.

    // Assuming we have a method to invalidate tokens
    await this.invalidateToken(logoutRequestDto.accessToken);

    return { message: 'Successfully signed out' };
  }

  private async invalidateToken(accessToken: string): Promise<void> {
    // Implement your token invalidation logic here
    // Example: Save the token to a blacklist database or in-memory store
    console.log(`Token invalidated: ${accessToken}`);
  }
}
