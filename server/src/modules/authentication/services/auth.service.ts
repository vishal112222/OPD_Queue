import { Injectable, Inject, NotFoundException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { DATABASE_CONSTANTS } from "../../../core/database/constant";
import { BaseService } from "../../../core/service/base.service";
import { Connection } from "mongoose";
import { InjectConnection } from "@nestjs/mongoose";
import { Transactional } from "../../../core/decorators/transaction-decorator";
import { UserDto } from "src/modules/user/dtos/User.dto";
import { Tenant } from "../model/tenant.models";
import { UserService } from "src/modules/user/services/user.service";
import { PasswordHashingService } from "./password-hasing.service";
import { RoleService } from "src/core/service/role.service";
import { User } from "src/modules/user/models/user.model";
import { LoginResponseDto } from "../dto/login-response.dto";
import { OtpService } from "src/modules/otp/service/otp.service";
import { ITenantDAO } from "../dao/tenant.dao.interface";
import { UserRole, UserStatus } from "../Constant";

@Injectable()
export class AuthService extends BaseService {
  constructor(
    
    @InjectConnection() connection: Connection,
   private readonly userService: UserService,
    @Inject(DATABASE_CONSTANTS.TENANT_DAO)
    private readonly tenantDAO: ITenantDAO,
    private readonly jwtService: JwtService,
    private readonly passwordHashingService: PasswordHashingService,
    private readonly roleService: RoleService,
    private readonly otpService: OtpService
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
      success: true,
      message: "Login successful.",
      access_token: this.jwtService.sign(payload),
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        tenantId: user.tenantId
      },
      menuItem: mappedMenuItems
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
      userData.status = UserStatus.InActive
    }

    const response: Tenant = await this.tenantDAO.create(userData);

    const userCreate: UserDto = {
      username: response.tenantEmail,
      email: response.tenantEmail,
      password: response.password,
      name: response.tenantName,
      role: UserRole.SuperAdmin,
      countryCode: response.tenantPhoneCountryCode,
      mobileNumber: response.tenantPhone,
      tenantId: response._id as string,
      status: response.tenantName,
      createdBy: "system"
    };

    await this.userService.createSuperAdmin(userCreate);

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

  async otpVerify(tenantId: string, otp: string )
  {
    const responseOtp = this.otpService.verifyOtp(tenantId, otp);

    const tenant = await this.tenantDAO.findById(tenantId,"primary");
    
    if (!tenant) {
      throw new NotFoundException("Tenant not found");
    }
    if(responseOtp)
    {
      this.tenantDAO.update(tenantId,{status: UserStatus.Active})
      return {
        "success": true,
        "message": "OTP verified, Check email for Login credentials.",
        "tenantId": tenant._id as string,
        "nextStep": "UPDATE_PASSWORD"
      }
    }
  }

  async resendOTP(tenantId: string, otp: string )
  {
    const responseOtp = this.otpService.reSendOtp(tenantId, otp);

    const tenant = await this.tenantDAO.findById(tenantId,"primary");
    if (!tenant) {
      throw new NotFoundException("Tenant not found");
    }
    if(responseOtp)
    {
      return {
        "success": true,
        "message": "OTP resent succesfully",
        "tenantId": tenant._id as string,
        "emailOtpSent": true,
        "phoneOtpSent": true,
        "nextStep": "VERIFY_OTP"
      }
    }
  }

  async forgotPassword(email: string )
  {
    const response = await this.userService.findUserByEmail(email);
    if(!response)
    {
      throw new NotFoundException("Email Id not found");
    }
    else {
      return {
        "success": true,
        "message": "Password reset link has been sent to your email.",
        "nextStep": "LOGIN"
      }
    }
  }
}
