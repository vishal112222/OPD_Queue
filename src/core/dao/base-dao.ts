import { BaseDAOInterface, UpdateData } from './base-dao-interface';
import { CheckReferentialIntegrity } from '../decorators/referential-integrity-decorator';
import { Injectable } from '@nestjs/common';
import { Model, Document, ClientSession } from 'mongoose';

@Injectable()
export abstract class BaseDAO<T extends Document> implements BaseDAOInterface<T> {
  constructor(protected readonly model: Model<T>) {}

  @CheckReferentialIntegrity('create')
  async create(data: Partial<T>, session?: ClientSession): Promise<T> {
    const createdDocument = new this.model(data);
    return await createdDocument.save({ session });
  }

  @CheckReferentialIntegrity('update')
async update(id: string, data: UpdateData<T>, session?: ClientSession): Promise<T | null> {
    const document = await this.model.findById(id).exec();
    if (!document) {
        throw new Error('Document not found.');
    }
 
    const currentVersion = document.__v || 0;
    const incomingVersion = (data.__v as number | undefined) || 0;
 
    if (incomingVersion && currentVersion !== incomingVersion) {
        throw new Error('Stale write detected. Document has been updated by another process.');
    }
 
    // Remove __v from the data object if it exists
    const { __v, ...updateData } = data;
 
    return await this.model.findOneAndUpdate(
        { _id: id, __v: currentVersion },
        { 
            ...updateData,
            updateDtTime: new Date(),
            $inc: { __v: 1 }  // Only increment __v, don't set it directly
        },
        { new: true, session }
    ).exec();
}
  

  @CheckReferentialIntegrity('delete')
  async delete(id: string, session?: ClientSession): Promise<void> {
    const document = await this.model.findById(id).exec();
    if (!document) {
      throw new Error('Document not found.');
    }

    await this.model.deleteOne({ _id: id }, { session });
  }

  async findById(
    id: string,
    readPreference: 'primary' | 'secondary' = 'primary',
    session?: ClientSession
  ): Promise<T | null> {
    return await this.model.findById(id).read(readPreference).session(session).exec();
  }

  async findAll(
    readPreference: 'primary' | 'secondary' = 'primary',
    session?: ClientSession
  ): Promise<T[]> {
    return await this.model.find().read(readPreference).session(session).exec();
  }

  async count(query: any = {}, session?: ClientSession): Promise<number> {
    return await this.model.countDocuments(query).session(session).exec();
  }

  async exists(query: any, session?: ClientSession): Promise<boolean> {
    const count = await this.model.countDocuments(query).session(session);
    return count > 0;
  }

  async find(
    query: any,
    readPreference: 'primary' | 'secondary' = 'primary',
    session?: ClientSession
  ): Promise<T[]> {
    return await this.model.find(query).read(readPreference).session(session).exec();
  }
}
