import { Component, inject } from '@angular/core';
import { TaskService } from '../../../../core/services/task.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-task-list-component',
  imports: [RouterLink],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css',
})
export class TaskList {
  private taskService = inject(TaskService);

  public tasks = this.taskService.tasks;

  public deleteTask(taskId: string) {
    this.taskService.removeTask(taskId);
  }

  public toggleTaskCompleted(taskId: string) {
    this.taskService.completeTask(taskId);
  }
}
