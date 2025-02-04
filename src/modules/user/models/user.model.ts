import { SchemaFactory } from '@nestjs/mongoose';
import { prop, getModelForClass } from '@typegoose/typegoose';
import { BaseModel } from 'src/core/model/base-model';

export type UserDocument = User & Document;

export class User extends BaseModel {
    @prop({ required: true, unique: true })
    email: string;

    @prop({ required: true })
    username: string;

    @prop({ required: true })
    password: string;

    @prop()
    firstName?: string;

    @prop()
    lastName?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
