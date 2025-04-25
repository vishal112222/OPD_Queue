import { DomainEvent } from "./domain-event.base";


export class CreateProjectEvent extends DomainEvent {
    constructor(
      public readonly projectId: string,
      correlationId?: string
    ) {
      super(correlationId);
    }
    
    getType(): string {
      return 'CreateProject';
    }
  }
  