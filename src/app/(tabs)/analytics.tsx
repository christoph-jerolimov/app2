import { StyleSheet, View } from 'react-native';

import { BarChart } from '@/components/dashboard/bar-chart';
import { Card } from '@/components/dashboard/card';
import { StatTile } from '@/components/dashboard/stat-tile';
import { ShareBars } from '@/components/dashboard/share-bars';
import { Screen } from '@/components/screen';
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
          <StatTile key={item.label} label={item.label} value={item.value} />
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
});
