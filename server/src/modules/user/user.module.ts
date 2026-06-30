import { Module, forwardRef } from "@nestjs/common";
import { UsersController } from "./controllers/users.controller";
import { DATABASE_CONSTANTS } from "../../core/database/constant";
import { UserService } from "./services/user.service";
import { UserDAO } from "./dao/User.dao";
import { PasswordHashingService } from "../authentication/services/password-hasing.service";
import { AuthModule } from "../authentication/AuthModule";

@Module({
  imports: [forwardRef(() => AuthModule)],
  controllers: [UsersController],
  providers: [
    UserService,
    PasswordHashingService,
    {
      provide: DATABASE_CONSTANTS.USER_DAO,
      useClass: UserDAO,
    },
  ],
  exports: [UserService, DATABASE_CONSTANTS.USER_DAO],
})
export class UserModule {}
