import { Injectable, Inject } from "@nestjs/common";
import { BaseService } from "src/core/service/base.service";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";
import { DATABASE_CONSTANTS } from "src/core/database/constant";
import { S3DAO } from "../dao/S3.DAO";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { ConfigService } from "@nestjs/config";
import { S3DTO } from "../dtos/s3.dto";

@Injectable()
export class S3Service extends BaseService {
  private s3: S3Client;
  private readonly bucketName: string;
  private readonly bucketFolder: string;

  constructor(
    @InjectConnection() connection: Connection,
    @Inject(DATABASE_CONSTANTS.S3_DAO)
    private readonly s3Dao: S3DAO,
    private readonly configService: ConfigService,
  ) {
    super(connection);

    this.s3 = new S3Client({
      region: this.configService.get<string>("AWS_REGION"),
      credentials: {
        accessKeyId: this.configService.get<string>("AWS_ACCESS_KEY_ID"),
        secretAccessKey: this.configService.get<string>("AWS_SECRET_ACCESS_KEY"),
      },
    });

    this.bucketName = this.configService.get<string>("AWS_BUCKET_NAME");
    this.bucketFolder = this.configService.get<string>("AWS_BUCKET_FOLDER");
  }

  async getSignedUploadUrl(fileName: string, fileType: string): Promise<string> {
    const key = `${this.bucketFolder}/${fileName}`;
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: key,
      ContentType: fileType,
    });

    return getSignedUrl(this.s3, command, { expiresIn: 300 }); // 5 minutes
  }

  async saveFileRecord(dto: S3DTO) {
    return this.s3Dao.create(dto);
  }

  async getSignedDownloadUrl(fileName: string): Promise<string> {
    const key = `${this.bucketFolder}/${fileName}`;
    const command = new GetObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });
  
    return getSignedUrl(this.s3, command, { expiresIn: 300 }); // 5 minutes
  }
}
