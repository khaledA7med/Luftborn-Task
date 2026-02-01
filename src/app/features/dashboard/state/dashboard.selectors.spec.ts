import * as selectors from './dashboard.selectors';
import { DashboardState } from './dashboard.state';

describe('Dashboard Selectors', () => {
  const state: DashboardState = {
    statistics: [],
    activeTab: 'todo',
    priorityFilter: 'high',
    searchTerm: 'Task 1',
    loading: false,
    error: null,
    tasks: [
      {
        id: '1',
        title: 'Task 1',
        description: '',
        priority: 'high',
        status: 'todo',
        dueDate: '',
        tags: [],
        assignee: {
          id: 'u1',
          name: 'John',
          avatar: 'JD',
          email: '',
        },
        createdAt: '',
        updatedAt: '',
      },
    ],
  };

  it('should filter by tab and priority', () => {
    const result = selectors.selectFilteredTasks.projector(
      state.tasks,
      state.activeTab,
      state.priorityFilter,
      state.searchTerm,
    );

    expect(result.length).toBe(1);
  });
});
