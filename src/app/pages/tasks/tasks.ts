import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { TaskServices } from '../../services/task-services';
import { Task } from '../../interface/task-interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.css']
})
export class TasksComponent {
  private taskService = inject(TaskServices);
  private router = inject(Router);

  tasks = signal<Task[]>([]);
  currentPage = signal(1);
  totalPages = signal(1);

  constructor() {
    this.loadTasks(this.currentPage());
  }

  loadTasks(page: number) {
    this.taskService.getTasks(page).subscribe(res => {
      this.tasks.set(res.data);
      this.currentPage.set(res.page);
      this.totalPages.set(res.totalPages);

      console.log(res)
    });
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.loadTasks(page);
    }
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) this.loadTasks(this.currentPage() + 1);
  }

  prevPage() {
    if (this.currentPage() > 1) this.loadTasks(this.currentPage() - 1);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages() }, (_, i) => i + 1);
  }

  createTask() {
    this.router.navigateByUrl("/create-tasks")
  }

  navigateToCalendar() {
    this.router.navigate(['/calendar']);
  }
}
