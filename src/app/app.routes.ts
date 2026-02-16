import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/tasks/tasks')
      .then(m => m.TasksComponent)
  },
  {
    path: 'create-tasks',
    loadComponent: () => import('./pages/create-tasks/create-tasks')
      .then(m => m.CreateTasks)
  },
  {
    path: 'calendar',
    loadComponent: () => import('./pages/calendar/calendar')
      .then(m => m.Calendar)
  },
  {
    path: '**',
    redirectTo: ''
  },
];
