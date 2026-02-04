import { DomainEvent } from "./domain-event.base";


export class scopeDocumentSent extends DomainEvent {
  constructor(
    notifiedUserId: string[],
    correlationId?: string
  ) {
    super(notifiedUserId,correlationId);
  }
    
    getType(): string {
      return 'scopeDocumentSent';
    }
  }
  