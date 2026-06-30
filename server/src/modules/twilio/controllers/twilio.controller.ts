import { Controller, Post, Get, Query, Body, Res, Logger } from "@nestjs/common";
import { Response } from "express";
import { PrismaService } from "../../../core/database/prisma.service";
import { ConfigService } from "@nestjs/config";

const QUESTIONS = [
  "Are you experiencing any fever or chills? Please say yes or no.",
  "Do you have a cough or difficulty breathing? Please say yes or no.",
  "How many days have you had these symptoms? Please speak your answer.",
  "Do you have any other symptoms like body pain or headache? Please describe them."
];

const QUESTION_KEYS = [
  "Are you experiencing any fever or chills?",
  "Do you have a cough or difficulty breathing?",
  "How many days have you had these symptoms?",
  "Do you have any other symptoms like body pain or headache?"
];

@Controller("twilio")
export class TwilioController {
  private readonly logger = new Logger(TwilioController.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  @Get("status")
  async getCallStatus(@Query("patientId") patientId: string) {
    const latestVisit = await this.prisma.patientVisit.findFirst({
      where: { patientId },
      orderBy: { createdAt: "desc" }
    });

    if (!latestVisit) {
      return { status: "no_visit" };
    }

    const triage = await this.prisma.triageAssessment.findUnique({
      where: { visitId: latestVisit.id }
    });

    if (!triage) {
      return { status: "pending" };
    }

    const answers = (triage.answers as any[]) || [];
    const status = answers.length >= 4 ? "completed" : "in_progress";

    return {
      status,
      answers,
    };
  }

  private async saveTriageProgression(patientId: string, answers: any[]) {
    try {
      const latestVisit = await this.prisma.patientVisit.findFirst({
        where: { patientId },
        orderBy: { createdAt: "desc" }
      });

      if (latestVisit) {
        await this.prisma.triageAssessment.upsert({
          where: { visitId: latestVisit.id },
          create: {
            visitId: latestVisit.id,
            questions: QUESTION_KEYS as any,
            answers: answers as any,
          },
          update: {
            questions: QUESTION_KEYS as any,
            answers: answers as any,
          }
        });
        this.logger.log(`Triage progression saved: visit=${latestVisit.id}, answersCount=${answers.length}`);
      }
    } catch (err) {
      this.logger.error(`Error saving triage progression for patient ${patientId}:`, err);
    }
  }

  private getCallbackUrl(): string {
    return this.configService.get<string>("TWILIO_CALLBACK_URL") || "";
  }

  private generateTwiML(content: string): string {
    return `<?xml version="1.0" encoding="UTF-8"?><Response>${content}</Response>`;
  }

  @Post("start")
  async startCall(
    @Query("patientId") patientId: string,
    @Res({ passthrough: true }) res: Response
  ) {
    res.setHeader("Content-Type", "application/xml");
    res.status(200);
    try {
      this.logger.log(`Received Twilio call-start webhook for patient: ${patientId}`);

      if (!patientId) {
        this.logger.warn("Received Twilio call webhook with missing patientId query parameter.");
        return this.generateTwiML("<Say>Error: Patient identity is missing. Goodbye.</Say><Hangup/>");
      }

      const patient = await this.prisma.patient.findUnique({
        where: { id: patientId }
      });

      const greeting = patient
        ? `Hello ${patient.name}. This is the Hospital Queue Assistant. We have four quick questions to understand your symptoms.`
        : "Hello. This is the Hospital Queue Assistant. We have four quick questions to understand your symptoms.";

      const callbackUrl = this.getCallbackUrl();
      const gatherUrl = `${callbackUrl}/question?patientId=${patientId}&amp;q=1`;
      const timeoutUrl = `${callbackUrl}/timeout?patientId=${patientId}&amp;q=1`;

      const twiml = this.generateTwiML(`
        <Say language="en-IN">${greeting}</Say>
        <Gather input="speech" action="${gatherUrl}" speechTimeout="auto" language="en-IN">
          <Say language="en-IN">${QUESTIONS[0]}</Say>
        </Gather>
        <Redirect>${timeoutUrl}</Redirect>
      `);

      return twiml;
    } catch (err) {
      this.logger.error("Error in startCall:", err);
      return this.generateTwiML(`<Say>An error occurred in the application: ${err.message}</Say>`);
    }
  }

  @Post("question")
  async handleQuestion(
    @Query() query: any,
    @Body() body: any,
    @Res({ passthrough: true }) res: Response
  ) {
    res.setHeader("Content-Type", "application/xml");
    res.status(200);
    
    const patientId = query.patientId;
    const q = parseInt(query.q || "1", 10);
    const ans1 = query.ans1;
    const ans2 = query.ans2;
    const ans3 = query.ans3;
    
    const speechResult = body.SpeechResult || "No Response";
    try {
      this.logger.log(`Patient ${patientId} answered Q${q}: "${speechResult}"`);

      if (!patientId) {
        this.logger.warn("Received Twilio question webhook with missing patientId query parameter.");
        return this.generateTwiML("<Say>Error: Patient identity is missing. Goodbye.</Say><Hangup/>");
      }

      const callbackUrl = this.getCallbackUrl();

      if (q === 1) {
        const answersList = [
          { question: QUESTION_KEYS[0], answer: speechResult, answeredAt: new Date().toISOString() }
        ];
        await this.saveTriageProgression(patientId, answersList);

        const nextGatherUrl = `${callbackUrl}/question?patientId=${patientId}&amp;q=2&amp;ans1=${encodeURIComponent(speechResult)}`;
        const nextTimeoutUrl = `${callbackUrl}/timeout?patientId=${patientId}&amp;q=2&amp;ans1=${encodeURIComponent(speechResult)}`;
        
        return this.generateTwiML(`
          <Gather input="speech" action="${nextGatherUrl}" speechTimeout="auto" language="en-IN">
            <Say language="en-IN">${QUESTIONS[1]}</Say>
          </Gather>
          <Redirect>${nextTimeoutUrl}</Redirect>
        `);
      } else if (q === 2) {
        const answersList = [
          { question: QUESTION_KEYS[0], answer: ans1, answeredAt: new Date().toISOString() },
          { question: QUESTION_KEYS[1], answer: speechResult, answeredAt: new Date().toISOString() }
        ];
        await this.saveTriageProgression(patientId, answersList);

        const nextGatherUrl = `${callbackUrl}/question?patientId=${patientId}&amp;q=3&amp;ans1=${encodeURIComponent(ans1)}&amp;ans2=${encodeURIComponent(speechResult)}`;
        const nextTimeoutUrl = `${callbackUrl}/timeout?patientId=${patientId}&amp;q=3&amp;ans1=${encodeURIComponent(ans1)}&amp;ans2=${encodeURIComponent(speechResult)}`;
        
        return this.generateTwiML(`
          <Gather input="speech" action="${nextGatherUrl}" speechTimeout="auto" language="en-IN">
            <Say language="en-IN">${QUESTIONS[2]}</Say>
          </Gather>
          <Redirect>${nextTimeoutUrl}</Redirect>
        `);
      } else if (q === 3) {
        const answersList = [
          { question: QUESTION_KEYS[0], answer: ans1, answeredAt: new Date().toISOString() },
          { question: QUESTION_KEYS[1], answer: ans2, answeredAt: new Date().toISOString() },
          { question: QUESTION_KEYS[2], answer: speechResult, answeredAt: new Date().toISOString() }
        ];
        await this.saveTriageProgression(patientId, answersList);

        const nextGatherUrl = `${callbackUrl}/question?patientId=${patientId}&amp;q=4&amp;ans1=${encodeURIComponent(ans1)}&amp;ans2=${encodeURIComponent(ans2)}&amp;ans3=${encodeURIComponent(speechResult)}`;
        const nextTimeoutUrl = `${callbackUrl}/timeout?patientId=${patientId}&amp;q=4&amp;ans1=${encodeURIComponent(ans1)}&amp;ans2=${encodeURIComponent(ans2)}&amp;ans3=${encodeURIComponent(speechResult)}`;
        
        return this.generateTwiML(`
          <Gather input="speech" action="${nextGatherUrl}" speechTimeout="auto" language="en-IN">
            <Say language="en-IN">${QUESTIONS[3]}</Say>
          </Gather>
          <Redirect>${nextTimeoutUrl}</Redirect>
        `);
      } else {
        // q === 4
        const finalAns1 = ans1 || "No Response";
        const finalAns2 = ans2 || "No Response";
        const finalAns3 = ans3 || "No Response";
        const finalAns4 = speechResult;

        const answersList = [
          { question: QUESTION_KEYS[0], answer: finalAns1, answeredAt: new Date().toISOString() },
          { question: QUESTION_KEYS[1], answer: finalAns2, answeredAt: new Date().toISOString() },
          { question: QUESTION_KEYS[2], answer: finalAns3, answeredAt: new Date().toISOString() },
          { question: QUESTION_KEYS[3], answer: finalAns4, answeredAt: new Date().toISOString() }
        ];
        await this.saveTriageProgression(patientId, answersList);

        // Log responses to console
        this.logger.log(`
========================================
TWILIO CALL TRIAGE COMPLETED
Patient ID: ${patientId}
- Q1: ${QUESTION_KEYS[0]} -> ${finalAns1}
- Q2: ${QUESTION_KEYS[1]} -> ${finalAns2}
- Q3: ${QUESTION_KEYS[2]} -> ${finalAns3}
- Q4: ${QUESTION_KEYS[3]} -> ${finalAns4}
========================================
        `);

        return this.generateTwiML(`
          <Say language="en-IN">Thank you for answering our questions. We have successfully logged your responses. Goodbye.</Say>
          <Hangup/>
        `);
      }
    } catch (err) {
      this.logger.error("Error in handleQuestion:", err);
      return this.generateTwiML(`<Say>An error occurred in question handler: ${err.message}</Say>`);
    }
  }

  @Post("timeout")
  async handleTimeout(
    @Query() query: any,
    @Body() body: any,
    @Res({ passthrough: true }) res: Response
  ) {
    try {
      // Treat timeout as "No Response" and forward to handleQuestion
      return await this.handleQuestion(query, { SpeechResult: "No Response" }, res);
    } catch (err) {
      this.logger.error("Error in handleTimeout:", err);
      res.setHeader("Content-Type", "application/xml");
      res.status(200);
      return this.generateTwiML(`<Say>An error occurred in timeout handler: ${err.message}</Say>`);
    }
  }



//   @Get("start")
// @Post("start")
// async startCall(
//   @Query("patientId") patientId: string,
//   @Res() res: Response,
// ) {
//   console.log("START CALLED");
//   console.log("PATIENT", patientId);

//   res.type("text/xml");

//   return res.send(`
// <?xml version="1.0" encoding="UTF-8"?>
// <Response>
//     <Say>Hello. Twilio webhook is working.</Say>
// </Response>
//   `);
// }
}
