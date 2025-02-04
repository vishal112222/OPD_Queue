import { Module } from '@nestjs/common';
import { UserModule } from '../user/user.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { RegisterService } from './services/register.service';
import { LoginService } from './services/login.service';
import { LogOutService } from './services/logout.service';
import { ForgotPasswordService } from './services/forgotpassword.service';
import { PasswordResetService } from './services/passwordreset.service';
import { OtpService } from './services/otp.service';
import { AuthController } from './controllers/auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { TokenService } from './services/token.service';
import { MailService } from '../email/mail.service';
import { ConfigService } from '../config/config.service';
import { TypegooseCoreModule } from 'src/typegoose-core/typegoose-core.module';

@Module({
  imports: [
    TypegooseCoreModule,
  ],
  controllers: [AuthController],
  providers: [
    RegisterService,
  ],
})
export class AuthModule { }
