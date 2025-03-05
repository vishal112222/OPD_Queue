import { Module } from "@nestjs/common";
import { UsersController } from "./controllers/users.controller";
import { User, UserSchema } from "./models/user.model";
import { MongooseModule } from "@nestjs/mongoose";
import { DATABASE_CONSTANTS } from "../../core/database/constant";
import { UserService } from "./services/user.service";
import { UserDAO } from "./dao/User.dao";
import { TenantContextService } from "../../core/tenant/tenant-context.service";
import { PasswordHashingService } from "../authentication/services/password-hasing.service";
import { RoleService } from "src/core/service/role.service";
import { RoleDAO } from "src/core/dao/role.dao";
import { AuthModule } from "../authentication/AuthModule";
import { UserContextService } from "src/core/service/user-context.service";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    AuthModule
  ],
  controllers: [UsersController],
  providers: [
    UserService,
    {
      provide: DATABASE_CONSTANTS.USER_DAO,
      useClass: UserDAO,
    },
    {
      provide: DATABASE_CONSTANTS.ROLE_DAO,
      useClass: RoleDAO,
    },
    TenantContextService,
    PasswordHashingService,
    RoleService
  ],
  exports: [UserService],
})
export class UserModule {}
