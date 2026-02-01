export type ChangeType = 'positive' | 'neutral' | 'negative';

export interface DashboardStat {
  id: string;
  title: string;
  icon: string;
  value: number;
  change: string;
  changeLabel: string;
  changeType: ChangeType;
  color: string;
}

export type TaskStatus = 'todo' | 'in_progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export type CreateTaskPayload = Omit<
  Task,
  'id' | 'createdAt' | 'updatedAt' | 'completedAt'
>;

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  isOverdue?: boolean;
  tags: string[];
  assignee: {
    id: string;
    name: string;
    avatar: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}
