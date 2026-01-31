import { HttpErrorResponse } from '@angular/common/http';

export interface ApiErrorVm {
  message: string;
  status?: number;
}

/**
 * Normalize different error shapes into a user-friendly error VM.
 * Useful for showing errors in Toasts, inline error banners, etc.
 */
export function toApiErrorVm(error: unknown): ApiErrorVm {
  if (error instanceof HttpErrorResponse) {
    // status 0 => network / CORS / server down
    if (error.status === 0) {
      return {
        message: 'Network error. Please check your connection.',
        status: 0,
      };
    }

    const message =
      typeof error.error === 'string'
        ? error.error
        : error.error?.message || error.message || 'Unexpected server error';

    return { message, status: error.status };
  }

  return { message: 'Unexpected error occurred.' };
}
