import { Injectable, signal } from '@angular/core';
import { Task } from '../../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private _tasks = signal<Task[]>([]);

  public tasks = this._tasks.asReadonly();

  public addTask(task: Task): boolean {
    const exists = this._tasks().some((t) => t.id === task.id);

    if (exists) return false;

    this._tasks.update((tasks) => [...tasks, task]);
    return true;
  }

  public completeTask(taskId: string): void {
    this._tasks.update((tasks) => {
      return tasks.map((task) => {
        if (task.id == taskId) {
          return { ...task, completed: true };
        }
        return task;
      });
    });
  }

  public removeTask(taskId: string): void {
    this._tasks.update((tasks) => tasks.filter((task) => task.id !== taskId));
  }
}
