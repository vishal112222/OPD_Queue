// File path: src/modules/authentication/jwt.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from 'src/modules/config/config.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),  // Extract JWT from Authorization header
      ignoreExpiration: false,  // Reject expired tokens
      secretOrKey: configService.jwtSecret,  // Load the secret from environment or config
    });
  }

  async validate(payload: any) {
    // Payload contains the decoded JWT (e.g., userId, email)
    return { userId: payload.sub, email: payload.email };  // Return user data
  }
}
