import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  OnInit,
  output,
} from '@angular/core';
import { Task } from '../../../features/dashboard/models/dashboard.models';
import { MenuItem } from 'primeng/api';
import { Menu, MenuModule } from 'primeng/menu';

export type TaskPriority = 'high' | 'medium' | 'low';
export type TaskStatus = 'todo' | 'in_progress' | 'done';

export interface TaskAssigneeVM {
  name: string;
  avatar: string; // initials
}

@Component({
  selector: 'app-task-card',
  imports: [CommonModule, MenuModule],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskCardComponent implements OnInit {
  task = input.required<Task>();

  edit = output<Task>();
  delete = output<string>();

  menuItems: MenuItem[] = [];

  ngOnInit() {
    this.menuItems = [
      {
        label: 'Edit',
        icon: 'pi pi-pencil',
        command: () => this.edit.emit(this.task()),
      },
      {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => this.delete.emit(this.task().id),
      },
    ];
  }

  openMenu(event: MouseEvent, menu: Menu) {
    event.stopPropagation();
    event.preventDefault();
    menu.show(event);
  }
}
