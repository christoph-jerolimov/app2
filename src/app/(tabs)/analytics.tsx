import { StyleSheet, View } from 'react-native';

import { BarChart } from '@/components/dashboard/bar-chart';
import { Card } from '@/components/dashboard/card';
import { ShareBars } from '@/components/dashboard/share-bars';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { monthlyVisitors, trafficSources } from '@/data/demo';

const summary = [
  { label: 'Avg. order value', value: '$37.60' },
  { label: 'Bounce rate', value: '41%' },
  { label: 'Avg. session', value: '3m 12s' },
];

export default function AnalyticsScreen() {
  return (
    <Screen>
      <View style={styles.summary}>
        {summary.map((item) => (
          <ThemedView key={item.label} type="backgroundElement" style={styles.tile}>
            <ThemedText type="small" themeColor="textSecondary">
              {item.label}
            </ThemedText>
            <ThemedText style={styles.tileValue}>{item.value}</ThemedText>
          </ThemedView>
        ))}
      </View>

      <Card title="Visitors" subtitle="Last 6 months, per month">
        <BarChart data={monthlyVisitors} formatValue={(value) => value.toLocaleString('en-US')} />
      </Card>

      <Card title="Traffic sources" subtitle="Share of sessions, last 30 days">
        <ShareBars data={trafficSources} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  tile: {
    flexGrow: 1,
    flexBasis: 100,
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  tileValue: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: 700,
  },
});
