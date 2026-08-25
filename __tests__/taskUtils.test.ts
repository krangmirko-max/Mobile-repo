import {
  addTask,
  clearCompleted,
  createId,
  deleteTask,
  filterTasks,
  remainingCount,
  toggleTask,
} from '../src/taskUtils';
import { Task } from '../src/types';

const baseTasks: Task[] = [
  { id: 'a', title: 'Alpha', done: false, createdAt: 1 },
  { id: 'b', title: 'Beta', done: true, createdAt: 2 },
];

describe('createId', () => {
  it('produces unique ids even within the same millisecond', () => {
    const ids = new Set([createId(1000), createId(1000), createId(1000)]);
    expect(ids.size).toBe(3);
  });
});

describe('addTask', () => {
  it('prepends a trimmed task', () => {
    const result = addTask(baseTasks, '  Gamma  ', 42);
    expect(result).toHaveLength(3);
    expect(result[0].title).toBe('Gamma');
    expect(result[0].done).toBe(false);
    expect(result[0].createdAt).toBe(42);
  });

  it('ignores empty or whitespace-only titles', () => {
    expect(addTask(baseTasks, '   ')).toBe(baseTasks);
    expect(addTask(baseTasks, '')).toHaveLength(2);
  });

  it('does not mutate the input array', () => {
    const snapshot = [...baseTasks];
    addTask(baseTasks, 'Delta');
    expect(baseTasks).toEqual(snapshot);
  });
});

describe('toggleTask', () => {
  it('flips the done flag for the matching id only', () => {
    const result = toggleTask(baseTasks, 'a');
    expect(result[0].done).toBe(true);
    expect(result[1].done).toBe(true);
  });

  it('leaves the list untouched for an unknown id', () => {
    expect(toggleTask(baseTasks, 'missing')).toEqual(baseTasks);
  });
});

describe('deleteTask', () => {
  it('removes the matching task', () => {
    const result = deleteTask(baseTasks, 'a');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('b');
  });
});

describe('clearCompleted', () => {
  it('removes only completed tasks', () => {
    const result = clearCompleted(baseTasks);
    expect(result).toEqual([baseTasks[0]]);
  });
});

describe('filterTasks', () => {
  it('filters active, done, and all', () => {
    expect(filterTasks(baseTasks, 'active')).toEqual([baseTasks[0]]);
    expect(filterTasks(baseTasks, 'done')).toEqual([baseTasks[1]]);
    expect(filterTasks(baseTasks, 'all')).toEqual(baseTasks);
  });
});

describe('remainingCount', () => {
  it('counts undone tasks', () => {
    expect(remainingCount(baseTasks)).toBe(1);
    expect(remainingCount([])).toBe(0);
  });
});
