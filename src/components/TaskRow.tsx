import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../theme';
import { Task } from '../types';

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TaskRow({ task, onToggle, onDelete }: Props) {
  return (
    <View style={styles.row} testID={`task-row-${task.id}`}>
      <Pressable
        style={styles.main}
        onPress={() => onToggle(task.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.done }}
        accessibilityLabel={`Toggle ${task.title}`}
        testID={`task-toggle-${task.id}`}
      >
        <View style={[styles.checkbox, task.done && styles.checkboxDone]}>
          {task.done ? <Text style={styles.checkmark}>✓</Text> : null}
        </View>
        <Text style={[styles.title, task.done && styles.titleDone]}>{task.title}</Text>
      </Pressable>
      <Pressable
        onPress={() => onDelete(task.id)}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${task.title}`}
        testID={`task-delete-${task.id}`}
        hitSlop={8}
      >
        <Text style={styles.delete}>✕</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing(4),
    paddingVertical: theme.spacing(3),
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(3),
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: theme.radius.sm,
    borderWidth: 2,
    borderColor: theme.colors.textMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxDone: {
    backgroundColor: theme.colors.success,
    borderColor: theme.colors.success,
  },
  checkmark: {
    color: theme.colors.primaryText,
    fontSize: 14,
    fontWeight: '900',
  },
  title: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 16,
  },
  titleDone: {
    color: theme.colors.textMuted,
    textDecorationLine: 'line-through',
  },
  delete: {
    color: theme.colors.danger,
    fontSize: 18,
    fontWeight: '700',
    paddingHorizontal: theme.spacing(2),
  },
});
