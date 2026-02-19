export type Priority = 'High' | 'Medium' | 'Low';

export interface Task {
  id: string;
  title: string;
  assignee: string;
  dueDate: string; // Will store ISO string (Date + Time)
  description: string;
  tags: string[];
  priority: 'High' | 'Medium' | 'Low';
  columnId: string;
  reminderSent?: boolean; // To track if user was alerted
}

export interface Column {
  id: string;
  title: string;
}

export interface ProjectState {
  columns: Column[];
  tasks: Task[];
}