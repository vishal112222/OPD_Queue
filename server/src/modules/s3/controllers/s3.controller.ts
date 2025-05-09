import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { Permissions } from "src/core/guards/permissions.guards";
import { S3Service } from "../service/s3.service";
import { S3DTO } from "../dtos/s3.dto";

@Controller("S3") // This sets the base route for the controller
export class S3Controller {
  constructor(private readonly s3Service: S3Service) {}

  @Permissions("S3")
  @Get("upload-url")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async getUploadSignedUrl(
    @Query("fileName") fileName: string,
    @Query("fileType") fileType: string,
  ) {
    const signedUrl = await this.s3Service.getSignedUploadUrl(fileName, fileType);
    return { signedUrl };
  }

  @Permissions("S3")
  @Post("complete-upload")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async saveUploadedFileMeta(@Body() body: S3DTO) {
    await this.s3Service.saveFileRecord(body);
    return { message: "Upload metadata saved successfully" };
  }

  @Permissions("S3")
  @Get("download-url")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async getDownloadSignedUrl(@Query("fileName") fileName: string) {
  const signedUrl = await this.s3Service.getSignedDownloadUrl(fileName);
  return { signedUrl };
}

}