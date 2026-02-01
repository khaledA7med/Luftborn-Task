import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { httpCacheInterceptor } from './core/api/http-cache.interceptor';
import { APP_ENV } from './core/config/environment.token';
import { provideStore } from '@ngrx/store';
import { reducers } from './core/state/reducers';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { metaReducers } from './core/state/meta.reducers';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([httpCacheInterceptor])),
    providePrimeNG({
      theme: {
        preset: Aura,
      },
    }),
    provideAnimations(),
    provideStore(reducers, {
      metaReducers,
    }),

    provideEffects([]),

    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
    }),

    {
      provide: APP_ENV,
      useValue: {
        apiUrl: 'http://localhost:3000',
      },
    },
  ],
};
