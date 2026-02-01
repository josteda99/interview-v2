import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';
import { Priority, Task } from '../../models/task.model';

describe.only('task service', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should start with empty tasks', () => {
    const tasks = service.tasks();
    expect(tasks).toHaveLength(0);
  });

  it('should add a task and return true', () => {
    const taskMock: Task = {
      id: '1',
      title: 'Test task',
      completed: false,
      createdAt: new Date(),
      priority: Priority.LOW,
    };
    const result = service.addTask(taskMock);
    const tasks = service.tasks();

    expect(result).toBeTruthy();
    expect(tasks).toHaveLength(1);
    expect(tasks[0].title).toBe('Test task');
  });

  it('should register two tasks with same id but second fails', () => {
    const taskMock: Task = {
      id: '1',
      title: 'Test task',
      completed: false,
      createdAt: new Date(),
      priority: Priority.LOW,
    };
    const resultFirstTime = service.addTask(taskMock);
    const resultSecondTime = service.addTask(taskMock);

    expect(resultFirstTime).toBeTruthy();
    expect(resultSecondTime).toBeFalsy();
  });

  it('should complete task', () => {
    const taskMock: Task = {
      id: '1',
      title: 'Test task',
      completed: false,
      createdAt: new Date(),
      priority: Priority.LOW,
    };

    const result = service.addTask(taskMock);
    expect(result).toBeTruthy();

    service.completeTask('1');
    const tasks = service.tasks();

    const completedTask = tasks.find((task) => task.id === '1');

    expect(completedTask).not.toBeUndefined();
    expect(completedTask?.completed).toBeTruthy();
  });

  it('should remove task by id', () => {
    const taskMock: Task = {
      id: '1',
      title: 'Test task',
      completed: false,
      createdAt: new Date(),
      priority: Priority.LOW,
    };

    const result = service.addTask(taskMock);
    expect(result).toBeTruthy();

    service.removeTask('1');
    const tasks = service.tasks();

    const removedTaks = tasks.some((task) => task.id === '1');

    expect(removedTaks).toBeFalsy();
  });
});
