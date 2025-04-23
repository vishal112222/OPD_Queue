import { DomainEvent } from "./domain-event.base";


export class CreateUserEvent extends DomainEvent {
    constructor(
      public readonly userId: string,
      public readonly tenantId: string,
      correlationId?: string
    ) {
      super(correlationId);
    }
    
    getType(): string {
      return 'CreateUser';
    }
  }
  