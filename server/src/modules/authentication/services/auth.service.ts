/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, Inject } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { DATABASE_CONSTANTS } from "../../../core/database/constant";
import { BaseService } from "../../../core/service/base.service";
import { Connection } from "mongoose";
import { InjectConnection } from "@nestjs/mongoose";
import { Transactional } from "../../../core/decorators/transaction-decorator";
import { TenantDAO } from "../dao/tenant.dao";
import { UserDto } from "src/modules/user/dtos/UserDto";
import { Tenant } from "../model/tenant.models";
import { UserService } from "src/modules/user/services/user.service";
import { PasswordHashingService } from "./password-hasing.service";
import { RoleService } from "src/core/service/role.service";
import { User } from "src/modules/user/models/user.model";
import { LoginResponseDto } from "../dto/login-response.dto";

@Injectable()
export class AuthService extends BaseService {
  constructor(
    @InjectConnection() connection: Connection,
   private readonly userService: UserService,
    @Inject(DATABASE_CONSTANTS.Tenant_DAO)
    private readonly tenantDAO: TenantDAO,
    private readonly jwtService: JwtService,
    private readonly passwordHashingService: PasswordHashingService,
    private readonly roleService: RoleService,
  ) {
    super(connection);
  }

  async validateUser(email: string, password: string): Promise<Omit<User, "password">> {
    const user: User = await this.userService.validateCredentials(email, password);
    if (!user) {
      return null;
    }

    // Don't include password in the returned user object
    const { password: _, ...result } = user.toObject();
    return result;
  }

  async login(user: Omit<User, "password">) {
    const payload = {
      sub: user._id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId,
    };
    const permissions = await this.roleService.getPermissionsForRole(user.role);
    const mappedMenuItems = permissions.map((menu, index) => ({
      id: `${menu}-${index}`,
      path:  "DefaultPath", // If path is empty, keep it as an empty string
      icon:  "DefaultIcon", // Provide default icon if missing
      label: menu, // Use menu name if label is missing
      tooltip: menu, // Use menu name as tooltip if missing
    }));
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        tenantId: user.tenantId
      },
      mappedMenuItems: mappedMenuItems
    };
  }

  @Transactional()
  async register(userData: Partial<Tenant>): Promise<LoginResponseDto> {
    const existingUser = await this.tenantDAO.findByEmail(userData.tenantEmail);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    if (userData.password) {
      userData.password = await this.passwordHashingService.hashPassword(
        userData.password,
      );
    }

    if (!userData.status) {
      userData.status = "inActive"
    }

    const response = await this.tenantDAO.create(userData);

    // const userCreate: UserDto = {
    //   username: "SuperAdmin",
    //   email: userResponse.tenantEmail,
    //   password: userResponse.password,
    //   firstName: userResponse.tenantName,
    //   lastName: userResponse.tenantName,
    //   role: "SuperAdmin",
    //   tenantId: userResponse._id as string,
    // };

    // await this.userService.createSuperAdmin(userCreate);

    const userResponse = {
      "success": true,
      "message": "OTP sent to registered email and phone.",
      "tenantId": response._id as string,
      "emailOtpSent": true,
      "phoneOtpSent": true,
      "nextStep": "VERIFY_OTP"
    }
    return userResponse;
  }
}
