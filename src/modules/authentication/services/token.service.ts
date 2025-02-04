import { Injectable } from '@nestjs/common';
import { sign, verify } from 'jsonwebtoken'; 
import { ConfigService } from 'src/modules/config/config.service';

@Injectable()
export class TokenService {
  private readonly secret: string;
  private readonly expiresIn: string;

  constructor(private configService: ConfigService) {
    this.secret = this.configService.jwtSecret; // Ensure you have this in your .env file
    this.expiresIn = this.configService.jwtExpiresIn; // Define in your .env file
  }

  // Generate a token
  generateToken(userId: string): string {
    return sign({ id: userId }, this.secret, { expiresIn: this.expiresIn });
  }

  // Verify a token
  verifyToken(token: string): any {
    try {
      return verify(token, this.secret);
    } catch (error) {
      return null; // Or handle the error as you need
    }
  }
}
