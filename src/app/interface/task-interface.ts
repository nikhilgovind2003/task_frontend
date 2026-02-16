// src/app/models/task.interface.ts
export interface Task {
  id: number;
  task_name: string;
  description: string;
  task_date: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaskResponse {
  data: Task[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
