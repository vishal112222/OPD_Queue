import { ClientSession } from 'mongoose';
import { BaseModel } from '../model/base-model';
import { Transactional } from '../decorators/transaction-decorator';

export interface BaseDAOInterface<T extends BaseModel> {
  create(data: Partial<T>, session?: ClientSession): Promise<T>;
  update(id: string, data: Partial<T>, session?: ClientSession): Promise<T | null>;
  delete(id: string, session?: ClientSession): Promise<void>;
  findById(id: string, readPreference?: 'primary' | 'secondary', session?: ClientSession): Promise<T | null>;
  findAll(readPreference?: 'primary' | 'secondary', session?: ClientSession): Promise<T[]>;
  count(query?: any, session?: ClientSession): Promise<number>;
  exists(query: any, session?: ClientSession): Promise<boolean>;
  find(query: any, readPreference?: 'primary' | 'secondary', session?: ClientSession): Promise<T[]>;
}

export type UpdateData<T> = Partial<T> & {
  updateDtTime: Date;  // Add updateDtTime as optional
  __v: number;         // Add version (__v) as optional
};


