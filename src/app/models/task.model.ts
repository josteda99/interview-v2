export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
  priority: Priority;
}

export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'high',
}
