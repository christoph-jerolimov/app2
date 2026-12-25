import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import type { ChartPoint } from '@/data/demo';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  data: ChartPoint[];
  formatValue: (value: number) => string;
  height?: number;
};

/**
 * Single-series column chart. Tap (or hover on web) a column to read its value;
 * the highest column is selected to start with.
 */
export function BarChart({ data, formatValue, height = 140 }: Props) {
  const theme = useTheme();
  const max = Math.max(...data.map((point) => point.value));
  const [selected, setSelected] = useState(() => data.findIndex((point) => point.value === max));
  const current = data[selected];

  return (
    <View style={styles.container}>
      <View style={styles.readout}>
        <ThemedText style={styles.readoutValue}>{formatValue(current.value)}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {current.label}
        </ThemedText>
      </View>

      <View style={[styles.plot, { height, borderBottomColor: theme.border }]}>
        {data.map((point, index) => (
          <Pressable
            key={point.label}
            style={styles.column}
            onPress={() => setSelected(index)}
            onHoverIn={() => setSelected(index)}
            accessibilityRole="button"
            accessibilityLabel={`${point.label}: ${formatValue(point.value)}`}
            accessibilityState={{ selected: index === selected }}>
            <View
              style={[
                styles.bar,
                {
                  height: `${(point.value / max) * 100}%`,
                  backgroundColor: theme.accent,
                  opacity: index === selected ? 1 : 0.45,
                },
              ]}
            />
          </Pressable>
        ))}
      </View>

      <View style={styles.axis}>
        {data.map((point, index) => (
          <ThemedText
            key={point.label}
            type="small"
            themeColor={index === selected ? 'text' : 'textSecondary'}
            style={styles.axisLabel}>
            {point.label}
          </ThemedText>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
  },
  readout: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.two,
  },
  readoutValue: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: 700,
  },
  plot: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderBottomWidth: 1,
  },
  column: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bar: {
    width: '60%',
    maxWidth: 40,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  axis: {
    flexDirection: 'row',
  },
  axisLabel: {
    flex: 1,
    textAlign: 'center',
  },
});
