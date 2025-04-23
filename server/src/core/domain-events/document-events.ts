import { DomainEvent } from "./domain-event.base";


export class DocumentUploadedEvent extends DomainEvent {
    constructor(
      public readonly userId: string,        // Recipient
      public readonly tenantId: string,
      public readonly documentId: string,
      public readonly documentName: string,
      public readonly auditId: string,
      public readonly auditName: string,
      public readonly uploadedBy: string,    // Actor
      public readonly uploadedByName: string,
      public readonly uploadedAt: Date,
      public readonly fileSize: number,
      public readonly fileType: string,
      correlationId?: string
    ) {
      super(correlationId);
    }
    
    getType(): string {
      return 'DocumentUploaded';
    }
  }
  