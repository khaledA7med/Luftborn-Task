import {
  ChangeDetectionStrategy,
  Component,
  computed,
  EventEmitter,
  inject,
  Output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { Task, TaskPriority } from '../../models/dashboard.models';
import { DashboardActions } from '../../state/dashboard.actions';
import { Store } from '@ngrx/store';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';

@Component({
  selector: 'app-create-task-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
    DropdownModule,
    Toast,
  ],
  providers: [MessageService],
  templateUrl: './create-task-dialog.component.html',
  styleUrl: './create-task-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateTaskDialogComponent {
  private fb = inject(FormBuilder);
  private store = inject(Store);
  private messageService = inject(MessageService);
  visible = signal(false);

  @Output() create = new EventEmitter<Task>();
  readonly editingTask = signal<Task | null>(null);

  readonly isEditMode = computed(() => !!this.editingTask());

  readonly dialogTitle = computed(() =>
    this.isEditMode() ? 'Edit Task' : 'Create Task',
  );

  readonly submitLabel = computed(() =>
    this.isEditMode() ? 'Update' : 'Create',
  );

  priorities = [
    { label: 'High', value: 'high' },
    { label: 'Medium', value: 'medium' },
    { label: 'Low', value: 'low' },
  ];

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', Validators.required],
    priority: ['medium' as TaskPriority],
  });
  open(task?: Task) {
    this.visible.set(true);

    if (task) {
      this.editingTask.set(task);
      this.form.patchValue(task);
    }
  }

  close() {
    this.visible.set(false);
    this.editingTask.set(null);
    this.form.reset({ priority: 'medium' });
  }

  submit() {
    if (this.form.invalid) return;

    const now = new Date().toISOString();

    if (this.editingTask) {
      this.store.dispatch(
        DashboardActions.updateTask({
          task: {
            ...this.editingTask()!,
            ...this.form.value,
            updatedAt: now,
          },
        }),
      );
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Task updated successfully!',
      });
    } else {
      this.store.dispatch(
        DashboardActions.createTask({
          task: {
            title: this.form.value.title!,
            description: this.form.value.description!,
            priority: this.form.value.priority!,
            status: 'todo',
            dueDate: new Date().toISOString(),
            tags: [],
            assignee: {
              id: 'user-001',
              name: 'John Doe',
              avatar: 'JD',
              email: 'john@company.com',
            },
          },
        }),
      );
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Task created successfully!',
      });
    }
    this.close();
  }
}
