import { forwardRef, Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { AuthService } from "./services/auth.service";
import { JwtAuthGuard } from "../../core/guards/jwt-auth.guard";
import { RolesGuard } from "../../core/guards/roles.guard";
import { authConfig } from "./config/authConfig";
import { PasswordHashingModule } from "./password-hasing.module";
import { AuthController } from "./controller/auth.controller";
import { UserModule } from "../user/user.module";
import { RedisService } from "../token-blacklist/redis.service";
import { TokenBlacklistService } from "../token-blacklist/token-blacklist.service";

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: authConfig.JWT_SECRET,
      signOptions: { expiresIn: authConfig.JWT_EXPIRES_IN },
    }),
    PasswordHashingModule,
    forwardRef(() => UserModule),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtAuthGuard,
    RolesGuard,
    RedisService,
    TokenBlacklistService,
  ],
  exports: [
    AuthService,
    JwtAuthGuard,
    RolesGuard,
    JwtModule,
    TokenBlacklistService,
  ],
})
export class AuthModule {}
