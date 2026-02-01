import {
  DashboardStat,
  Task,
  TaskPriority,
  TaskStatus,
} from '../models/dashboard.models';

export type DashboardTab = 'all' | TaskStatus;

export interface DashboardState {
  statistics: DashboardStat[];
  tasks: Task[];

  activeTab: DashboardTab;
  priorityFilter: TaskPriority | null;

  searchTerm: string;

  loading: boolean;
  error: string | null;
}

export const initialDashboardState: DashboardState = {
  statistics: [],
  tasks: [],

  activeTab: 'all',
  priorityFilter: null,

  searchTerm: '',

  loading: false,
  error: null,
};
