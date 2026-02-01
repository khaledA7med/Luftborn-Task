import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BoardColumnComponent } from './board-column.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { DragDropModule, CdkDragDrop } from '@angular/cdk/drag-drop';
import { DashboardActions } from '../../state/dashboard.actions';
import { Task } from '../../models/dashboard.models';

describe('BoardColumnComponent', () => {
  let component: BoardColumnComponent;
  let fixture: ComponentFixture<BoardColumnComponent>;
  let store: MockStore;

  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Task 1',
      description: 'Desc',
      priority: 'high',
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
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoardColumnComponent, DragDropModule],
      providers: [provideMockStore()],
    }).compileComponents();

    fixture = TestBed.createComponent(BoardColumnComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);

    spyOn(store, 'dispatch');

    // ✅ Correct way to set input() signals
    fixture.componentRef.setInput('title', 'To Do');
    fixture.componentRef.setInput('status', 'todo');
    fixture.componentRef.setInput('tasks', mockTasks);
    fixture.componentRef.setInput('connectedTo', ['in_progress']);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render column title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('To Do');
  });

  it('should render tasks', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Task 1');
  });

  it('should dispatch moveTask on drop', () => {
    const event = {
      item: {
        data: mockTasks[0],
      },
      currentIndex: 0,
    } as CdkDragDrop<Task[]>;

    component.drop(event);

    expect(store.dispatch).toHaveBeenCalledWith(
      DashboardActions.moveTask({
        taskId: '1',
        toStatus: 'todo',
        targetIndex: 0,
      }),
    );
  });
});
