import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  inject,
  output,
  Output,
} from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { Store } from '@ngrx/store';
import { DashboardActions } from '../../../features/dashboard/state/dashboard.actions';

@Component({
  selector: 'app-topbar',
  imports: [InputTextModule, ButtonModule, AvatarModule],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopbarComponent {
  private store = inject(Store);

  @Output() toggleSidebar = new EventEmitter<void>();

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;

    this.store.dispatch(DashboardActions.setSearchTerm({ term: value }));
  }
}
