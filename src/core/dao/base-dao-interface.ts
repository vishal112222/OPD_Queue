import { DocumentType, ReturnModelType } from '@typegoose/typegoose';
import { ClientSession } from 'mongoose';
import { BaseModel } from '../model/base-model';

export interface BaseDAOInterface<T extends BaseModel> {
  create(data: Partial<DocumentType<T>>, session?: ClientSession): Promise<DocumentType<T>>;
  update(id: string, data: Partial<DocumentType<T>>, session?: ClientSession): Promise<DocumentType<T> | null>;
  delete(id: string, session?: ClientSession): Promise<boolean>;
  findById(id: string, readPreference?: 'primary' | 'secondary', session?: ClientSession): Promise<DocumentType<T> | null>;
  findAll(readPreference?: 'primary' | 'secondary', session?: ClientSession): Promise<DocumentType<T>[]>;
  count(query?: any, session?: ClientSession): Promise<number>;
  exists(query: any, session?: ClientSession): Promise<boolean>;
  find(query: any, readPreference?: 'primary' | 'secondary', session?: ClientSession): Promise<DocumentType<T>[]>;
}
