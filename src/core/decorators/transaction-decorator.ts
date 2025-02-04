import { Connection, ClientSession } from 'mongoose';

// Decorator that wraps code in service method in one single transaction
export function Transactional() {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]) {
      const connection: Connection = this.connection; // Get the connection from the service class
      const session: ClientSession = await connection.startSession();
      session.startTransaction();

      try {
        // Execute the original method wrapped in a transaction
        const result = await originalMethod.apply(this, [...args, session]);
        await session.commitTransaction();
        return result;
      } catch (error) {
        await session.abortTransaction();
        throw error;
      } finally {
        session.endSession();
      }
    };

    return descriptor;
  };
}
