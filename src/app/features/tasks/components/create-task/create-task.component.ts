import { Priority, Task } from './../../../../models/task.model';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../../../core/services/task.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-task',
  imports: [ReactiveFormsModule],
  templateUrl: './create-task.component.html',
  styleUrl: './create-task.component.css',
})
export class CreateTask {
  public fb = inject(FormBuilder);
  public taskService = inject(TaskService);
  public router = inject(Router);
  public Priority = Priority;

  public taskForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    priority: [Priority.LOW, Validators.required],
  });

  public createTask() {
    const task: Task = {
      id: crypto.randomUUID(),
      title: this.taskForm.controls.title.value,
      priority: this.taskForm.controls.priority.value,
      createdAt: new Date(),
      completed: false,
    };

    const wasCreated = this.taskService.addTask(task);

    if (wasCreated) {
      this.router.navigateByUrl('/tasks');
    }
  }
}
