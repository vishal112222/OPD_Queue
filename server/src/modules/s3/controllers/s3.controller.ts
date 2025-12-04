import { Body, Controller, Delete, Get, Post, Query, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/core/guards/jwt-auth.guard";
import { PermissionsGuard } from "src/core/guards/permissions.guards";
import { Permissions } from "src/core/guards/permissions.guards";
import { S3Service } from "../service/s3.service";
import { S3DTO } from "../dtos/s3.dto";

@Controller("S3")
export class S3Controller {
  constructor(private readonly s3Service: S3Service) {}

  @Permissions("S3-Upload")
  @Get("upload-url")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async getUploadSignedUrl(
    @Query("fileName") fileName: string,
    @Query("fileType") fileType: string,
    @Query("projectId") projectId: string,
  ) {
    return await this.s3Service.getSignedUploadUrl(fileName, fileType,projectId);
    
  }

  @Permissions("S3-Upload")
  @Post("complete-upload")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async saveUploadedFileMeta(@Body() body: S3DTO) {
    await this.s3Service.saveFileRecord(body);
    return { message: "Upload metadata saved successfully" };
  }

  @Permissions("S3-Upload")
  @Get("download-url")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async getDownloadSignedUrl(@Query("fileName") fileName: string,@Query("projectId") projectId: string) {
  return  await this.s3Service.getSignedDownloadUrl(fileName,projectId);
}

@Permissions("S3-Upload")
@Delete("delete-file")
@UseGuards(JwtAuthGuard, PermissionsGuard)
async deleteFile(
  @Query("fileName") fileName: string,
  @Query("projectId") projectId: string,
) {
  await this.s3Service.deleteFile(fileName, projectId);
  return { message: "File deleted successfully" };
}

@Permissions("S3-Upload")
  @Get("assessment-upload-url")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async getAssessmentSignedUploadUrl(
    @Query("fileName") fileName: string,
    @Query("fileType") fileType: string,
  ) {
    return await this.s3Service.getAssessmentSignedUploadUrl(fileName, fileType);
    
  }
@Permissions("S3-Upload")
  @Get("quest-upload-url")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async getQuestSignedUploadUrl(
    @Query("fileName") fileName: string,
    @Query(" ") fileType: string,
  ) {
    return await this.s3Service.getQuestSignedUploadUrl(fileName, fileType);
  }
@Permissions('ClientManagement')
  @Permissions('S3-Upload')
  @Get('client-upload-url')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getClientSignedUploadUrl(
    @Query('fileName') fileName: string,
    @Query('fileType') fileType?: string,
  ) {
    if (!fileName) {
      throw new Error('fileName is required');
    }

    const result = await this.s3Service.getClientSignedUploadUrl(
      fileName,
      fileType,
    );

    return {
      signedUrl: result.signedUrl,
      fileUrl: result.fileUrl,
    };
  }

  /**
   * Get signed URL for retrieving/viewing client logo
   * @param fileName - Name of the file stored in DB
   * @returns Object with signedUrl for viewing/downloading
   */
  @Permissions('ClientManagement')
  @Permissions('S3-Upload')
  @Get('client-get-url')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  async getClientSignedGetUrl(@Query('fileName') fileName: string) {
    if (!fileName) {
      throw new Error('fileName is required');
    }

    console.log('Fetching signed URL for file:', fileName);

    const result = await this.s3Service.getClientSignedGetUrl(fileName);

    return {
      signedUrl: result.signedUrl,
    };
  }


  @Permissions("S3-Upload")
  @Get("quest-geturl")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async getQuestSignedGetUrl(@Query("fileName") fileName: string) {
  return  await this.s3Service.getQuestSignedGetUrl(fileName);
}

  @Permissions("S3-Upload")
  @Get("download-url-assessment")
  @UseGuards(JwtAuthGuard,PermissionsGuard)
  async getDownloadSAssessment(@Query("fileName") fileName: string) {
  return  await this.s3Service.getSignedAssessmentDownloadUrl(fileName);
}

}