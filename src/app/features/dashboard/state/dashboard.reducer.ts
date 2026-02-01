import { createReducer, on } from '@ngrx/store';
import { DashboardActions } from './dashboard.actions';
import { initialDashboardState } from './dashboard.state';

export const dashboardFeatureKey = 'dashboard';

export const dashboardReducer = createReducer(
  initialDashboardState,

  on(DashboardActions.enterPage, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(DashboardActions.loadStatisticsSuccess, (state, { statistics }) => ({
    ...state,
    statistics,
    loading: false,
  })),

  on(DashboardActions.loadTasksSuccess, (state, { tasks }) => ({
    ...state,
    tasks,
    loading: false,
  })),

  on(DashboardActions.createTask, (state, { task }) => {
    const now = new Date().toISOString();

    return {
      ...state,
      tasks: [
        {
          ...task,
          id: crypto.randomUUID(),
          createdAt: now,
          updatedAt: now,
        },
        ...state.tasks,
      ],
    };
  }),

  on(DashboardActions.updateTask, (state, { task }) => ({
    ...state,
    tasks: state.tasks.map((t) =>
      t.id === task.id ? { ...task, updatedAt: new Date().toISOString() } : t,
    ),
  })),

  on(DashboardActions.deleteTask, (state, { taskId }) => ({
    ...state,
    tasks: state.tasks.filter((t) => t.id !== taskId),
  })),

  on(DashboardActions.changeTab, (state, { tab }) => ({
    ...state,
    activeTab: tab,
  })),

  on(DashboardActions.setPriorityFilter, (state, { priority }) => ({
    ...state,
    priorityFilter: priority,
  })),

  on(
    DashboardActions.loadStatisticsFailure,
    DashboardActions.loadTasksFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      error,
    }),
  ),
  on(DashboardActions.moveTask, (state, { taskId, toStatus, targetIndex }) => {
    const tasks = [...state.tasks];
    const fromIndex = tasks.findIndex((t) => t.id === taskId);
    if (fromIndex === -1) return state;

    const updatedTask = {
      ...tasks[fromIndex],
      status: toStatus,
    };

    tasks.splice(fromIndex, 1);
    tasks.splice(targetIndex, 0, updatedTask);

    return {
      ...state,
      tasks,
    };
  }),

  on(DashboardActions.setSearchTerm, (state, { term }) => ({
    ...state,
    searchTerm: term,
  })),
);
