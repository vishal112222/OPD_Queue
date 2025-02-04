import { ReturnModelType, DocumentType } from '@typegoose/typegoose';
import { BaseDAOInterface } from './base-dao-interface';
import { CheckReferentialIntegrity } from '../decorators/referential-integrity-decorator';
import { BaseModel } from '../model/base-model';

export abstract class BaseDAO<T extends BaseModel> implements BaseDAOInterface<T> {
  constructor(private readonly model: ReturnModelType<any>) { }

  @CheckReferentialIntegrity('create')
  async create(data: Partial<T>): Promise<DocumentType<T>> {
    const createdDocument = new this.model(data);
    return await createdDocument.save();
  }

  @CheckReferentialIntegrity('update')
  async update(id: string, data: Partial<T>): Promise<DocumentType<T> | null> {
    const document = await this.model.findById(id).exec();
    if (!document) {
      throw new Error('Document not found.');
    }

    // Check for stale writes using __v for optimistic concurrency control
    if (data.__v && document.__v !== data.__v) {
      throw new Error('Stale write detected. Document has been updated by another process.');
    }

    data.__v = (data.__v || 0) + 1; // Increment the version for the next update
    data.updateDtTime = new Date();  // Update the timestamp

    return await this.model.findOneAndUpdate(
      { _id: id, __v: data.__v - 1 }, // Ensure version match for optimistic concurrency control
      { ...data, $inc: { __v: 1 } },  // Increment version to avoid stale writes
      { new: true }
    ).exec();
  }

  @CheckReferentialIntegrity('delete')
  async delete(id: string): Promise<boolean> {
    const document = await this.model.findById(id).exec();
    if (!document) {
      throw new Error('Document not found.');
    }

    const result = await this.model.deleteOne({ _id: id }).exec();

    // Check if the document was actually deleted
    return result.deletedCount > 0;
  }

  async findById(id: string): Promise<DocumentType<T> | null> {
    return await this.model.findById(id).exec();
  }

  async findAll(): Promise<DocumentType<T>[]> {
    return await this.model.find().exec();
  }

  async count(query: any = {}): Promise<number> {
    return await this.model.countDocuments(query).exec();
  }

  async exists(query: any): Promise<boolean> {
    return await this.model.exists(query).exec();
  }

  async find(query: any): Promise<DocumentType<T>[]> {
    return await this.model.find(query).exec();
  }
}
