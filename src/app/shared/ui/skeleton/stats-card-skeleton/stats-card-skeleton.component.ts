import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-stats-card-skeleton',
  imports: [CommonModule],
  templateUrl: './stats-card-skeleton.component.html',
  styleUrl: './stats-card-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsCardSkeletonComponent {
  count = input<number>(4);
}
