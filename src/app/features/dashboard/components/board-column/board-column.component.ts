import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
} from '@angular/core';
import { Task, TaskStatus } from '../../models/dashboard.models';
import { CommonModule } from '@angular/common';
import { TaskCardComponent } from '../../../../shared/ui/task-card/task-card.component';
import { Store } from '@ngrx/store';
import { DashboardActions } from '../../state/dashboard.actions';
import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-board-column',
  imports: [CommonModule, TaskCardComponent, DragDropModule],
  templateUrl: './board-column.component.html',
  styleUrl: './board-column.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoardColumnComponent {
  title = input.required<string>();
  // count = input.required<number>();
  status = input.required<TaskStatus>();
  tasks = input.required<Task[]>();
  connectedTo = input.required<string[]>();

  edit = output<Task>();
  delete = output<string>();

  private store = inject(Store);

  connectedLists: string[] = [];
  drop(event: CdkDragDrop<Task[]>) {
    const task = event.item.data as Task;

    this.store.dispatch(
      DashboardActions.moveTask({
        taskId: task.id,
        toStatus: this.status(),
        targetIndex: event.currentIndex,
      }),
    );
  }
}
