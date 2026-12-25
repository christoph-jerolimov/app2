import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing, StatusColors, type StatusTone } from '@/constants/theme';

/** A status is never shown by color alone: the dot always comes with its label. */
export function StatusBadge({ label, tone }: { label: string; tone: StatusTone }) {
  return (
    <ThemedView type="backgroundSelected" style={styles.badge}>
      <View style={[styles.dot, { backgroundColor: StatusColors[tone] }]} />
      <ThemedText type="small">{label}</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + Spacing.half,
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.three,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
