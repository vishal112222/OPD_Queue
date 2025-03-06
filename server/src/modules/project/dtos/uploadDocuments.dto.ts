import { IsNotEmpty, IsString } from "class-validator";

export class UploadDocumentDTO {
  
  file: any;

  @IsNotEmpty()
  @IsString()
  documentType: string;
}
