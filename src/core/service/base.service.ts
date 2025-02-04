import { Connection, ClientSession } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { BaseDAO } from '../dao/base-dao';
import { BaseModel } from '../model/base-model';
import { InjectConnection } from '@nestjs/mongoose';
import { BaseServiceInterface } from './base.service.interface';

@Injectable()
export abstract class BaseService<T extends BaseModel> implements BaseServiceInterface {
    protected dao: BaseDAO<T>;

    constructor(@InjectConnection() protected readonly connection: Connection, dao: BaseDAO<T>) {
        this.dao = dao;
        this.connection = connection;
    }

    async create(data: T): Promise<T> {
        return await this.dao.create(data);
    }

    async getById(id: string): Promise<T | null> {
        return await this.dao.findById(id);
    }

    async update(id: string, data: Partial<T>): Promise<T | null> {
        return await this.dao.update(id, data);
    }

    async delete(id: string): Promise<boolean> {
        return await this.dao.delete(id);
    }



    // Utility method to have fine-grained control over transactions.
    // Normally, the @Transactional decorator should be used.
    async runInTransaction<T>(operation: (session: ClientSession) => Promise<T>): Promise<T> {
        const session = await this.connection.startSession(); // Start a MongoDB session
        session.startTransaction(); // Begin a transaction

        try {
            const result = await operation(session); // Run the operation inside the transaction
            await session.commitTransaction(); // Commit the transaction if successful
            return result;
        } catch (error) {
            await session.abortTransaction(); // Roll back if any error occurs
            throw error; // Re-throw the error to propagate it to the caller
        } finally {
            session.endSession(); // End the session, cleaning up resources
        }
    }
}
