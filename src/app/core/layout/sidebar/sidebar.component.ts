import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CreateTaskDialogComponent } from '../../../features/dashboard/components/create-task-dialog/create-task-dialog.component';
import { Task } from '../../../features/dashboard/models/dashboard.models';
import { Store } from '@ngrx/store';
import { DashboardActions } from '../../../features/dashboard/state/dashboard.actions';

type NavItem = {
  label: string;
  src: string;
  link: string;
};

@Component({
  selector: 'app-sidebar',
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    ButtonModule,
    CreateTaskDialogComponent,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  private store = inject(Store);
  nav: NavItem[] = [
    { label: 'Dashboard', src: 'images/dashboard.png', link: '/dashboard' },
    { label: 'Tasks', src: 'images/tasks.png', link: '/tasks' },
    { label: 'Calendar', src: 'images/calendar.png', link: '/calendar' },
    { label: 'Analytics', src: 'images/analytics.png', link: '/analytics' },
    { label: 'Team', src: 'images/team.png', link: '/team' },
    { label: 'Settings', src: 'images/settings.png', link: '/settings' },
  ];

  @Input() open = false;
  @Output() close = new EventEmitter<void>();

  trackByLink = (_: number, item: NavItem) => item.link;

  createTask(task: Task) {
    this.store.dispatch(DashboardActions.createTask({ task }));
    this.close.emit();
  }
}
