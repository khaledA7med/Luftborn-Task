import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  ViewChild,
  computed,
  inject,
} from '@angular/core';
import { Store } from '@ngrx/store';

import { DashboardActions } from '../../state/dashboard.actions';
import * as DashboardSelectors from '../../state/dashboard.selectors';
import { CommonModule } from '@angular/common';
import { StatsCardComponent } from '../../../../shared/ui/stats-card/stats-card.component';
import { BoardColumnComponent } from '../../components/board-column/board-column.component';
import { StatsCardSkeletonComponent } from '../../../../shared/ui/skeleton/stats-card-skeleton/stats-card-skeleton.component';
import { TaskCardSkeletonComponent } from '../../../../shared/ui/skeleton/task-card-skeleton/task-card-skeleton.component';
import { PlaceholderPageComponent } from '../../../../shared/ui/placeholder-page/placeholder-page.component';
import { ButtonModule } from 'primeng/button';
import { SplitButtonModule } from 'primeng/splitbutton';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { Task, TaskPriority } from '../../models/dashboard.models';
import { CreateTaskDialogComponent } from '../../components/create-task-dialog/create-task-dialog.component';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    StatsCardComponent,
    BoardColumnComponent,
    StatsCardSkeletonComponent,
    TaskCardSkeletonComponent,
    PlaceholderPageComponent,
    ButtonModule,
    SplitButtonModule,
    CreateTaskDialogComponent,
    ConfirmDialog,
    ToastModule,
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private store = inject(Store);
  private confirmation = inject(ConfirmationService);
  private messageService = inject(MessageService);
  private editingTask: Task | null = null;

  priorityMenu: MenuItem[] = [
    { label: 'High', command: () => this.setPriority('high') },
    { label: 'Medium', command: () => this.setPriority('medium') },
    { label: 'Low', command: () => this.setPriority('low') },
    {
      label: 'Clear',
      icon: 'pi pi-times',
      command: () => this.setPriority(null),
    },
  ];

  /* -------- Signals -------- */

  readonly statistics = this.store.selectSignal(
    DashboardSelectors.selectStatistics,
  );

  readonly loading = this.store.selectSignal(DashboardSelectors.selectLoading);

  readonly error = this.store.selectSignal(DashboardSelectors.selectError);

  readonly activeTab = this.store.selectSignal(
    DashboardSelectors.selectActiveTab,
  );

  readonly todoTasks = this.store.selectSignal(
    DashboardSelectors.selectFilteredTodoTasks,
  );

  readonly inProgressTasks = this.store.selectSignal(
    DashboardSelectors.selectFilteredInProgressTasks,
  );

  readonly doneTasks = this.store.selectSignal(
    DashboardSelectors.selectFilteredDoneTasks,
  );

  readonly todoCount = this.store.selectSignal(
    DashboardSelectors.selectFilteredTodoCount,
  );

  readonly inProgressCount = this.store.selectSignal(
    DashboardSelectors.selectFilteredInProgressCount,
  );

  readonly doneCount = this.store.selectSignal(
    DashboardSelectors.selectFilteredDoneCount,
  );

  readonly hasError = computed(() => !!this.error());

  readonly selectedPriority = this.store.selectSignal(
    DashboardSelectors.selectPriorityFilter,
  );

  readonly priorityLabel = computed(() => {
    const priority = this.selectedPriority();

    if (!priority) {
      return 'Priority';
    }

    // Capitalize first letter
    return priority.charAt(0).toUpperCase() + priority.slice(1);
  });

  setTab(tab: 'all' | 'todo' | 'in_progress' | 'done') {
    this.store.dispatch(DashboardActions.changeTab({ tab }));
  }

  setPriority(priority: TaskPriority | null) {
    this.store.dispatch(DashboardActions.setPriorityFilter({ priority }));
  }

  createTask(task: Task) {
    this.store.dispatch(DashboardActions.createTask({ task }));
  }

  ngOnInit(): void {
    this.store.dispatch(DashboardActions.enterPage());
  }

  openEdit(task: Task) {
    this.editingTask = task;
  }

  confirmDelete(taskId: string) {
    this.confirmation.confirm({
      message: 'Are you sure you want to delete this task?',
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.store.dispatch(DashboardActions.deleteTask({ taskId }));
        this.messageService.add({
          severity: 'success',
          summary: 'Task Deleted',
          detail: 'The task has been successfully deleted.',
        });
      },
    });
  }
}
