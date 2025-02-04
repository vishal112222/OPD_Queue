import { Global, Module } from '@nestjs/common';
import { Connection, Mongoose, connect } from 'mongoose';

@Global()
@Module({
  providers: [
    {
      provide: 'DbConnectionToken',
      useFactory: async (): Promise<Connection> => {
         const mongoInstance: Mongoose = await connect('mongodb://localhost:27017/boilerplate');
         return mongoInstance.connection;
      },
    },
  ],
  exports: ['DbConnectionToken'],
})
export class TypegooseCoreModule {}
