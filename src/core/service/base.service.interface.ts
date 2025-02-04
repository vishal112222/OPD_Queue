import { Injectable } from '@nestjs/common';
import { Connection, ClientSession } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';

// BaseServiceInterface Interface to enforce a consistent contract for all services
export interface BaseServiceInterface {
    runInTransaction<T>(operation: (session: ClientSession) => Promise<T>): Promise<T>;
}

