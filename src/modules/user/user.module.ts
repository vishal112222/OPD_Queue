import { Module } from '@nestjs/common';
import { UsersController } from './controllers/users.controller';
import { User, UserSchema } from './models/user.model';
import { MongooseModule } from '@nestjs/mongoose';
import { DATABASE_CONSTANTS } from '../../core/database/constant';
import { UserService } from './services/user.service';
import { UserDAO } from './dao/UserDao';
import { TenantContextService } from '../authentication/tenant/tenant-context.service';
import { PasswordHashingService } from '../authentication/services/password-hasing.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UsersController],
  providers: [
    UserService,
    {
      provide: DATABASE_CONSTANTS.USER_DAO,
      useClass: UserDAO,
    },
    TenantContextService,
    PasswordHashingService,
  ],
  exports: [UserService],
})
export class UserModule {}
