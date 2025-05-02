import { DomainEvent } from "./domain-event.base";

export class AssignTaskEvent extends DomainEvent {
    constructor(
        public readonly emailTemplateId: string, 
        public readonly recipientEmailId: string,  
        public readonly userId: string,         
        public readonly subject: string,           
        public readonly tenantId: string,          
        correlationId?: string   
    ) {
      super(correlationId);
    }
    
    getType(): string {
      return 'AssignTask';
    }
}
