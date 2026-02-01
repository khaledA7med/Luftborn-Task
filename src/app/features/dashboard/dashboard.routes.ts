import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import {
  dashboardFeatureKey,
  dashboardReducer,
} from './state/dashboard.reducer';
import { DashboardEffects } from './state/dashboard.effects';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

export const dashboardRoutes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    providers: [
      provideState(dashboardFeatureKey, dashboardReducer),
      provideEffects(DashboardEffects),
    ],
  },
];
