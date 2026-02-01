import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-task-card-skeleton',
  imports: [CommonModule],
  templateUrl: './task-card-skeleton.component.html',
  styleUrl: './task-card-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskCardSkeletonComponent {
  count = input<number>(6);
}
