import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing, StatusColors } from '@/constants/theme';
import type { Kpi } from '@/data/demo';
import { useTheme } from '@/hooks/use-theme';

export function StatCard({ kpi }: { kpi: Kpi }) {
  const theme = useTheme();
  const up = kpi.change >= 0;

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <ThemedText type="small" themeColor="textSecondary">
        {kpi.label}
      </ThemedText>
      <ThemedText style={styles.value}>{kpi.value}</ThemedText>
      <View style={styles.change}>
        <Icon
          name={up ? 'up' : 'down'}
          size={16}
          color={up ? StatusColors.good : StatusColors.critical}
        />
        <ThemedText type="small" style={{ color: theme.text }}>
          {up ? '+' : '−'}
          {Math.abs(kpi.change)}%
        </ThemedText>
      </View>
      <ThemedText type="small" themeColor="textSecondary">
        vs last week
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    flexBasis: 150,
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  value: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: 700,
  },
  change: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
});
