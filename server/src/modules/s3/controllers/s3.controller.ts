import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { QueryOptions } from "src/core/database/query-options.interface";
import { S3Service } from "../service/s3.service";
import { S3DTO } from "../dtos/s3.dto";

@Controller("S3") // This sets the base route for the controller
export class S3Controller {
  constructor(private readonly s3Service: S3Service) {}

  @Get("upload-url")
  async getUploadSignedUrl(
    @Query("fileName") fileName: string,
    @Query("fileType") fileType: string,
  ) {
    const signedUrl = await this.s3Service.getSignedUploadUrl(fileName, fileType);
    return { signedUrl };
  }

  // Step 2: Save metadata after upload
  @Post("complete-upload")
  async saveUploadedFileMeta(@Body() body: S3DTO) {
    await this.s3Service.saveFileRecord(body);
    return { message: "Upload metadata saved successfully" };
  }

}