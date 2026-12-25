import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import type { ChartPoint } from '@/data/demo';
import { useTheme } from '@/hooks/use-theme';

/** Horizontal bars for shares of a whole, each labeled with its name and percentage. */
export function ShareBars({ data }: { data: ChartPoint[] }) {
  const theme = useTheme();
  const max = Math.max(...data.map((point) => point.value));

  return (
    <View style={styles.container}>
      {data.map((point) => (
        <View key={point.label} style={styles.row}>
          <View style={styles.labels}>
            <ThemedText type="small">{point.label}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {point.value}%
            </ThemedText>
          </View>
          <View style={[styles.track, { backgroundColor: theme.backgroundSelected }]}>
            <View
              style={[
                styles.fill,
                { width: `${(point.value / max) * 100}%`, backgroundColor: theme.accent },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
  row: {
    gap: Spacing.one,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  track: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
});
