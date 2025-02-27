/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, Inject } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { IUserDAO } from "../../user/dao/user-dao.interface";
import { DATABASE_CONSTANTS } from "../../../core/database/constant";
import { BaseService } from "../../../core/service/base.service";
import { Connection } from "mongoose";
import { InjectConnection } from "@nestjs/mongoose";
import { Transactional } from "../../../core/decorators/transaction-decorator";
import { TenantDAO } from "../dao/tenant.dao";
import { UserDto } from "src/modules/user/dtos/userdto";
import { Tenant } from "../model/tenant.models";
import { UserService } from "src/modules/user/services/user.service";
import { PasswordHashingService } from "./password-hasing.service";

@Injectable()
export class AuthService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
   private readonly userService: UserService,
    @Inject(DATABASE_CONSTANTS.Tenant_DAO)
    private readonly tenantDAO: TenantDAO,
    private readonly jwtService: JwtService,
    private readonly passwordHashingService: PasswordHashingService,
  ) {
    super(connection);
  }

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userService.validateCredentials(email, password);
    if (!user) {
      return null;
    }

    // Don't include password in the returned user object
    const { password: _, ...result } = user.toObject();
    return result;
  }

  async login(user: any) {
    const payload = {
      sub: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      tenantId: user.tenantId,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  @Transactional()
  async register(userData: Partial<Tenant>): Promise<Tenant> {
    const existingUser = await this.tenantDAO.findByEmail(userData.tenantEmail);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    if (userData.password) {
      userData.password = await this.passwordHashingService.hashPassword(
        userData.password,
      );
    }

    const userResponse: Tenant = await this.tenantDAO.create(userData);

    const userCreate: UserDto = {
      username: "SuperAdmin",
      email: userResponse.tenantEmail,
      password: userResponse.password,
      firstName: userResponse.tenantName,
      lastName: userResponse.tenantName,
      role: "SuperAdmin",
      tenantId: userResponse._id as string,
    };

    await this.userService.createSuperAdmin(userCreate);
    return userResponse;
  }x
}
