import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskCardComponent } from './task-card.component';
import { Task } from '../../../features/dashboard/models/dashboard.models';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('TaskCardComponent', () => {
  let component: TaskCardComponent;
  let fixture: ComponentFixture<TaskCardComponent>;

  const mockTask: Task = {
    id: 'task-1',
    title: 'Test Task',
    description: 'Test Description',
    status: 'todo',
    priority: 'high',
    dueDate: '2025-01-01',
    isOverdue: false,
    tags: ['Design'],
    assignee: {
      id: 'user-1',
      name: 'John Doe',
      avatar: 'JD',
      email: 'john@test.com',
    },
    createdAt: '',
    updatedAt: '',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TaskCardComponent,
        NoopAnimationsModule, // ✅ avoids PrimeNG animation problems
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskCardComponent);
    component = fixture.componentInstance;

    // ✅ ONLY required input
    fixture.componentRef.setInput('task', mockTask);

    fixture.detectChanges(); // triggers ngOnInit
  });

  /* ----------------------------------------------------
   * BASIC CREATION
   * ---------------------------------------------------- */

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  /* ----------------------------------------------------
   * RENDERING
   * ---------------------------------------------------- */

  it('should render task title', () => {
    const title = fixture.nativeElement.querySelector('.task-card__title');
    expect(title?.textContent).toContain('Test Task');
  });

  it('should render task description', () => {
    const desc = fixture.nativeElement.querySelector('.task-card__description');
    expect(desc?.textContent).toContain('Test Description');
  });

  it('should render priority badge with correct class', () => {
    const priority = fixture.nativeElement.querySelector(
      '.task-card__priority',
    );

    expect(priority?.textContent).toContain('HIGH');
    expect(priority?.classList).toContain('high');
  });

  /* ----------------------------------------------------
   * STATUS / STATE STYLES
   * ---------------------------------------------------- */

  it('should add done class when status is done', () => {
    fixture.componentRef.setInput('task', {
      ...mockTask,
      status: 'done',
    });

    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector('.task-card');
    expect(card.classList).toContain('task-card--done');
  });

  it('should add overdue class when task is overdue', () => {
    fixture.componentRef.setInput('task', {
      ...mockTask,
      isOverdue: true,
    });

    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector('.task-card');
    expect(card.classList).toContain('task-card--overdue');
  });

  /* ----------------------------------------------------
   * MENU ACTIONS (EDIT / DELETE)
   * ---------------------------------------------------- */

  it('should emit edit event when Edit menu item is triggered', () => {
    spyOn(component.edit, 'emit');

    component.menuItems[0].command?.({} as any);

    expect(component.edit.emit).toHaveBeenCalledWith(mockTask);
  });

  it('should emit delete event when Delete menu item is triggered', () => {
    spyOn(component.delete, 'emit');

    component.menuItems[1].command?.({} as any);

    expect(component.delete.emit).toHaveBeenCalledWith('task-1');
  });

  /* ----------------------------------------------------
   * ASSIGNEE INFO
   * ---------------------------------------------------- */

  it('should render assignee avatar and name', () => {
    const avatar = fixture.nativeElement.querySelector('.task-card__avatar');
    const name = fixture.nativeElement.querySelector('.task-card__name');

    expect(avatar?.textContent).toContain('JD');
    expect(name?.textContent).toContain('John Doe');
  });
});
