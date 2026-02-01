import { TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { DashboardActions } from '../../state/dashboard.actions';

describe('DashboardComponent', () => {
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        provideMockStore({
          initialState: {
            dashboard: {
              statistics: [],
              tasks: [],
              activeTab: 'all',
              priorityFilter: null,
              loading: false,
              error: null,
            },
          },
        }),
      ],
    }).compileComponents();

    store = TestBed.inject(MockStore);
    spyOn(store, 'dispatch');
  });

  it('should dispatch changeTab action', () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    const component = fixture.componentInstance;

    component.setTab('done');

    expect(store.dispatch).toHaveBeenCalledWith(
      DashboardActions.changeTab({ tab: 'done' }),
    );
  });

  it('should dispatch priority filter action', () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    const component = fixture.componentInstance;

    component.setPriority('high');

    expect(store.dispatch).toHaveBeenCalledWith(
      DashboardActions.setPriorityFilter({ priority: 'high' }),
    );
  });
});
