import { TestBed } from '@angular/core/testing';
import { CreateTaskDialogComponent } from './create-task-dialog.component';
import { provideMockStore } from '@ngrx/store/testing';

describe('CreateTaskDialogComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTaskDialogComponent],
      providers: [provideMockStore()],
    }).compileComponents();
  });

  it('should show edit mode correctly', () => {
    const fixture = TestBed.createComponent(CreateTaskDialogComponent);
    const component = fixture.componentInstance;

    component.open({
      id: '1',
      title: 'Edit me',
      description: 'desc',
      priority: 'medium',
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
    });

    expect(component.dialogTitle()).toBe('Edit Task');
    expect(component.submitLabel()).toBe('Update');
  });
});
