import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpResponse,
} from '@angular/common/http';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';

/**
 * In-memory cache for GET requests.
 * - Caches HttpResponse by urlWithParams
 * - Manual invalidation via invalidateHttpCache()
 */
const cache = new Map<string, HttpResponse<unknown>>();

function cacheKey(req: HttpRequest<unknown>): string {
  return `${req.method}::${req.urlWithParams}`;
}

export const httpCacheInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
) => {
  if (req.method !== 'GET') return next(req);

  const key = cacheKey(req);
  const cached = cache.get(key);

  if (cached) return of(cached.clone());

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) cache.set(key, event.clone());
    }),
  );
};

/** Clears all cached GET responses (call after create/update/delete). */
export function invalidateHttpCache(): void {
  cache.clear();
}
