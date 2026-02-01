import { createFeatureSelector, createSelector } from '@ngrx/store';
import { DashboardState } from './dashboard.state';
import { Task } from '../models/dashboard.models';

/* -------------------- Base -------------------- */

export const selectDashboardState =
  createFeatureSelector<DashboardState>('dashboard');

export const selectStatistics = createSelector(
  selectDashboardState,
  (state) => state.statistics,
);

export const selectTasks = createSelector(
  selectDashboardState,
  (state) => state.tasks,
);

export const selectLoading = createSelector(
  selectDashboardState,
  (state) => state.loading,
);

export const selectError = createSelector(
  selectDashboardState,
  (state) => state.error,
);

export const selectActiveTab = createSelector(
  selectDashboardState,
  (state) => state.activeTab,
);

export const selectPriorityFilter = createSelector(
  selectDashboardState,
  (state) => state.priorityFilter,
);

export const selectSearchTerm = createSelector(
  selectDashboardState,
  (state) => state.searchTerm,
);

/* -------------------- 🔥 CORE FILTER -------------------- */

export const selectFilteredTasks = createSelector(
  selectTasks,
  selectActiveTab,
  selectPriorityFilter,
  selectSearchTerm,
  (tasks, tab, priority, searchTerm) => {
    let result = tasks;

    if (tab !== 'all') {
      result = result.filter((t) => t.status === tab);
    }

    if (priority) {
      result = result.filter((t) => t.priority === priority);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();

      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(term) ||
          t.description.toLowerCase().includes(term) ||
          t.tags.some((tag) => tag.toLowerCase().includes(term)),
      );
    }

    return result;
  },
);

/* -------------------- Grouped for Board -------------------- */

export const selectFilteredTodoTasks = createSelector(
  selectFilteredTasks,
  (tasks: Task[]) => tasks.filter((t) => t.status === 'todo'),
);

export const selectFilteredInProgressTasks = createSelector(
  selectFilteredTasks,
  (tasks: Task[]) => tasks.filter((t) => t.status === 'in_progress'),
);

export const selectFilteredDoneTasks = createSelector(
  selectFilteredTasks,
  (tasks: Task[]) => tasks.filter((t) => t.status === 'done'),
);

/* -------------------- Counts -------------------- */

export const selectFilteredTodoCount = createSelector(
  selectFilteredTodoTasks,
  (tasks) => tasks.length,
);

export const selectFilteredInProgressCount = createSelector(
  selectFilteredInProgressTasks,
  (tasks) => tasks.length,
);

export const selectFilteredDoneCount = createSelector(
  selectFilteredDoneTasks,
  (tasks) => tasks.length,
);
