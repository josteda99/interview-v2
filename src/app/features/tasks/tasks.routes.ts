import { Routes } from '@angular/router';

export const TASK_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/task-list/task-list.component').then((c) => c.TaskList),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./components/create-task/create-task.component').then((c) => c.CreateTask),
  },
];
