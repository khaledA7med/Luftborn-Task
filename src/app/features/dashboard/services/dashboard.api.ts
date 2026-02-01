import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DashboardStat, Task } from '../models/dashboard.models';
@Injectable({ providedIn: 'root' })
export class DashboardApi {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000';

  getStatistics() {
    return this.http.get<DashboardStat[]>(`${this.baseUrl}/statistics`);
  }

  getTasks() {
    return this.http.get<Task[]>(`${this.baseUrl}/tasks`);
  }
}
