import { Task, TaskFilter } from './types';

let counter = 0;

/**
 * Deterministic-enough id generator. Combines a monotonic counter with the
 * current time so ids stay unique even when several tasks are created in the
 * same millisecond (which happens in fast test runs).
 */
export function createId(now: number = Date.now()): string {
  counter += 1;
  return `task-${now}-${counter}`;
}

export function addTask(tasks: Task[], title: string, now: number = Date.now()): Task[] {
  const trimmed = title.trim();
  if (trimmed.length === 0) {
    return tasks;
  }
  const task: Task = {
    id: createId(now),
    title: trimmed,
    done: false,
    createdAt: now,
  };
  return [task, ...tasks];
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
}

export function deleteTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export function clearCompleted(tasks: Task[]): Task[] {
  return tasks.filter((task) => !task.done);
}

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  switch (filter) {
    case 'active':
      return tasks.filter((task) => !task.done);
    case 'done':
      return tasks.filter((task) => task.done);
    default:
      return tasks;
  }
}

export function remainingCount(tasks: Task[]): number {
  return tasks.filter((task) => !task.done).length;
}
