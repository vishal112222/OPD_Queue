import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "../../../core/database/prisma.service";

@Injectable()
export class TwilioService {
  private readonly logger = new Logger(TwilioService.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  /**
   * Triggers an outbound call using Twilio API.
   * Uses global fetch to avoid extra dependency requirements.
   */
  async makeOutboundCall(phoneNumber: string, patientId: string): Promise<void> {
    const accountSid = this.configService.get<string>("TWILIO_ACCOUNT_SID");
    const authToken = this.configService.get<string>("TWILIO_AUTH_TOKEN");
    const twilioPhone = this.configService.get<string>("TWILIO_PHONE_NUMBER");
    const callbackUrl = this.configService.get<string>("TWILIO_CALLBACK_URL");

    if (!accountSid || !authToken || !twilioPhone || !callbackUrl) {
      this.logger.warn(
        `Twilio calling is skipped. Please check your environment variables: ` +
        `TWILIO_ACCOUNT_SID=${!!accountSid}, TWILIO_AUTH_TOKEN=${!!authToken}, ` +
        `TWILIO_PHONE_NUMBER=${!!twilioPhone}, TWILIO_CALLBACK_URL=${!!callbackUrl}`
      );
      return;
    }

    try {
      this.logger.log(`Initiating Twilio call to patient ${patientId} at number: ${phoneNumber}`);
      
      const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Calls.json`;
      const webhookUrl = `${callbackUrl}/start?patientId=${patientId}`;
      
      const auth = Buffer.from(`${accountSid}:${authToken}`).toString("base64");
      

      console.log("kkkkkkkkkkkkkkkkk",Number)
      const body = new URLSearchParams({
        To: `+91${phoneNumber}`,
        From: twilioPhone,
        Url: webhookUrl,
      });

      const response = await fetch(twilioUrl, {
        method: "POST",
        headers: {
          "Authorization": `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString( ),
      });

      if (!response.ok) {
        const errText = await response.text();
        this.logger.error(`Twilio call failed: status=${response.status} - response=${errText}`);
        return;
      }

      const data: any = await response.json();
      this.logger.log(`Twilio call dispatched successfully. Call SID: ${data.sid}`);
    } catch (error) {
      this.logger.error(`Unexpected error during outbound call trigger for patient ${patientId}:`, error);
    }
  }
}
