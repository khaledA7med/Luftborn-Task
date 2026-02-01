import { dashboardReducer } from './dashboard.reducer';
import { initialDashboardState } from './dashboard.state';
import { DashboardActions } from './dashboard.actions';
import { Task } from '../models/dashboard.models';

describe('Dashboard Reducer', () => {
  it('should set active tab', () => {
    const state = dashboardReducer(
      initialDashboardState,
      DashboardActions.changeTab({ tab: 'done' }),
    );

    expect(state.activeTab).toBe('done');
  });

  it('should set priority filter', () => {
    const state = dashboardReducer(
      initialDashboardState,
      DashboardActions.setPriorityFilter({ priority: 'high' }),
    );

    expect(state.priorityFilter).toBe('high');
  });

  it('should move task to new status', () => {
    const task: Task = {
      id: '1',
      title: 'Test',
      description: 'Desc',
      priority: 'low',
      status: 'todo',
      dueDate: '',
      tags: [],
      assignee: {
        id: 'u1',
        name: 'John',
        avatar: 'JD',
        email: 'a@a.com',
      },
      createdAt: '',
      updatedAt: '',
    };

    const state = dashboardReducer(
      { ...initialDashboardState, tasks: [task] },
      DashboardActions.moveTask({
        taskId: '1',
        toStatus: 'done',
        targetIndex: 0,
      }),
    );

    expect(state.tasks[0].status).toBe('done');
  });
});
