import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export function Chip({ label, selected, onPress }: ChipProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={onPress ? { selected: !!selected } : undefined}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? theme.accent : theme.backgroundSelected,
          opacity: pressed ? 0.7 : 1,
        },
      ]}>
      <ThemedText type="small" style={{ color: selected ? theme.onAccent : theme.text }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

type FilterGroupProps<T extends string> = {
  label: string;
  options: readonly T[];
  /** `null` means "All". */
  value: T | null;
  onChange: (value: T | null) => void;
  /** Optional result counts, shown next to each option. */
  counts?: Partial<Record<T, number>>;
};

/** One filter dimension: a label and a scrollable row of single-select chips. */
export function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  counts,
}: FilterGroupProps<T>) {
  return (
    <View style={styles.group}>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <Chip label="All" selected={value === null} onPress={() => onChange(null)} />
        {options.map((option) => (
          <Chip
            key={option}
            label={counts ? `${option} (${counts[option] ?? 0})` : option}
            selected={value === option}
            onPress={() => onChange(value === option ? null : option)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two + Spacing.one,
    borderRadius: Spacing.three,
  },
  group: {
    gap: Spacing.one,
  },
  row: {
    gap: Spacing.two,
    alignItems: 'center',
  },
});
