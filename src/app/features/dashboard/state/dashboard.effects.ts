import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { DashboardActions } from './dashboard.actions';
import { DashboardApi } from '../services/dashboard.api';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class DashboardEffects {
  private actions$ = inject(Actions);
  private api = inject(DashboardApi);

  loadStatistics$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.enterPage),
      mergeMap(() =>
        this.api.getStatistics().pipe(
          map((statistics) =>
            DashboardActions.loadStatisticsSuccess({ statistics }),
          ),
          catchError((error) =>
            of(
              DashboardActions.loadStatisticsFailure({
                error: error.message ?? 'Failed to load statistics',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.enterPage),
      mergeMap(() =>
        this.api.getTasks().pipe(
          map((tasks) => DashboardActions.loadTasksSuccess({ tasks })),
          catchError((error) =>
            of(
              DashboardActions.loadTasksFailure({
                error: error.message ?? 'Failed to load tasks',
              }),
            ),
          ),
        ),
      ),
    ),
  );
}
