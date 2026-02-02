import {
  Injectable,
  Inject,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { DATABASE_CONSTANTS } from "../../../core/database/constant";
import { BaseService } from "../../../core/service/base.service";
import { Connection, Types } from "mongoose";
import { InjectConnection } from "@nestjs/mongoose";
import { Transactional } from "../../../core/decorators/transaction-decorator";
import { UserDTO } from "src/modules/user/dtos/User.dto";
import { UserService } from "src/modules/user/services/user.service";
import { PasswordHashingService } from "./password-hasing.service";
import { RoleService } from "src/core/service/role.service";
import { LoginResponseDto } from "../dto/login-response.dto";
import { OtpService } from "src/modules/otp/service/otp.service";
import { ITenantDAO } from "../dao/tenant.dao.interface";
import { UserRole, UserStatus } from "../Constant";
import { TenantDTO } from "../dto/Tenant.dto";
import { RoleDTO } from "src/core/dto/Role.dto";
import { OutboxService } from "src/core/outbox/services/outbox.service";
import { EmailService } from "src/modules/email/mail.service";
import { SystemTemplate } from "src/modules/systemtemplate/systemTemplate.service";
import { TenantContext } from "src/core/contexts/tenant.context";
import { UserContext } from "src/core/contexts/user.context";
import { RegisterTenant } from "src/core/domain-events/registerTenant-events";
import { randomUUID } from 'crypto';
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
    private readonly otpService: OtpService,
    private readonly outBoxService: OutboxService,
    private readonly emailService: EmailService,
    private readonly systemTemplate: SystemTemplate
  ) {
    super(connection);
  }

  async validateUser(
    email: string,
    password: string
  ): Promise<Omit<UserDTO, "password">> {
    const user: UserDTO = await this.userService.validateCredentials(
      email,
      password
    );

    if (!user) {
      throw new NotFoundException("User not found");
    }

    if (user.status === UserStatus.InActive) {
      throw new ForbiddenException("User is inactive");
    }

    const getRoleName = await this.roleService.findRoleNameById(user.roles);
    user.roles = getRoleName.map((role) => {
      return role.name;
    });

    const { password: _, ...result } = user;

    return result;
  }

  async login(user: Omit<UserDTO, "password">) {
    const payload = {
      sub: user.id,
      email: user.email,
      roles: user.roles,
      tenantId: user.tenantId,
      jti: randomUUID(),
    };

    const menuItems = await this.roleService.getMenuItemsForRoles(user.roles);
    const uniqueMenuItems = [...new Set(menuItems)];
    const mappedMenuItems = uniqueMenuItems.map((menu, index) => ({
      id: menu.id,
      path: menu.path,
      icon: menu.icon,
      label: menu.label,
      tooltip: menu.tooltip,
    }));

    return {
      success: true,
      message: "Login successful.",
      access_token: this.jwtService.sign(payload, {
        expiresIn: "24h",
      }),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        roles: user.roles,
        tenantId: user.tenantId,
        __v: user.__v,
      },
      menuItem: mappedMenuItems,
    };
  }

  @Transactional()
  async register(userData: Partial<TenantDTO>): Promise<LoginResponseDto> {
    const existingUser = await this.tenantDAO.findByEmail(userData.tenantEmail);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    if (userData.password) {
      userData.password = await this.passwordHashingService.hashPassword(
        userData.password
      );
    }

    if (!userData.status) {
      userData.status = UserStatus.InActive;
    }

    const response: TenantDTO = await this.tenantDAO.create(userData);

    const getRoles: RoleDTO[] = await this.roleService.findRoleByName([
      UserRole.SuperAdmin,
    ]);
    const roleIds: string[] = getRoles.map((role) => role.id);
    const otpValue = this.otpService.generateOtp(response.id);

    const userCreate: UserDTO = {
      username: response.tenantEmail,
      email: response.tenantEmail,
      password: response.password,
      name: response.tenantName,
      roles: roleIds,
      countryCode: response.tenantPhoneCountryCode,
      mobileNumber: response.tenantPhone,
      tenantId: response.id,
      status: response.status,
      createdBy: "system",
      otp: otpValue,
    };

    const SuperAdminData = await this.userService.createSuperAdmin(userCreate);

    const temaplateData = await this.systemTemplate.getTemplate("OTP Verify");
    const temaplateDataunderreview =
      await this.systemTemplate.getTemplate("UserCreated");

    const rawOtpTemplate = `${temaplateData?.contentTemplate ?? ""}`;
    const otpEmailContent =
      rawOtpTemplate.includes("{{otp}}") || rawOtpTemplate.includes("{{OTP}}")
        ? rawOtpTemplate.replaceAll("{{otp}}", otpValue).replaceAll("{{OTP}}", otpValue)
        : // If template already contains a hardcoded "otp 123456" style snippet, replace it.
          // This prevents the email from showing two OTPs.
          rawOtpTemplate.match(/\botp\b[^0-9]{0,10}\d{6}\b/i)
          ? rawOtpTemplate.replace(/\botp\b([^0-9]{0,10})\d{6}\b/i, `otp$1${otpValue}`)
          : `${rawOtpTemplate}\n\nYour 6-digit OTP is: ${otpValue}`;

    await this.emailService.sendEmail(
      SuperAdminData.email,
      temaplateData.subject,
      otpEmailContent
    );
    await this.emailService.sendEmail(
      SuperAdminData.email,
      temaplateDataunderreview.subject,
      temaplateDataunderreview.contentTemplate
    );

    const userResponse = {
      success: true,
      message: "OTP sent to registered email and phone.",
      tenantId: response.id.toString(),
      emailOtpSent: true,
      phoneOtpSent: true,
      nextStep: "VERIFY_OTP",
      __v: response.__v,
    };
    return userResponse;
  }
  @Transactional()
  async aepocregister(userData: Partial<TenantDTO>): Promise<LoginResponseDto> {
    const existingUser = await this.tenantDAO.findByEmail(userData.tenantEmail);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    if (userData.password) {
      userData.password = await this.passwordHashingService.hashPassword(
        userData.password
      );
    }

    if (!userData.status) {
      userData.status = UserStatus.InActive;
    }

    const response: TenantDTO = await this.tenantDAO.create(userData);

    const getRoles: RoleDTO[] = await this.roleService.findRoleByName([
      UserRole.AEPOC,
    ]);
    const roleIds: string[] = getRoles.map((role) => role.id);
    const otpValue = this.otpService.generateOtp(response.id);

    const userCreate: UserDTO = {
      username: response.tenantEmail,
      email: response.tenantEmail,
      password: response.password,
      name: response.tenantName,
      roles: roleIds,
      countryCode: response.tenantPhoneCountryCode,
      mobileNumber: response.tenantPhone,
      tenantId: response.id,
      status: response.status,
      createdBy: "system",
      otp: otpValue,
    };

    const SuperAdminData = await this.userService.createSuperAdmin(userCreate);

    const temaplateData = await this.systemTemplate.getTemplate("OTP Verify");

    const rawOtpTemplate = `${temaplateData?.contentTemplate ?? ""}`;
    const otpEmailContent =
      rawOtpTemplate.includes("{{otp}}") || rawOtpTemplate.includes("{{OTP}}")
        ? rawOtpTemplate.replaceAll("{{otp}}", otpValue).replaceAll("{{OTP}}", otpValue)
        : rawOtpTemplate.match(/\botp\b[^0-9]{0,10}\d{6}\b/i)
          ? rawOtpTemplate.replace(/\botp\b([^0-9]{0,10})\d{6}\b/i, `otp$1${otpValue}`)
          : `${rawOtpTemplate}\n\nYour 6-digit OTP is: ${otpValue}`;

    await this.emailService.sendEmail(
      response.tenantEmail,
      temaplateData.subject,
      otpEmailContent
    );

    const userResponse = {
      success: true,
      message: "OTP sent to registered email and phone.",
      tenantId: response.id.toString(),
      emailOtpSent: true,
      phoneOtpSent: true,
      nextStep: "VERIFY_OTP",
      __v: response.__v,
    };
    return userResponse;
  }


  async otpVerify(tenantId: string, otp: string) {
    if (!Types.ObjectId.isValid(tenantId)) {
      throw new BadRequestException("Invalid tenantId");
    }
    const tenant = await this.tenantDAO.findById(tenantId);
    if (!tenant) {
      throw new NotFoundException("Tenant not found");
    }
    const roleID: RoleDTO[] = await this.roleService.findRoleByName([
      UserRole.SuperAdmin,
    ]);
    const roleIds = roleID.map((role) => role.id);
    const uniquePermissions: string[] = Array.from(
      new Set(roleID.flatMap((r) => r.permissions))
    );

    const filter = {
      roles: { $in: roleIds },
      tenantId: tenant.id,
    };

    const superadminData = await this.userService.getUserWithouthTenant(filter);
    if (!superadminData) {
      throw new NotFoundException("User not found");
    }

    // ✅ Verify against OTP stored on the user record (DB), not in-memory storage.
    if (!superadminData.otp || superadminData.otp !== otp) {
      throw new BadRequestException("Invalid or expired OTP");
    }

    superadminData.status = UserStatus.Active;
    // roles is an ObjectId[] field; do not overwrite with role name strings.
    // Keep the existing role ids (or ensure it contains SuperAdmin role id).
    superadminData.roles = roleIds as any;
    // clear OTP after successful verification
    superadminData.otp = "";

    await this.userService.updateUser(superadminData.id, superadminData);

    await UserContext.getInstance().run(
      {
        userId: superadminData.id,
        roles: [UserRole.SuperAdmin],
        permissions: uniquePermissions,
        isProductAdmin: false,
      },
      async () => {
        await TenantContext.getInstance().run(tenantId, async () => {
          const event = new RegisterTenant([superadminData.id]);
          await this.outBoxService.publishDomainEvent(event);
        });
      }
    );

    await this.tenantDAO.update(tenantId, { status: UserStatus.Active });

    return {
      success: true,
      message: "OTP verified, Check email for Login credentials.",
      tenantId: tenantId,
      nextStep: "UPDATE_PASSWORD",
      __v: tenant.__v,
    };
  }

  async resendOTP(tenantId: string, resendFor: string) {
    if (!Types.ObjectId.isValid(tenantId)) {
      throw new BadRequestException("Invalid tenantId");
    }
    const tenant = await this.tenantDAO.findById(tenantId);
    if (!tenant) {
      throw new NotFoundException("Tenant not found");
    }

    // Find the SuperAdmin user for this tenant to update + resend OTP
    const roleID: RoleDTO[] = await this.roleService.findRoleByName([
      UserRole.SuperAdmin,
    ]);
    const roleIds = roleID.map((role) => role.id);

    const filter = {
      roles: { $in: roleIds },
      tenantId: tenant.id,
    };

    const superadminData = await this.userService.getUserWithouthTenant(filter);
    if (!superadminData) {
      throw new NotFoundException("User not found");
    }

    // Generate a fresh 6-digit OTP and persist it
    const otpValue = Math.floor(100000 + Math.random() * 900000).toString();
    superadminData.otp = otpValue;
    await this.userService.updateUser(superadminData.id, superadminData);

    // Send email (template may contain {{otp}} or a hardcoded "otp 123456" snippet)
    const temaplateData = await this.systemTemplate.getTemplate("OTP Verify");
    const rawOtpTemplate = `${temaplateData?.contentTemplate ?? ""}`;
    const otpEmailContent =
      rawOtpTemplate.includes("{{otp}}") || rawOtpTemplate.includes("{{OTP}}")
        ? rawOtpTemplate
            .replaceAll("{{otp}}", otpValue)
            .replaceAll("{{OTP}}", otpValue)
        : rawOtpTemplate.match(/\botp\b[^0-9]{0,10}\d{6}\b/i)
          ? rawOtpTemplate.replace(
              /\botp\b([^0-9]{0,10})\d{6}\b/i,
              `otp$1${otpValue}`
            )
          : `${rawOtpTemplate}\n\nYour 6-digit OTP is: ${otpValue}`;

    await this.emailService.sendEmail(
      superadminData.email,
      temaplateData?.subject ?? "OTP Verify",
      otpEmailContent
    );

    return {
      success: true,
      message: "OTP resent succesfully",
      tenantId: tenant.id,
      emailOtpSent: resendFor?.toLowerCase() === "email",
      phoneOtpSent: resendFor?.toLowerCase() === "mobile",
      nextStep: "VERIFY_OTP",
      __v: tenant.__v,
    };
  }

  async forgotPassword(email: string) {
    const user = await this.userService.findUserByEmail(email);
    if (!user) throw new NotFoundException("Email not found");

    const token = this.jwtService.sign(
      { userId: user.id },
      { expiresIn: "15m" }
    );

    const resetLink = `https://pi-audit-app.radpretation.ai/update-password?token=${token}`;
    // const resetLink = `http://localhost:5173/update-password?token=${token}`;

    await this.emailService.sendEmail(
      user.email,
      "Reset Password",
      `Click here to reset your password: ${resetLink}`
    );

    return {
      success: true,
      message: "Password reset link sent",
      nextStep: "RESET_PASSWORD",
    };
  }

  async resetPassword(token: string, password: string) {
    let decoded;

    try {
      decoded = this.jwtService.verify(token);
    } catch (e) {
      throw new ForbiddenException("Invalid or expired reset token");
    }

    const user = await this.userService.findUserById(decoded.userId);

    // const hashed = await this.passwordHashingService.hashPassword(password);

    await this.userService.updatePassword(user.id, password);

    return {
      success: true,
      message: "Password updated successfully",
      nextStep: "LOGIN",
    };
  }
}
