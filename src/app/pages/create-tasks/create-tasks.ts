import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskServices } from '../../services/task-services';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-tasks',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-tasks.html',
  styleUrl: './create-tasks.css',
})
export class CreateTasks {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskServices);
  protected router = inject(Router);

  taskForm: FormGroup = this.fb.group({
    task_name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    task_date: ['', [Validators.required]],
  });

  onSubmit() {
    if (this.taskForm.valid) {
      this.taskService.createTask(this.taskForm.value).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (err) => console.error(err),
      });
    }
  }
}
