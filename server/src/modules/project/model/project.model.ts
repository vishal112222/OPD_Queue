import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { BaseModel } from "src/core/model/base-model";

@Schema()
export class Project extends BaseModel {
    @Prop({ required: true })
    public name: string;
  
    @Prop({ required: true })
    public description: string;
  
    @Prop({ required: true, type: Date })
    public startDate: Date;
  
    @Prop({ required: true, type: Date })
    public endDate: Date;
  
    @Prop({ required: true })
    public assignedUsers: string[];
  
    @Prop({ required: true })
    public createdBy: string;

    @Prop({required: true})
    public status: string;

    @Prop({ required: true })
    public tenantId: string;

    @Prop()
    public fileName?: string;
  
    @Prop()
    public filePath?: string;
  
    @Prop()
    public documentType?: string;
}

export type ProjectDocument = Project & Document;
export const ProjectSchema = SchemaFactory.createForClass(Project);
