import { Connection, ClientSession } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { BaseDAO } from '../dao/base-dao';
import { BaseModel } from '../model/base-model';
import { InjectConnection } from '@nestjs/mongoose';
import { BaseServiceInterface } from './base.service.interface';


@Injectable()
export abstract class baseService implements BaseServiceInterface {

    constructor( 
        @InjectConnection() protected readonly connection: Connection,
      ) {} 
    

    async runInTransaction<T>(operation: (session: ClientSession) => Promise<T>): Promise<T> {
        // const session = await this.connection.startSession(); // Start a MongoDB session
        // session.startTransaction(); // Begin a transaction

        // try {
        //     const result = await operation(session); // Run the operation inside the transaction
        //     await session.commitTransaction(); // Commit the transaction if successful
        //     return result;
        // } catch (error) {
        //     await session.abortTransaction(); // Roll back if any error occurs
        //     throw error; // Re-throw the error to propagate it to the caller
        // } finally {
        //     session.endSession(); // End the session, cleaning up resources
        // }
        return ;
    }
}
