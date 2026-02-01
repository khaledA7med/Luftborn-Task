import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type StatChangeType = 'positive' | 'neutral' | 'negative';

@Component({
  selector: 'app-stats-card',
  imports: [CommonModule],
  templateUrl: './stats-card.component.html',
  styleUrl: './stats-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsCardComponent {
  title = input.required<string>();
  value = input.required<number>();
  meta = input<string | null>(null);

  /** Icon can be emoji or Prime icon class; your API uses emoji. */
  icon = input<string | null>(null);

  status = input<StatChangeType>('neutral');
}
