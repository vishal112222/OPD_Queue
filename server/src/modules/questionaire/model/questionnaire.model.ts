import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { TenantBaseModel } from 'src/core/model/base-model';
import { Document, Types } from 'mongoose';
import { ObjectId } from 'mongoose';
import { Setting } from './setting';

export enum QuestionType {
  MULTIPLE_CHOICE = 'multiple_choice',
  SHORT_TEXT = 'short_text',
  LONG_TEXT = 'long_text',
  SINGLE_CHOICE = 'single_choice',
  FILE_TYPE = 'file_type',
}

@Schema({ timestamps: true, collection: 'questionnaires' })
export class Questionnaire extends TenantBaseModel {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
    public tenantId: string;

  @Prop()
  description: string;

  @Prop({ default: false })
  isDeleted!: boolean;

  @Prop()
  version?: string;

  @Prop()
  phase: string;

  @Prop()
  publishedAt?: Date;

  @Prop()
  industrySize?: string;

  @Prop()
  complianceType?: string;

  @Prop()
  device?: string;

  @Prop()
  industryType?: string;

  @Prop()
  appID?: string;

  @Prop({  default: null })
  parentId?: string;

  @Prop({
    type: [
      {
        type: { type: String, required: true, enum: QuestionType },
        text: { type: String, required: true },
        choices: { type: [{ value: { type: String, required: true } }], default: [] },
        isEditing: { type: Boolean, default: false },
        isDeleted: { type: Boolean, default: false },
        branchingLogic: { type: Object, required: false },
        formBranchingLogic: { type: Object, required: false },
        alwaysGoTo: { type: Types.ObjectId, ref: 'Question', default: null },
        setting: { type: Object, default: {} },
      },
    ],
    default: [],
  })
  questions!: Array<{
    _id?: Types.ObjectId;
    type: QuestionType;
    text: string;
    choices: Array<{ value: string }>;
    isEditing: boolean;
    isDeleted: boolean;
    branchingLogic?: Record<string, any>;
    formBranchingLogic?: Record<string, any>;
    alwaysGoTo?: Types.ObjectId | null;
    setting?: any;
    requirements?: any;
    subRequirements?: any;
    subControl?: any;
  }>;
}

export type QuestionnaireDocument = Questionnaire & Document;
export const QuestionnaireSchema = SchemaFactory.createForClass(Questionnaire);
