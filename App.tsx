import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { AddTaskBar } from './src/components/AddTaskBar';
import { FilterBar } from './src/components/FilterBar';
import { TaskRow } from './src/components/TaskRow';
import { theme } from './src/theme';
import { Task, TaskFilter } from './src/types';
import {
  addTask,
  clearCompleted,
  deleteTask,
  filterTasks,
  remainingCount,
  toggleTask,
} from './src/taskUtils';

const SEED_TASKS: Task[] = [
  { id: 'seed-1', title: 'Ship the Cloud Agent environment', done: false, createdAt: 1 },
  { id: 'seed-2', title: 'Write unit tests', done: true, createdAt: 2 },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(SEED_TASKS);
  const [filter, setFilter] = useState<TaskFilter>('all');

  const visibleTasks = useMemo(() => filterTasks(tasks, filter), [tasks, filter]);
  const remaining = remainingCount(tasks);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Focus Tasks</Text>
          <Text style={styles.subtitle} testID="remaining-count">
            {remaining} {remaining === 1 ? 'task' : 'tasks'} remaining
          </Text>
        </View>

        <AddTaskBar onAdd={(title) => setTasks((prev) => addTask(prev, title))} />

        <FilterBar value={filter} onChange={setFilter} />

        <FlatList
          data={visibleTasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <TaskRow
              task={item}
              onToggle={(id) => setTasks((prev) => toggleTask(prev, id))}
              onDelete={(id) => setTasks((prev) => deleteTask(prev, id))}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.empty} testID="empty-state">
              Nothing here yet. Add your first task above.
            </Text>
          }
        />

        {tasks.some((task) => task.done) ? (
          <Pressable
            style={styles.clearButton}
            onPress={() => setTasks((prev) => clearCompleted(prev))}
            accessibilityRole="button"
            testID="clear-completed"
          >
            <Text style={styles.clearButtonText}>Clear completed</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: theme.spacing(5),
    paddingTop: theme.spacing(16),
    paddingBottom: theme.spacing(6),
    gap: theme.spacing(4),
  },
  header: {
    gap: theme.spacing(1),
  },
  title: {
    color: theme.colors.text,
    fontSize: 34,
    fontWeight: '800',
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontSize: 16,
  },
  list: {
    paddingVertical: theme.spacing(2),
  },
  separator: {
    height: theme.spacing(2),
  },
  empty: {
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: theme.spacing(8),
    fontSize: 15,
  },
  clearButton: {
    alignSelf: 'center',
    paddingVertical: theme.spacing(2),
    paddingHorizontal: theme.spacing(4),
  },
  clearButtonText: {
    color: theme.colors.danger,
    fontWeight: '600',
    fontSize: 15,
  },
});
