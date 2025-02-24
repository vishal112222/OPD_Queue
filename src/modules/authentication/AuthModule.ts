import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../user/models/user.model';
import { Role, RoleSchema } from './model/role.model';
import { UserDAO } from '../user/dao/UserDao';
import { RoleDAO } from './dao/role.dao';
import { AuthService } from './services/auth.service';
import { RoleService } from './services/role.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { PermissionsGuard } from './guards/permissions.guards';
import { TenantContextService } from './tenant/tenant-context.service';
import { DATABASE_CONSTANTS } from '../../core/database/constant';
import { PasswordHashingModule } from './password-hasing.module';
import { DatabaseModule } from 'src/core/database/database.module';
import { AuthController } from './controller/auth.controller';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: DATABASE_CONSTANTS.JWT_SECRET,
      signOptions: { expiresIn: DATABASE_CONSTANTS.JWT_EXPIRES_IN },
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
    {
      provide: DATABASE_CONSTANTS.USER_DAO,
      useClass: UserDAO,
    },
    {
      provide: DATABASE_CONSTANTS.ROLE_DAO,
      useClass: RoleDAO,
    },

  ],
  exports: [
    AuthService,
    RoleService,
    JwtAuthGuard,
    PermissionsGuard,
    TenantContextService,
  ],
})
export class AuthModule {}