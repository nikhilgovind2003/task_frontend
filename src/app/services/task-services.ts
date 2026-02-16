import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskResponse } from '../interface/task-interface';

@Injectable({
  providedIn: 'root',
})
export class TaskServices {
  base_url = "http://localhost:5000/api/task"

  http = inject(HttpClient)

  getTasks(page: number): Observable<TaskResponse> {
    return this.http.get<TaskResponse>(`${this.base_url}?page=${page}&limit=5`);
  }

  createTask(task: any): Observable<any> {
    return this.http.post(`${this.base_url}`, task);
  }

  getCalendarTasks(): Observable<any> {
    return this.http.get<any>(`${this.base_url}/calendar`);
  }
}
