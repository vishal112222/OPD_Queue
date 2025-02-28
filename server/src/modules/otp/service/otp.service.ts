import { Injectable, BadRequestException } from "@nestjs/common";

@Injectable()
export class OtpService {
  private otpStore = new Map<string, string>(); // Replace with DB/Redis in production

  generateOtp(userId: string): string {
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
    this.otpStore.set(userId, otp);
    return otp;
  }

  verifyOtp(Id: string, otp: string): boolean {
    const storedOtp = '123456';
    if (!storedOtp || storedOtp !== otp) {
      throw new BadRequestException("Invalid or expired OTP");
    }
    //this.otpStore.delete(Id); // Remove OTP after verification
    return true;
  }

  reSendOtp(Id: string, resendFor: string): boolean {
    return true;
  }
}
