import { createActionGroup, emptyProps, props } from '@ngrx/store';
import {
  CreateTaskPayload,
  DashboardStat,
  Task,
  TaskPriority,
  TaskStatus,
} from '../models/dashboard.models';

export const DashboardActions = createActionGroup({
  source: 'Dashboard',

  events: {
    'Enter Page': emptyProps(),

    'Load Statistics Success': props<{ statistics: DashboardStat[] }>(),
    'Load Statistics Failure': props<{ error: string }>(),

    'Load Tasks Success': props<{ tasks: Task[] }>(),
    'Load Tasks Failure': props<{ error: string }>(),

    'Create Task': props<{ task: CreateTaskPayload }>(),
    'Update Task': props<{ task: Task }>(),
    'Delete Task': props<{ taskId: string }>(),

    'Change Tab': props<{ tab: 'all' | 'todo' | 'in_progress' | 'done' }>(),
    'Set Priority Filter': props<{ priority: TaskPriority | null }>(),

    'Set Search Term': props<{ term: string }>(),

    'Move Task': props<{
      taskId: string;
      toStatus: TaskStatus;
      targetIndex: number;
    }>(),
  },
});
