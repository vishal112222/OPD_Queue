import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { UserDAO } from "../user/dao/User.dao";
import { RoleDAO } from "../../core/dao/role.dao";
import { AuthService } from "./services/auth.service";
import { RoleService } from "../../core/service/role.service";
import { JwtAuthGuard } from "../../core/guards/jwt-auth.guard";
import { PermissionsGuard } from "../../core/guards/permissions.guards";
import { TenantContextService } from "../../core/tenant/tenant-context.service";
import { authConfig } from "./config/authConfig";
import { DATABASE_CONSTANTS } from "../../core/database/constant";
import { PasswordHashingModule } from "./password-hasing.module";
import { DatabaseModule } from "src/core/database/database.module";
import { AuthController } from "./controller/auth.controller";
import { TenantDAO } from "./dao/tenant.dao";
import { UserService } from "../user/services/user.service";
import { OtpService } from "../otp/service/otp.service";
import { UserContextService } from "src/core/service/user-context.service";

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: authConfig.JWT_SECRET,
      signOptions: { expiresIn: authConfig.JWT_EXPIRES_IN },
    }),
    DatabaseModule,
    PasswordHashingModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    RoleService,
    TenantContextService,
    JwtAuthGuard,
    PermissionsGuard,
    UserService,
    OtpService,
    UserContextService,
    {
      provide: DATABASE_CONSTANTS.USER_DAO,
      useClass: UserDAO,
    },
    {
      provide: DATABASE_CONSTANTS.ROLE_DAO,
      useClass: RoleDAO,
    },
    {
      provide: DATABASE_CONSTANTS.TENANT_DAO,
      useClass: TenantDAO,
    },
  ],
  exports: [
    AuthService,
    RoleService,
    JwtAuthGuard,
    PermissionsGuard,
    TenantContextService,
    JwtModule,
    UserContextService,
  ],
})
export class AuthModule {}
