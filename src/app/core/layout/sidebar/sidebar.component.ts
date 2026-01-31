import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';

type NavItem = {
  label: string;
  src: string;
  link: string;
};

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterLink, RouterLinkActive, ButtonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  nav: NavItem[] = [
    { label: 'Dashboard', src: 'images/dashboard.png', link: '/dashboard' },
    { label: 'Tasks', src: 'images/tasks.png', link: '/tasks' },
    { label: 'Calendar', src: 'images/calendar.png', link: '/calendar' },
    { label: 'Analytics', src: 'images/analytics.png', link: '/analytics' },
    { label: 'Team', src: 'images/team.png', link: '/team' },
    { label: 'Settings', src: 'images/settings.png', link: '/settings' },
  ];

  trackByLink = (_: number, item: NavItem) => item.link;
}
