import { DomainEvent } from "./domain-event.base";

export class AssignTaskEvent extends DomainEvent {
    constructor(
        public readonly recipientEmailId: string,  
        public readonly userId: string,          
        correlationId?: string   
    ) {
      super(correlationId);
    }
    
    getType(): string {
      return 'AssignTask';
    }
}
