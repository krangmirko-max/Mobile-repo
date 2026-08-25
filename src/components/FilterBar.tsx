import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../theme';
import { TaskFilter } from '../types';

type Props = {
  value: TaskFilter;
  onChange: (filter: TaskFilter) => void;
};

const FILTERS: { key: TaskFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'done', label: 'Done' },
];

export function FilterBar({ value, onChange }: Props) {
  return (
    <View style={styles.container}>
      {FILTERS.map((filter) => {
        const active = filter.key === value;
        return (
          <Pressable
            key={filter.key}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onChange(filter.key)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            testID={`filter-${filter.key}`}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{filter.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: theme.spacing(2),
  },
  chip: {
    paddingHorizontal: theme.spacing(4),
    paddingVertical: theme.spacing(2),
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceMuted,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
  },
  chipText: {
    color: theme.colors.textMuted,
    fontWeight: '600',
  },
  chipTextActive: {
    color: theme.colors.primaryText,
  },
});
