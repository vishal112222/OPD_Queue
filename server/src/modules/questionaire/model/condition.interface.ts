export interface Condition {
    questionId: string;
    operator: 'EQUALS' | 'NOT_EQUALS' | 'GREATER_THAN' | 'LESS_THAN' | 'IN';
    value: any;
    next?: [string];
  }
  